import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  CloudUpload,
  Copy,
  ExternalLink,
  FileText,
  FolderOpen,
  HelpCircle,
  Image as ImageIcon,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Megaphone,
  MessageSquarePlus,
  Phone,
  Plus,
  ShieldAlert,
  Star,
  Trash2,
  Upload,
  Video,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { ArticlePost, FaqItem, GalleryItem, ReviewItem, VideoItem } from '../data/communityContent';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { compressImageToDataUrl } from '../utils/media';
import {
  changeAdminPasswordViaWorker,
  publishSiteViaWorker,
  PublishResult,
  verifyAdminPasswordViaWorker,
} from '../utils/githubPublish';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  AppointmentRecord,
  AppointmentStatus,
  deleteAppointment,
  deleteClinicFile,
  fetchAppointmentsFromSupabase,
  fetchMediaFilesFromSupabase,
  formatBytes,
  isSupabaseAdmin,
  MediaFileRecord,
  saveSiteConfigToSupabase,
  updateAppointmentStatus,
  uploadClinicFile,
} from '../lib/supabaseData';
import { PageHeader } from '../components/PageHeader';

const ADMIN_PIN_KEY = 'infinity_admin_pin_v1';
const ADMIN_SESSION_KEY = 'infinity_admin_unlocked_v1';
const ADMIN_SESSION_PASS_KEY = 'infinity_admin_pass_v1';

type AdminTab =
  | 'hero'
  | 'contact'
  | 'media'
  | 'appointments'
  | 'reviews'
  | 'articles'
  | 'faqs'
  | 'password';

