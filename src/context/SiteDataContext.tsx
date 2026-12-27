import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import {
  ARTICLES_AND_POSTS,
  ArticlePost,
  CARDIOLOGY_FAQS,
  FaqItem,
  GalleryItem,
  PATIENT_REVIEWS,
  PHOTO_GALLERY_ITEMS,
  ReviewItem,
  VIDEO_GALLERY_ITEMS,
  VideoItem,
} from '../data/communityContent';
import bundledOverrides from '../data/siteOverrides.json';
import { fetchLiveSiteDataFromKV } from '../utils/githubPublish';
import { fetchSiteConfigFromSupabase } from '../lib/supabaseData';
import { isSupabaseConfigured } from '../lib/supabase';

export interface SiteConfigData {
  heroBadge: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroTitleSuffix: string;
  announcementEnabled: boolean;
  announcementText: string;
  doctorName: string;
  doctorPhoto: string;
  credentials: string;
  title: string;
  intro: string;
  primaryPhone: string;
  secondaryPhone: string;
  whatsappNumber: string;
  primaryEmail: string;
  clinicAddress: string;
  stats: { value: string; label: string; detail: string }[];
  reviews: ReviewItem[];
  faqs: FaqItem[];
  articles: ArticlePost[];
  photos: GalleryItem[];
  videos: VideoItem[];
}

export const DEFAULT_SITE_DATA: SiteConfigData = {
  heroBadge: 'Best Cardiologist in Nagpur • Interventional Cardiologist',
  heroTitlePrefix: 'Dedicated to Your ',
  heroTitleHighlight: 'Heart',
  heroTitleSuffix: ', Committed to Your Health.',
  announcementEnabled: false,
  announcementText:
    'OPD & In-House ECG, 2D/3D Echo & TMT open Monday–Saturday at Infinity Clinics, Manewada Ring Road.',
  doctorName: DOCTOR_PROFILE.name,
  doctorPhoto: DOCTOR_PROFILE.photoPath,
  credentials: DOCTOR_PROFILE.credentials,
  title: DOCTOR_PROFILE.title,
  intro: DOCTOR_PROFILE.intro,
  primaryPhone: DOCTOR_PROFILE.primaryPhone,
  secondaryPhone: DOCTOR_PROFILE.secondaryPhone,
  whatsappNumber: DOCTOR_PROFILE.whatsappNumber,
  primaryEmail: DOCTOR_PROFILE.emails[0],
  clinicAddress: DOCTOR_PROFILE.clinic.fullAddress,
  stats: DOCTOR_PROFILE.stats,
  reviews: PATIENT_REVIEWS,
  faqs: CARDIOLOGY_FAQS,
  articles: ARTICLES_AND_POSTS,
  photos: PHOTO_GALLERY_ITEMS,
  videos: VIDEO_GALLERY_ITEMS,
};

const LEGACY_STORAGE_KEY = 'infinity_admin_site_data_v1';
const STORAGE_KEY = 'infinity_admin_site_data_v2';

function isLegacyDefaultStats(stats: SiteConfigData['stats'] | undefined): boolean {
  if (!Array.isArray(stats) || stats.length < 3) return false;
  return (
    stats[0]?.value?.trim() === '500+' &&
    stats[1]?.value?.trim() === '100+' &&
    stats[2]?.value?.trim() === '50+'
  );
}

function mergeSiteData(
  base: SiteConfigData,
  overrides: Partial<SiteConfigData> | null | undefined
): SiteConfigData {
  if (!overrides || typeof overrides !== 'object') return base;
  const nextStats =
    Array.isArray(overrides.stats) &&
    overrides.stats.length > 0 &&
    !isLegacyDefaultStats(overrides.stats)
      ? overrides.stats
      : base.stats;
  return {
    ...base,
    ...overrides,
    stats: nextStats,
    reviews: Array.isArray(overrides.reviews) ? overrides.reviews : base.reviews,
    faqs: Array.isArray(overrides.faqs) ? overrides.faqs : base.faqs,
    articles: Array.isArray(overrides.articles) ? overrides.articles : base.articles,
    photos: Array.isArray(overrides.photos) ? overrides.photos : base.photos,
    videos: Array.isArray(overrides.videos) ? overrides.videos : base.videos,
  };
}

interface SiteDataContextValue {
  siteData: SiteConfigData;
  hasLocalOverrides: boolean;
  updateSiteData: (updater: (prev: SiteConfigData) => SiteConfigData) => void;
  replaceSiteData: (next: Partial<SiteConfigData>) => void;
  markPublished: (published: SiteConfigData) => void;
  resetSiteData: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [remoteOverrides, setRemoteOverrides] = useState<Partial<SiteConfigData> | null>(null);

  const baseWithRemote = useMemo(() => {
    const withBundled = mergeSiteData(
      DEFAULT_SITE_DATA,
      bundledOverrides as Partial<SiteConfigData>
    );
    return mergeSiteData(withBundled, remoteOverrides);
  }, [remoteOverrides]);

  const [localOverrides, setLocalOverrides] = useState<Partial<SiteConfigData> | null>(() => {
    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Partial<SiteConfigData>) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let active = true;
    (async () => {
      if (isSupabaseConfigured) {
        const sbData = await fetchSiteConfigFromSupabase();
        if (active && sbData) {
          setRemoteOverrides(sbData);
        }
        return;
      }
      const kvData = await fetchLiveSiteDataFromKV();
      if (active && kvData) {
        setRemoteOverrides(kvData);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const siteData = useMemo(
    () => mergeSiteData(baseWithRemote, localOverrides),
    [baseWithRemote, localOverrides]
  );

  useEffect(() => {
    try {
      if (localOverrides) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(localOverrides));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [localOverrides]);

  const updateSiteData = (updater: (prev: SiteConfigData) => SiteConfigData) => {
    setLocalOverrides((prev) => updater(mergeSiteData(baseWithRemote, prev)));
  };

  const replaceSiteData = (next: Partial<SiteConfigData>) => {
    setLocalOverrides(next);
  };

  const markPublished = (published: SiteConfigData) => {
    setRemoteOverrides(published);
    setLocalOverrides(null);
  };

  const resetSiteData = () => {
    setLocalOverrides(null);
  };

  return (
    <SiteDataContext.Provider
      value={{
        siteData,
        hasLocalOverrides: Boolean(localOverrides),
        updateSiteData,
        replaceSiteData,
        markPublished,
        resetSiteData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