export const AdminPage: React.FC = () => {
  const { siteData, hasLocalOverrides, updateSiteData, markPublished } = useSiteData();

  const [storedPin, setStoredPin] = useState<string>(() => {
    try {
      return window.localStorage.getItem(ADMIN_PIN_KEY) || 'infinity2026';
    } catch {
      return 'infinity2026';
    }
  });

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (isSupabaseConfigured) return false;
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [adminEmail, setAdminEmail] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [checkingLogin, setCheckingLogin] = useState(false);
  const [uploadingTarget, setUploadingTarget] = useState<string | null>(null);
  const [uploadingFileName, setUploadingFileName] = useState('');
  const [fileTitleInput, setFileTitleInput] = useState('');
  const [mediaFiles, setMediaFiles] = useState<MediaFileRecord[]>([]);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [loadingAdminData, setLoadingAdminData] = useState(false);
  const isUploading = uploadingTarget !== null;
  const [sessionPassword, setSessionPassword] = useState<string>(() => {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_PASS_KEY) || '';
    } catch {
      return '';
    }
  });

  const loadSupabaseAdminData = async () => {
    if (!isSupabaseConfigured || !supabase) return;
    setLoadingAdminData(true);
    try {
      const [appts, files] = await Promise.all([
        fetchAppointmentsFromSupabase(),
        fetchMediaFilesFromSupabase(),
      ]);
      setAppointments(appts);
      setMediaFiles(files);
    } catch (err) {
      flashNotice(err instanceof Error ? err.message : 'Could not load Supabase records.');
    } finally {
      setLoadingAdminData(false);
    }
  };

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (isSupabaseAdmin(data.session)) {
        setUnlocked(true);
        setAdminEmail(data.session?.user?.email || '');
        void loadSupabaseAdminData();
      }
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (isSupabaseAdmin(session)) {
        setUnlocked(true);
        setAdminEmail(session?.user?.email || '');
      } else {
        setUnlocked(false);
      }
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);
  const [activeTab, setActiveTab] = useState<AdminTab>('hero');
  const [statusNotice, setStatusNotice] = useState('');
  const [newPin, setNewPin] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState('');
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);

  // Add Review state
  const [revAuthor, setRevAuthor] = useState('');
  const [revDate, setRevDate] = useState('Dec 2026');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revReply, setRevReply] = useState('');

  // Add Article state
  const [artTitle, setArtTitle] = useState('');
  const [artCategory, setArtCategory] = useState<ArticlePost['category']>('Blog');
  const [artImage, setArtImage] = useState('');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artContent, setArtContent] = useState('');

  // Add FAQ state
  const [faqCategory, setFaqCategory] = useState<FaqItem['category']>('General');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');

  // Add Photo state
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoCategory, setPhotoCategory] = useState<GalleryItem['category']>('Clinic & Diagnostics');
  const [photoTag, setPhotoTag] = useState('Clinic OPD');
  const [photoUrl, setPhotoUrl] = useState('');

  // Add Video state
  const [vidTitle, setVidTitle] = useState('');
  const [vidTopic, setVidTopic] = useState('Patient Education');
  const [vidDuration, setVidDuration] = useState('04:00');
  const [vidUrl, setVidUrl] = useState('');
  const [vidSummary, setVidSummary] = useState('');
  const [vidHighlights, setVidHighlights] = useState('');

  const flashNotice = (msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => setStatusNotice(''), 3500);
  };

  const handlePublishLive = async () => {
    setPublishing(true);
    setPublishError('');
    setPublishResult(null);
    try {
      const res = isSupabaseConfigured
        ? await saveSiteConfigToSupabase(siteData)
        : await publishSiteViaWorker(sessionPassword || storedPin, siteData);
      markPublished(siteData);
      setPublishResult(res);
      flashNotice('Published live instantly! Every visitor now sees your updates.');
    } catch (err) {
      setPublishError(err instanceof Error ? err.message : 'Failed to publish live.');
    } finally {
      setPublishing(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const entered = pinInput.trim();
    if (!entered) return;
    setCheckingLogin(true);
    setPinError('');

    if (isSupabaseConfigured && supabase) {
      const email = adminEmail.trim();
      if (!email) {
        setPinError('Enter your admin email address.');
        setCheckingLogin(false);
        return;
      }
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: entered,
      });
      setCheckingLogin(false);
      if (error || !data.session) {
        setPinError(error?.message || 'Invalid email or password.');
        return;
      }
      if (!isSupabaseAdmin(data.session)) {
        await supabase.auth.signOut();
        setPinError('This account does not have admin permission (app_metadata.role = "admin").');
        return;
      }
      setUnlocked(true);
      void loadSupabaseAdminData();
      return;
    }

    const workerCheck = await verifyAdminPasswordViaWorker(entered);
    setCheckingLogin(false);

    const allowed =
      workerCheck === 'ok' || (workerCheck === 'unavailable' && entered === storedPin);

    if (allowed) {
      setUnlocked(true);
      setSessionPassword(entered);
      setStoredPin(entered);
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
        window.sessionStorage.setItem(ADMIN_SESSION_PASS_KEY, entered);
        window.localStorage.setItem(ADMIN_PIN_KEY, entered);
      } catch {
        // Ignore
      }
    } else {
      setPinError('Incorrect clinic passcode. Try again.');
    }
  };

  const handleLock = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUnlocked(false);
    setPinInput('');
    setSessionPassword('');
    setAppointments([]);
    setMediaFiles([]);
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
      window.sessionStorage.removeItem(ADMIN_SESSION_PASS_KEY);
    } catch {
      // Ignore
    }
  };

  const handleUpdatePin = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextPass = newPin.trim();
    const minLen = isSupabaseConfigured ? 8 : 4;
    if (nextPass.length < minLen) {
      flashNotice(`Password must be at least ${minLen} characters.`);
      return;
    }
    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.updateUser({ password: nextPass });
        if (error) throw error;
      } else {
        await changeAdminPasswordViaWorker(sessionPassword || storedPin, nextPass);
        setStoredPin(nextPass);
        setSessionPassword(nextPass);
        try {
          window.localStorage.setItem(ADMIN_PIN_KEY, nextPass);
          window.sessionStorage.setItem(ADMIN_SESSION_PASS_KEY, nextPass);
        } catch {
          // Ignore
        }
      }
      setNewPin('');
      flashNotice('Admin password updated successfully.');
    } catch (err) {
      flashNotice(err instanceof Error ? err.message : 'Could not update password.');
    }
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revComment.trim()) return;
    const item: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: revAuthor.trim(),
      rating: revRating,
      date: revDate.trim() || 'Dec 2026',
      source: 'Google',
      comment: revComment.trim(),
      ...(revReply.trim() ? { doctorReply: revReply.trim() } : {}),
    };
    updateSiteData((prev) => ({ ...prev, reviews: [item, ...prev.reviews] }));
    setRevAuthor('');
    setRevComment('');
    setRevReply('');
    flashNotice('Review added and visible live on Home & Testimonials.');
  };

  const handleArticleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    existingSlug?: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingTarget(existingSlug ? `article-${existingSlug}` : 'article-new');
    setUploadingFileName(file.name);
    try {
      let nextUrl = '';
      if (isSupabaseConfigured) {
        const uploaded = await uploadClinicFile(file, {
          folder: 'articles',
          title: existingSlug ? `Article Cover (${existingSlug})` : file.name,
        });
        nextUrl = uploaded.publicUrl;
        if (uploaded.record) {
          setMediaFiles((prev) => [uploaded.record!, ...prev]);
        }
      } else {
        nextUrl = await compressImageToDataUrl(file);
      }
      if (existingSlug) {
        updateSiteData((prev) => ({
          ...prev,
          articles: prev.articles.map((a) =>
            a.slug === existingSlug ? { ...a, image: nextUrl } : a
          ),
        }));
        flashNotice('Article cover image uploaded and updated.');
      } else {
        setArtImage(nextUrl);
        flashNotice('Cover image uploaded—ready to publish.');
      }
    } catch (err) {
      flashNotice(err instanceof Error ? err.message : 'Could not process that image file.');
    } finally {
      setUploadingTarget(null);
      setUploadingFileName('');
      e.target.value = '';
    }
  };

  const handleAddArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim() || !artExcerpt.trim() || !artContent.trim()) return;
    const slug = artTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const post: ArticlePost = {
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      category: artCategory,
      title: artTitle.trim(),
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
      readTime: '3 min read',
      ...(artImage.trim() ? { image: artImage.trim() } : {}),
      excerpt: artExcerpt.trim(),
      content: artContent
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean),
      keyTakeaways: ['Consult a qualified cardiologist for personalized clinical advice.'],
    };
    updateSiteData((prev) => ({ ...prev, articles: [post, ...prev.articles] }));
    setArtTitle('');
    setArtImage('');
    setArtExcerpt('');
    setArtContent('');
    flashNotice('Article published to local live preview.');
  };

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion.trim() || !faqAnswer.trim()) return;
    const item: FaqItem = {
      id: `faq-${Date.now()}`,
      category: faqCategory,
      question: faqQuestion.trim(),
      answer: faqAnswer
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean),
    };
    updateSiteData((prev) => ({ ...prev, faqs: [item, ...prev.faqs] }));
    setFaqQuestion('');
    setFaqAnswer('');
    flashNotice('FAQ added to local live preview.');
  };

  const handleDoctorPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingTarget('doctor');
    setUploadingFileName(file.name);
    try {
      let nextUrl = '';
      if (isSupabaseConfigured) {
        const uploaded = await uploadClinicFile(file, {
          folder: 'doctor',
          title: 'Doctor Profile Portrait',
        });
        nextUrl = uploaded.publicUrl;
        if (uploaded.record) {
          setMediaFiles((prev) => [uploaded.record!, ...prev]);
        }
        flashNotice('Doctor portrait uploaded to Supabase Storage.');
      } else {
        nextUrl = await compressImageToDataUrl(file);
        flashNotice('Doctor portrait updated and compressed for browser storage.');
      }
      updateSiteData((prev) => ({ ...prev, doctorPhoto: nextUrl }));
    } catch (err) {
      flashNotice(err instanceof Error ? err.message : 'Could not process that image file.');
    } finally {
      setUploadingTarget(null);
      setUploadingFileName('');
      e.target.value = '';
    }
  };

  const handleGalleryPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingTarget('gallery');
    setUploadingFileName(file.name);
    try {
      if (isSupabaseConfigured) {
        const uploaded = await uploadClinicFile(file, {
          folder: 'gallery',
          title: photoTitle.trim() || file.name,
        });
        setPhotoUrl(uploaded.publicUrl);
        if (uploaded.record) {
          setMediaFiles((prev) => [uploaded.record!, ...prev]);
        }
        flashNotice('Image uploaded to Supabase Storage—click Add Photo to save.');
      } else {
        const dataUrl = await compressImageToDataUrl(file);
        setPhotoUrl(dataUrl);
        flashNotice('Image ready—click Add Photo to publish.');
      }
    } catch (err) {
      flashNotice(err instanceof Error ? err.message : 'Could not process that image file.');
    } finally {
      setUploadingTarget(null);
      setUploadingFileName('');
      e.target.value = '';
    }
  };

  const handleClinicDocumentUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingTarget('document');
    setUploadingFileName(file.name);
    try {
      const uploaded = await uploadClinicFile(file, {
        folder: 'files',
        title: fileTitleInput.trim() || file.name,
      });
      if (uploaded.record) {
        setMediaFiles((prev) => [uploaded.record!, ...prev]);
      }
      setFileTitleInput('');
      flashNotice('File uploaded to Supabase Storage!');
    } catch (err) {
      flashNotice(err instanceof Error ? err.message : 'Could not upload file.');
    } finally {
      setUploadingTarget(null);
      setUploadingFileName('');
      e.target.value = '';
    }
  };

  const handleDeleteMediaFile = async (record: MediaFileRecord) => {
    try {
      await deleteClinicFile(record);
      setMediaFiles((prev) => prev.filter((item) => item.id !== record.id));
      flashNotice('File deleted from Supabase Storage.');
    } catch (err) {
      flashNotice(err instanceof Error ? err.message : 'Could not delete file.');
    }
  };

  const handleUpdateAppointment = async (id: string, status: AppointmentStatus) => {
    try {
      await updateAppointmentStatus(id, status);
      setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
      flashNotice(`Appointment marked as ${status}.`);
    } catch (err) {
      flashNotice(err instanceof Error ? err.message : 'Could not update status.');
    }
  };

  const handleDeleteAppointment = async (id: string) => {
    try {
      await deleteAppointment(id);
      setAppointments((prev) => prev.filter((a) => a.id !== id));
      flashNotice('Appointment deleted.');
    } catch (err) {
      flashNotice(err instanceof Error ? err.message : 'Could not delete appointment.');
    }
  };

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle.trim() || !photoUrl.trim()) return;
    const item: GalleryItem = {
      id: `gal-${Date.now()}`,
      category: photoCategory,
      title: photoTitle.trim(),
      caption: photoCaption.trim() || 'Infinity Clinics, Manewada Ring Road, Nagpur.',
      tag: photoTag.trim() || 'Clinic',
      image: photoUrl.trim(),
    };
    updateSiteData((prev) => ({ ...prev, photos: [item, ...prev.photos] }));
    setPhotoTitle('');
    setPhotoCaption('');
    setPhotoUrl('');
    flashNotice('Photo added to Photo Gallery & Home preview.');
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vidTitle.trim() || !vidSummary.trim()) return;
    const item: VideoItem = {
      id: `vid-${Date.now()}`,
      title: vidTitle.trim(),
      topic: vidTopic.trim() || 'Patient Education',
      duration: vidDuration.trim() || '04:00',
      summary: vidSummary.trim(),
      videoUrl: vidUrl.trim() || undefined,
      highlights: vidHighlights
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    };
    updateSiteData((prev) => ({ ...prev, videos: [item, ...prev.videos] }));
    setVidTitle('');
    setVidUrl('');
    setVidSummary('');
    setVidHighlights('');
    flashNotice('Video added to Video Gallery & Home preview.');
  };

  if (!unlocked) {
    return (
      <div className="bg-white">
        <PageHeader
          eyebrow="Infinity Clinics Management"
          title="Clinic Admin Panel"
          subtitle="Manage Infinity Clinics website content, images, videos, reviews, and articles."
          breadcrumbLabel="Admin Panel"
        />

        <section className="py-14">
          <div className="max-w-md mx-auto px-4">
            <form
              onSubmit={handleLogin}
              className="card-modern rounded-3xl p-7 sm:p-8 space-y-5 border border-[#E1EBF1]"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#031B4E] text-[#00B0D0] flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#031B4E]">
                  {isSupabaseConfigured ? 'Sign in to Clinic Admin' : 'Unlock Clinic Content Editor'}
                </h2>
                <p className="text-xs text-[#566593] mt-1 leading-relaxed">
                  {isSupabaseConfigured
                    ? 'Sign in with your Supabase admin email and password to manage website content, files, and appointments.'
                    : 'Enter your clinic passcode to edit headings, announcement banners, reviews, FAQs, and articles.'}
                </p>
              </div>

              {isSupabaseConfigured && (
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1.5">
                    Admin Email
                  </label>
                  <input
                    required
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@yourclinic.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/50 text-sm focus:outline-none focus:bg-white focus:border-[#00B0D0]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#031B4E] mb-1.5">
                  {isSupabaseConfigured ? 'Password' : 'Admin Passcode'}
                </label>
                <input
                  required
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder={isSupabaseConfigured ? 'Enter password' : 'Enter passcode'}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/50 text-sm focus:outline-none focus:bg-white focus:border-[#00B0D0]"
                />
                {pinError && <p className="text-xs text-rose-600 mt-1.5 font-medium">{pinError}</p>}
              </div>

              <button
                type="submit"
                disabled={checkingLogin}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] disabled:opacity-60 text-white font-semibold text-sm cursor-pointer"
              >
                {checkingLogin ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Checking...
                  </>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" /> Unlock Admin Panel
                  </>
                )}
              </button>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-[11px] text-amber-900 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Clinic Admin Access:</strong> Enter your clinic passcode to edit content
                  and publish live updates.
                </span>
              </div>
            </form>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#ECF5FB]/45 min-h-screen">
      <PageHeader
        eyebrow="Infinity Clinics Management"
        title="Clinic Admin Dashboard"
        subtitle="Edit website content below and click Publish Live to update the public website for all visitors."
        breadcrumbLabel="Admin Dashboard"
      />

      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Top Action Bar */}
          <div className="bg-white rounded-2xl border border-[#E1EBF1] p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                  hasLocalOverrides
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    hasLocalOverrides ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                />
                {hasLocalOverrides ? 'Draft Edits (Click Publish Live)' : 'Synced with Live Website'}
              </span>
              {isUploading && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECF5FB] text-xs font-semibold text-[#0097B3]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Uploading {uploadingFileName || 'file'}...
                </span>
              )}
              {statusNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0097B3]">
                  <CheckCircle2 className="w-4 h-4" /> {statusNotice}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ECF5FB] hover:bg-[#031B4E] hover:text-white text-xs font-semibold text-[#031B4E] transition-colors"
              >
                Preview Live Site <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                disabled={publishing}
                onClick={handlePublishLive}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer shadow-sm"
              >
                {publishing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Publishing...
                  </>
                ) : (
                  <>
                    <CloudUpload className="w-3.5 h-3.5" /> Publish Live
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleLock}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E1EBF1] hover:bg-rose-50 hover:text-rose-700 text-xs font-semibold text-[#566593] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Lock
              </button>
            </div>
          </div>

          {publishError && (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-xs text-rose-900">
              <strong>Publish failed:</strong> {publishError}
            </div>
          )}

          {publishResult && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-3">
              <div>
                <strong>Published Live!</strong> Your updates are now live and visible to all
                visitors.
              </div>
              <div className="flex items-center gap-3 font-semibold">
                <a
                  href={publishResult.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-full bg-emerald-600 text-white inline-flex items-center gap-1"
                >
                  Open Live Site <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'hero', label: 'Hero & Notice Banner', icon: Megaphone },
              { id: 'contact', label: 'Clinic Info & Stats', icon: Phone },
              {
                id: 'media',
                label: `Images, Files & Videos (${siteData.photos.length + siteData.videos.length + mediaFiles.length})`,
                icon: ImageIcon,
              },
              ...(isSupabaseConfigured
                ? [
                    {
                      id: 'appointments',
                      label: `Appointments (${appointments.length})`,
                      icon: Calendar,
                    },
                  ]
                : []),
              { id: 'reviews', label: `Reviews (${siteData.reviews.length})`, icon: Star },
              { id: 'articles', label: `Articles (${siteData.articles.length})`, icon: FileText },
              { id: 'faqs', label: `FAQs (${siteData.faqs.length})`, icon: HelpCircle },
              { id: 'password', label: 'Change Password', icon: KeyRound },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold border cursor-pointer transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#031B4E] text-white border-[#031B4E] shadow-sm'
                      : 'bg-white text-[#031B4E] border-[#E1EBF1] hover:border-[#00B0D0]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: HERO & ANNOUNCEMENT BANNER */}
          {activeTab === 'hero' && (
            <div className="bg-white rounded-3xl border border-[#E1EBF1] p-6 sm:p-8 space-y-6">
              <div className="p-4 rounded-2xl bg-[#ECF5FB]/70 border border-[#D3E3EE] space-y-3">
                <label className="flex items-center justify-between gap-4 cursor-pointer">
                  <div>
                    <div className="font-display font-bold text-sm text-[#031B4E]">
                      Live Top Announcement Banner
                    </div>
                    <div className="text-xs text-[#566593]">
                      Display a clinic notice (e.g., holiday timings, health camp, or echo slot
                      updates) above the hero section.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={siteData.announcementEnabled}
                    onChange={(e) =>
                      updateSiteData((prev) => ({
                        ...prev,
                        announcementEnabled: e.target.checked,
                      }))
                    }
                    className="w-5 h-5 accent-[#00B0D0]"
                  />
                </label>
                <input
                  type="text"
                  value={siteData.announcementText}
                  onChange={(e) =>
                    updateSiteData((prev) => ({ ...prev, announcementText: e.target.value }))
                  }
                  placeholder="Enter banner message..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-white text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Hero Badge Text
                  </label>
                  <input
                    type="text"
                    value={siteData.heroBadge}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, heroBadge: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Doctor Display Name
                  </label>
                  <input
                    type="text"
                    value={siteData.doctorName}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, doctorName: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Hero H1 Prefix
                  </label>
                  <input
                    type="text"
                    value={siteData.heroTitlePrefix}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, heroTitlePrefix: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Hero H1 Highlight (Cyan)
                  </label>
                  <input
                    type="text"
                    value={siteData.heroTitleHighlight}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, heroTitleHighlight: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Hero H1 Suffix
                  </label>
                  <input
                    type="text"
                    value={siteData.heroTitleSuffix}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, heroTitleSuffix: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Medical Qualifications
                  </label>
                  <input
                    type="text"
                    value={siteData.credentials}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, credentials: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Clinical Title
                  </label>
                  <input
                    type="text"
                    value={siteData.title}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, title: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                  Doctor Intro Paragraph
                </label>
                <textarea
                  rows={3}
                  value={siteData.intro}
                  onChange={(e) => updateSiteData((prev) => ({ ...prev, intro: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                />
              </div>
            </div>
          )}

          {/* TAB 2: CLINIC INFO & STATS */}
          {activeTab === 'contact' && (
            <div className="bg-white rounded-3xl border border-[#E1EBF1] p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Primary Appointment Phone
                  </label>
                  <input
                    type="text"
                    value={siteData.primaryPhone}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, primaryPhone: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Secondary Phone
                  </label>
                  <input
                    type="text"
                    value={siteData.secondaryPhone}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, secondaryPhone: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    WhatsApp Number (Country code, no +)
                  </label>
                  <input
                    type="text"
                    value={siteData.whatsappNumber}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Primary Contact Email
                  </label>
                  <input
                    type="email"
                    value={siteData.primaryEmail}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, primaryEmail: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                  Clinic Address
                </label>
                <input
                  type="text"
                  value={siteData.clinicAddress}
                  onChange={(e) =>
                    updateSiteData((prev) => ({ ...prev, clinicAddress: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                />
              </div>

              <div className="space-y-3 pt-2 border-t border-[#E1EBF1]">
                <h3 className="font-display font-bold text-base text-[#031B4E]">
                  Key Clinical Stats Band
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {siteData.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#ECF5FB]/50 border border-[#E1EBF1] space-y-2.5"
                    >
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={stat.value}
                          onChange={(e) =>
                            updateSiteData((prev) => {
                              const nextStats = [...prev.stats];
                              nextStats[idx] = { ...nextStats[idx], value: e.target.value };
                              return { ...prev, stats: nextStats };
                            })
                          }
                          placeholder="500+"
                          className="px-3 py-2 rounded-xl border border-[#E1EBF1] bg-white text-sm font-bold"
                        />
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) =>
                            updateSiteData((prev) => {
                              const nextStats = [...prev.stats];
                              nextStats[idx] = { ...nextStats[idx], label: e.target.value };
                              return { ...prev, stats: nextStats };
                            })
                          }
                          placeholder="Label"
                          className="col-span-2 px-3 py-2 rounded-xl border border-[#E1EBF1] bg-white text-sm"
                        />
                      </div>
                      <input
                        type="text"
                        value={stat.detail}
                        onChange={(e) =>
                          updateSiteData((prev) => {
                            const nextStats = [...prev.stats];
                            nextStats[idx] = { ...nextStats[idx], detail: e.target.value };
                            return { ...prev, stats: nextStats };
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-[#E1EBF1] bg-white text-xs text-[#566593]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: MEDIA (IMAGES & VIDEOS WITHOUT DB) */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              {/* Doctor Portrait Updater */}
              <div className="bg-white rounded-3xl border border-[#E1EBF1] p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6">
                <div className="relative w-28 h-28 shrink-0">
                  <img
                    src={siteData.doctorPhoto}
                    alt={siteData.doctorName}
                    className={`w-28 h-28 rounded-2xl object-cover object-top border border-[#E1EBF1] ${
                      uploadingTarget === 'doctor' ? 'opacity-50' : ''
                    }`}
                  />
                  {uploadingTarget === 'doctor' && (
                    <div className="absolute inset-0 rounded-2xl bg-[#031B4E]/45 flex items-center justify-center">
                      <Loader2 className="w-6 h-6 text-white animate-spin" />
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#031B4E]">
                      Doctor Profile &amp; Hero Photo
                    </h3>
                    <p className="text-xs text-[#566593]">
                      Upload a photo from your device or paste an image link, then click Publish
                      Live.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <label
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-xs font-semibold ${
                        uploadingTarget === 'doctor'
                          ? 'opacity-70 cursor-wait pointer-events-none'
                          : 'cursor-pointer'
                      }`}
                    >
                      {uploadingTarget === 'doctor' ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-3.5 h-3.5" /> Upload New Photo
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={isUploading}
                        onChange={handleDoctorPhotoUpload}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        updateSiteData((prev) => ({
                          ...prev,
                          doctorPhoto: DOCTOR_PROFILE.photoPath,
                        }))
                      }
                      className="px-4 py-2 rounded-full border border-[#E1EBF1] text-xs font-semibold text-[#031B4E] hover:bg-[#ECF5FB] cursor-pointer"
                    >
                      Restore Original Photo
                    </button>
                  </div>
                  <input
                    type="text"
                    value={siteData.doctorPhoto}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, doctorPhoto: e.target.value }))
                    }
                    placeholder="Or paste image URL..."
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-xs"
                  />
                </div>
              </div>

              {/* Photo Gallery Manager */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={handleAddPhoto}
                  className="lg:col-span-5 bg-white rounded-3xl border border-[#E1EBF1] p-6 space-y-4 h-fit"
                >
                  <h3 className="font-display text-lg font-bold text-[#031B4E] flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-[#00B0D0]" /> Add Gallery Photo
                  </h3>
                  <select
                    value={photoCategory}
                    onChange={(e) => setPhotoCategory(e.target.value as GalleryItem['category'])}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  >
                    <option value="Clinic & Diagnostics">Clinic &amp; Diagnostics</option>
                    <option value="Patient Care">Patient Care</option>
                    <option value="Academic & Conferences">Academic &amp; Conferences</option>
                  </select>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      value={photoTitle}
                      onChange={(e) => setPhotoTitle(e.target.value)}
                      placeholder="Photo title"
                      className="px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                    />
                    <input
                      type="text"
                      value={photoTag}
                      onChange={(e) => setPhotoTag(e.target.value)}
                      placeholder="Tag (e.g. Echo Suite)"
                      className="px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={photoCaption}
                    onChange={(e) => setPhotoCaption(e.target.value)}
                    placeholder="Short caption..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                  <div className="space-y-2">
                    <label
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ECF5FB] hover:bg-[#031B4E] hover:text-white text-xs font-semibold text-[#031B4E] transition-colors ${
                        uploadingTarget === 'gallery'
                          ? 'opacity-70 cursor-wait pointer-events-none'
                          : 'cursor-pointer'
                      }`}
                    >
                      {uploadingTarget === 'gallery' ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-3.5 h-3.5" />{' '}
                          {isSupabaseConfigured ? 'Upload Image' : 'Upload & Compress Image'}
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={isUploading}
                        onChange={handleGalleryPhotoUpload}
                        className="hidden"
                      />
                    </label>
                    {photoUrl && uploadingTarget !== 'gallery' && (
                      <div className="flex items-center gap-2 text-[11px] text-emerald-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Image ready — click Add Photo to Gallery.</span>
                      </div>
                    )}
                    <input
                      required
                      type="text"
                      value={photoUrl}
                      onChange={(e) => setPhotoUrl(e.target.value)}
                      placeholder="Or paste Image URL..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-sm font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Photo to Gallery
                  </button>
                </form>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 h-fit">
                  {siteData.photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="bg-white rounded-2xl border border-[#E1EBF1] overflow-hidden flex flex-col justify-between"
                    >
                      {photo.image && (
                        <img
                          src={photo.image}
                          alt={photo.title}
                          className="w-full aspect-[16/9] object-cover"
                        />
                      )}
                      <div className="p-4 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase text-[#0097B3]">
                            {photo.tag} • {photo.category}
                          </span>
                          <div className="font-display font-bold text-xs text-[#031B4E] line-clamp-1">
                            {photo.title}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            updateSiteData((prev) => ({
                              ...prev,
                              photos: prev.photos.filter((p) => p.id !== photo.id),
                            }))
                          }
                          aria-label="Delete photo"
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Video Gallery Manager */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={handleAddVideo}
                  className="lg:col-span-5 bg-white rounded-3xl border border-[#E1EBF1] p-6 space-y-4 h-fit"
                >
                  <h3 className="font-display text-lg font-bold text-[#031B4E] flex items-center gap-2">
                    <Video className="w-5 h-5 text-[#00B0D0]" /> Add Patient Education Video
                  </h3>
                  <input
                    required
                    type="text"
                    value={vidTitle}
                    onChange={(e) => setVidTitle(e.target.value)}
                    placeholder="Video title"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={vidTopic}
                      onChange={(e) => setVidTopic(e.target.value)}
                      placeholder="Topic (e.g. Echo)"
                      className="px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                    />
                    <input
                      type="text"
                      value={vidDuration}
                      onChange={(e) => setVidDuration(e.target.value)}
                      placeholder="Duration (04:30)"
                      className="px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={vidUrl}
                    onChange={(e) => setVidUrl(e.target.value)}
                    placeholder="YouTube, Vimeo, or .mp4 URL (recommended)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                  <textarea
                    required
                    rows={2}
                    value={vidSummary}
                    onChange={(e) => setVidSummary(e.target.value)}
                    placeholder="Short video description..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                  <textarea
                    rows={2}
                    value={vidHighlights}
                    onChange={(e) => setVidHighlights(e.target.value)}
                    placeholder="Key bullet highlights (one per line)..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-sm font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Video
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {siteData.videos.map((vid) => (
                    <div
                      key={vid.id}
                      className="bg-white rounded-2xl border border-[#E1EBF1] p-5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-[#0097B3]">
                            {vid.topic} • {vid.duration}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[#031B4E]">
                            {vid.title}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            updateSiteData((prev) => ({
                              ...prev,
                              videos: prev.videos.filter((v) => v.id !== vid.id),
                            }))
                          }
                          aria-label="Delete video"
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={vid.videoUrl || ''}
                        onChange={(e) =>
                          updateSiteData((prev) => ({
                            ...prev,
                            videos: prev.videos.map((v) =>
                              v.id === vid.id ? { ...v, videoUrl: e.target.value } : v
                            ),
                          }))
                        }
                        placeholder="Paste YouTube / Vimeo / .mp4 link for this video..."
                        className="w-full px-3 py-2 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
              {/* Supabase Storage: Uploaded Images & Small Files Manager */}
              {isSupabaseConfigured && (
                <div className="bg-white rounded-3xl border border-[#E1EBF1] p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#031B4E] flex items-center gap-2">
                        <FolderOpen className="w-5 h-5 text-[#00B0D0]" /> Uploaded Files &amp;
                        Small Documents (Supabase Storage)
                      </h3>
                      <p className="text-xs text-[#566593] mt-0.5">
                        Upload images (JPG, PNG, WebP, GIF) or small files (PDF, TXT) up to 10 MB
                        into bucket <code>clinic-media</code>.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={fileTitleInput}
                        onChange={(e) => setFileTitleInput(e.target.value)}
                        placeholder="Optional label / title"
                        className="px-3.5 py-2 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-xs"
                      />
                      <label
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-xs font-semibold ${
                          uploadingTarget === 'document'
                            ? 'opacity-70 cursor-wait pointer-events-none'
                            : 'cursor-pointer'
                        }`}
                      >
                        {uploadingTarget === 'document' ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...
                          </>
                        ) : (
                          <>
                            <Upload className="w-3.5 h-3.5" /> Upload Image / PDF / TXT
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif,application/pdf,text/plain"
                          disabled={isUploading}
                          onChange={handleClinicDocumentUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  {loadingAdminData ? (
                    <p className="text-xs text-[#566593]">Loading uploaded files...</p>
                  ) : mediaFiles.length === 0 ? (
                    <p className="text-xs text-[#566593] bg-[#ECF5FB]/50 rounded-2xl p-4">
                      No files uploaded to Supabase Storage yet.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {mediaFiles.map((file) => (
                        <div
                          key={file.id}
                          className="rounded-2xl border border-[#E1EBF1] bg-[#ECF5FB]/30 p-3.5 flex items-center gap-3"
                        >
                          {file.category === 'image' ? (
                            <img
                              src={file.public_url}
                              alt={file.title}
                              className="w-12 h-12 rounded-xl object-cover border border-[#E1EBF1] shrink-0"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-[#031B4E] text-[#7CE8FC] flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5" />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="font-display font-bold text-xs text-[#031B4E] truncate">
                              {file.title}
                            </div>
                            <div className="text-[11px] text-[#566593]">
                              {file.mime_type} • {formatBytes(file.size_bytes)}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                void navigator.clipboard?.writeText(file.public_url);
                                flashNotice('Public file URL copied!');
                              }}
                              title="Copy public URL"
                              className="p-2 rounded-lg text-[#031B4E] hover:bg-white cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <a
                              href={file.public_url}
                              target="_blank"
                              rel="noreferrer"
                              title="Open file"
                              className="p-2 rounded-lg text-[#0097B3] hover:bg-white"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <button
                              type="button"
                              onClick={() => void handleDeleteMediaFile(file)}
                              title="Delete file"
                              className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: APPOINTMENTS INBOX (SUPABASE) */}
          {activeTab === 'appointments' && isSupabaseConfigured && (
            <div className="bg-white rounded-3xl border border-[#E1EBF1] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#031B4E] flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#00B0D0]" /> Patient Appointment Requests
                  </h3>
                  <p className="text-xs text-[#566593] mt-0.5">
                    Protected by Row Level Security — visible only to authenticated clinic admins.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void loadSupabaseAdminData()}
                  className="px-4 py-2 rounded-full bg-[#ECF5FB] hover:bg-[#031B4E] hover:text-white text-xs font-semibold text-[#031B4E] cursor-pointer"
                >
                  Refresh
                </button>
              </div>

              {loadingAdminData ? (
                <p className="text-xs text-[#566593]">Loading appointment requests...</p>
              ) : appointments.length === 0 ? (
                <p className="text-xs text-[#566593] bg-[#ECF5FB]/50 rounded-2xl p-5">
                  No appointment requests yet. Bookings submitted from the website modal will
                  appear here automatically.
                </p>
              ) : (
                <div className="space-y-3">
                  {appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="rounded-2xl border border-[#E1EBF1] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display font-bold text-sm text-[#031B4E]">
                            {appt.patient_name}
                          </span>
                          <a
                            href={`tel:${appt.phone.replace(/\s+/g, '')}`}
                            className="text-xs font-semibold text-[#0097B3] hover:underline"
                          >
                            {appt.phone}
                          </a>
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#ECF5FB] text-[#031B4E]">
                            {appt.status}
                          </span>
                        </div>
                        <div className="text-xs text-[#566593]">
                          {appt.service} • {appt.preferred_date || 'Earliest available'} •{' '}
                          {appt.time_slot || 'Any slot'}
                        </div>
                        {appt.notes && (
                          <div className="text-xs text-[#566593] italic">Notes: {appt.notes}</div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={appt.status}
                          onChange={(e) =>
                            void handleUpdateAppointment(
                              appt.id,
                              e.target.value as AppointmentStatus
                            )
                          }
                          className="px-3 py-1.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-xs font-semibold"
                        >
                          <option value="new">New</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => void handleDeleteAppointment(appt.id)}
                          aria-label="Delete appointment"
                          className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: REVIEWS MANAGER */}
          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddReview}
                className="lg:col-span-5 bg-white rounded-3xl border border-[#E1EBF1] p-6 space-y-4 h-fit"
              >
                <h3 className="font-display text-lg font-bold text-[#031B4E] flex items-center gap-2">
                  <MessageSquarePlus className="w-5 h-5 text-[#00B0D0]" /> Add Patient Review
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    value={revAuthor}
                    onChange={(e) => setRevAuthor(e.target.value)}
                    placeholder="Patient / Doctor Name"
                    className="px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                  <input
                    type="text"
                    value={revDate}
                    onChange={(e) => setRevDate(e.target.value)}
                    placeholder="Month Year"
                    className="px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                  />
                </div>
                <select
                  value={revRating}
                  onChange={(e) => setRevRating(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                >
                  {[5, 4, 3].map((r) => (
                    <option key={r} value={r}>
                      {r} Stars
                    </option>
                  ))}
                </select>
                <textarea
                  required
                  rows={3}
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Patient feedback text..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                />
                <textarea
                  rows={2}
                  value={revReply}
                  onChange={(e) => setRevReply(e.target.value)}
                  placeholder="Optional Infinity Clinics reply..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Review
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {siteData.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-white rounded-2xl border border-[#E1EBF1] p-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#031B4E]">
                        <span>{rev.author}</span>
                        <span className="text-amber-500">{'★'.repeat(rev.rating)}</span>
                        <span className="text-[#566593] font-normal">{rev.date}</span>
                      </div>
                      <p className="text-xs text-[#566593] leading-relaxed">{rev.comment}</p>
                      {rev.doctorReply && (
                        <p className="text-[11px] text-[#0097B3] bg-[#ECF5FB] px-3 py-1.5 rounded-lg">
                          Reply: {rev.doctorReply}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateSiteData((prev) => ({
                          ...prev,
                          reviews: prev.reviews.filter((r) => r.id !== rev.id),
                        }))
                      }
                      aria-label="Delete review"
                      className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ARTICLES / BLOG / CASES */}
          {activeTab === 'articles' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddArticle}
                className="lg:col-span-5 bg-white rounded-3xl border border-[#E1EBF1] p-6 space-y-4 h-fit"
              >
                <h3 className="font-display text-lg font-bold text-[#031B4E] flex items-center gap-2">
                  <Plus className="w-5 h-5 text-[#00B0D0]" /> New Article / Case Study
                </h3>
                <select
                  value={artCategory}
                  onChange={(e) => setArtCategory(e.target.value as ArticlePost['category'])}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                >
                  <option value="Blog">Blog</option>
                  <option value="News & Events">News & Events</option>
                  <option value="Case of the Month">Case of the Month</option>
                </select>
                <input
                  required
                  type="text"
                  value={artTitle}
                  onChange={(e) => setArtTitle(e.target.value)}
                  placeholder="Article headline"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                />
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#031B4E]">
                      Cover Image (Optional)
                    </span>
                    <label
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECF5FB] hover:bg-[#031B4E] hover:text-white text-[11px] font-semibold text-[#031B4E] transition-colors ${
                        uploadingTarget === 'article-new'
                          ? 'opacity-70 cursor-wait pointer-events-none'
                          : 'cursor-pointer'
                      }`}
                    >
                      {uploadingTarget === 'article-new' ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" /> Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-3 h-3" /> Upload Image
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={isUploading}
                        onChange={(e) => handleArticleImageUpload(e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={artImage}
                    onChange={(e) => setArtImage(e.target.value)}
                    placeholder="Or paste cover image URL..."
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-xs"
                  />
                  {artImage && (
                    <img
                      src={artImage}
                      alt="Cover preview"
                      className="w-full aspect-[16/9] object-cover rounded-xl border border-[#E1EBF1]"
                    />
                  )}
                </div>
                <textarea
                  required
                  rows={2}
                  value={artExcerpt}
                  onChange={(e) => setArtExcerpt(e.target.value)}
                  placeholder="Short summary..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  value={artContent}
                  onChange={(e) => setArtContent(e.target.value)}
                  placeholder="Full article paragraphs (press Enter between paragraphs)..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Publish Article
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {siteData.articles.map((art) => (
                  <div
                    key={art.slug}
                    className="bg-white rounded-2xl border border-[#E1EBF1] p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        {art.image && (
                          <img
                            src={art.image}
                            alt={art.title}
                            className="w-20 h-14 rounded-xl object-cover border border-[#E1EBF1] shrink-0"
                          />
                        )}
                        <div className="space-y-1 min-w-0">
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ECF5FB] text-[#0097B3]">
                            {art.category} • {art.date}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[#031B4E]">
                            {art.title}
                          </h4>
                          <p className="text-xs text-[#566593]">{art.excerpt}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateSiteData((prev) => ({
                            ...prev,
                            articles: prev.articles.filter((a) => a.slug !== art.slug),
                          }))
                        }
                        aria-label="Delete article"
                        className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E1EBF1]">
                      <input
                        type="text"
                        value={art.image || ''}
                        onChange={(e) =>
                          updateSiteData((prev) => ({
                            ...prev,
                            articles: prev.articles.map((a) =>
                              a.slug === art.slug ? { ...a, image: e.target.value || undefined } : a
                            ),
                          }))
                        }
                        placeholder="Cover image URL (optional)..."
                        className="flex-1 min-w-[180px] px-3 py-1.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-xs"
                      />
                      <label
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECF5FB] hover:bg-[#031B4E] hover:text-white text-[11px] font-semibold text-[#031B4E] transition-colors ${
                          uploadingTarget === `article-${art.slug}`
                            ? 'opacity-70 cursor-wait pointer-events-none'
                            : 'cursor-pointer'
                        }`}
                      >
                        {uploadingTarget === `article-${art.slug}` ? (
                          <>
                            <Loader2 className="w-3 h-3 animate-spin" /> Uploading...
                          </>
                        ) : (
                          <>
                            <Upload className="w-3 h-3" /> Upload Image
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={isUploading}
                          onChange={(e) => handleArticleImageUpload(e, art.slug)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: FAQS MANAGER */}
          {activeTab === 'faqs' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddFaq}
                className="lg:col-span-5 bg-white rounded-3xl border border-[#E1EBF1] p-6 space-y-4 h-fit"
              >
                <h3 className="font-display text-lg font-bold text-[#031B4E] flex items-center gap-2">
                  <Plus className="w-5 h-5 text-[#00B0D0]" /> Add Patient FAQ
                </h3>
                <select
                  value={faqCategory}
                  onChange={(e) => setFaqCategory(e.target.value as FaqItem['category'])}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                >
                  <option value="General">General</option>
                  <option value="Symptoms & Emergency">Symptoms & Emergency</option>
                  <option value="Prevention & Diet">Prevention & Diet</option>
                  <option value="Clinic & Diagnostics">Clinic & Diagnostics</option>
                </select>
                <input
                  required
                  type="text"
                  value={faqQuestion}
                  onChange={(e) => setFaqQuestion(e.target.value)}
                  placeholder="Patient question..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  value={faqAnswer}
                  onChange={(e) => setFaqAnswer(e.target.value)}
                  placeholder="Clear, evidence-based answer..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add FAQ
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {siteData.faqs.map((faq) => (
                  <div
                    key={faq.id}
                    className="bg-white rounded-2xl border border-[#E1EBF1] p-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ECF5FB] text-[#0097B3]">
                        {faq.category}
                      </span>
                      <h4 className="font-display font-bold text-sm text-[#031B4E]">
                        {faq.question}
                      </h4>
                      <p className="text-xs text-[#566593]">{faq.answer[0]}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateSiteData((prev) => ({
                          ...prev,
                          faqs: prev.faqs.filter((f) => f.id !== faq.id),
                        }))
                      }
                      aria-label="Delete FAQ"
                      className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: CHANGE PASSWORD ONLY */}
          {activeTab === 'password' && (
            <div className="max-w-lg bg-white rounded-3xl border border-[#E1EBF1] p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="font-display text-xl font-bold text-[#031B4E] flex items-center gap-2">
                  <KeyRound className="w-5 h-5 text-[#00B0D0]" /> Change Admin Password
                </h3>
                <p className="text-xs text-[#566593] mt-1">
                  Update the clinic admin passcode.
                </p>
              </div>

              <form onSubmit={handleUpdatePin} className="space-y-3">
                <label className="block text-xs font-bold text-[#031B4E]">
                  New Admin Password
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    required
                    minLength={isSupabaseConfigured ? 8 : 4}
                    type="password"
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    placeholder={
                      isSupabaseConfigured
                        ? 'Enter new password (min 8 chars)'
                        : 'Enter new password (min 4 chars)'
                    }
                    className="flex-1 px-4 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/40 text-sm focus:outline-none focus:bg-white focus:border-[#00B0D0]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-xs font-semibold cursor-pointer"
                  >
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
