import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  CloudUpload,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  HelpCircle,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Megaphone,
  MessageSquarePlus,
  Phone,
  Plus,
  ShieldAlert,
  ShieldCheck,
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
const ADMIN_LOGIN_GUARD_KEY = 'infinity_admin_login_guard_v1';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_SHORT_MS = 60 * 1000; // 60 seconds after 5 failed attempts
const LOCKOUT_LONG_MS = 5 * 60 * 1000; // 5 minutes after 8+ failed attempts
const SESSION_IDLE_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes idle auto-logout
const SESSION_WARNING_MS = 2 * 60 * 1000; // Show warning banner 2 minutes before expiry

interface LoginGuardState {
  attempts: number;
  lockedUntil: number;
}

function readLoginGuard(): LoginGuardState {
  try {
    const raw = window.localStorage.getItem(ADMIN_LOGIN_GUARD_KEY);
    if (!raw) return { attempts: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as Partial<LoginGuardState>;
    return {
      attempts: typeof parsed.attempts === 'number' ? parsed.attempts : 0,
      lockedUntil: typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : 0,
    };
  } catch {
    return { attempts: 0, lockedUntil: 0 };
  }
}

function writeLoginGuard(state: LoginGuardState): void {
  try {
    window.localStorage.setItem(ADMIN_LOGIN_GUARD_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage failures
  }
}

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

type AuthViewMode = 'login' | 'forgot' | 'recovery';

type AdminTab =
  | 'overview'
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
  const [authNotice, setAuthNotice] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [authMode, setAuthMode] = useState<AuthViewMode>('login');
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoveryPassword, setRecoveryPassword] = useState('');
  const [recoveryConfirm, setRecoveryConfirm] = useState('');
  const [sendingRecovery, setSendingRecovery] = useState(false);
  const [loginGuard, setLoginGuard] = useState<LoginGuardState>(() => readLoginGuard());
  const [lockRemainingMs, setLockRemainingMs] = useState<number>(() =>
    Math.max(0, readLoginGuard().lockedUntil - Date.now())
  );
  const [sessionRemainingMs, setSessionRemainingMs] = useState<number>(SESSION_IDLE_TIMEOUT_MS);
  const lastActivityRef = useRef<number>(Date.now());
  const lastTouchWriteRef = useRef<number>(0);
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
        lastActivityRef.current = Date.now();
        setSessionRemainingMs(SESSION_IDLE_TIMEOUT_MS);
        setUnlocked(true);
        setAdminEmail(data.session?.user?.email || '');
        void loadSupabaseAdminData();
      }
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === 'PASSWORD_RECOVERY') {
        setUnlocked(false);
        setAuthMode('recovery');
        setAuthNotice('Recovery link verified. Set your new admin password below.');
        setPinError('');
        return;
      }
      if (isSupabaseAdmin(session)) {
        lastActivityRef.current = Date.now();
        setSessionRemainingMs(SESSION_IDLE_TIMEOUT_MS);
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

  // Rate-limit countdown timer
  useEffect(() => {
    if (loginGuard.lockedUntil <= Date.now()) {
      setLockRemainingMs(0);
      return;
    }
    const tick = () => {
      const rem = Math.max(0, loginGuard.lockedUntil - Date.now());
      setLockRemainingMs(rem);
      if (rem === 0) {
        setPinError('');
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [loginGuard.lockedUntil]);

  useEffect(() => {
    if (!hasLocalOverrides || !unlocked) return;
    const onBeforeUnload = (ev: BeforeUnloadEvent) => {
      ev.preventDefault();
      ev.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [hasLocalOverrides, unlocked]);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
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

  const recordFailedAttempt = () => {
    const nextAttempts = loginGuard.attempts + 1;
    let lockedUntil = 0;
    if (nextAttempts >= 8) {
      lockedUntil = Date.now() + LOCKOUT_LONG_MS;
    } else if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
      lockedUntil = Date.now() + LOCKOUT_SHORT_MS;
    }
    const nextState = { attempts: nextAttempts, lockedUntil };
    setLoginGuard(nextState);
    writeLoginGuard(nextState);
    if (lockedUntil > Date.now()) {
      setLockRemainingMs(lockedUntil - Date.now());
    }
    return nextState;
  };

  const resetLoginGuard = () => {
    const cleared = { attempts: 0, lockedUntil: 0 };
    setLoginGuard(cleared);
    setLockRemainingMs(0);
    writeLoginGuard(cleared);
  };

  const performLogout = useCallback(async (reason?: string) => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUnlocked(false);
    setPinInput('');
    setSessionPassword('');
    setAppointments([]);
    setMediaFiles([]);
    setAuthMode('login');
    setActiveTab('overview');
    setPinError('');
    setAuthNotice(reason || 'You have been signed out safely.');
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
      window.sessionStorage.removeItem(ADMIN_SESSION_PASS_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const handleStaySignedIn = () => {
    lastActivityRef.current = Date.now();
    setSessionRemainingMs(SESSION_IDLE_TIMEOUT_MS);
  };

  // Auto-logout session timeout tracker
  useEffect(() => {
    if (!unlocked) return;
    lastActivityRef.current = Date.now();
    setSessionRemainingMs(SESSION_IDLE_TIMEOUT_MS);

    const onActivity = () => {
      const now = Date.now();
      if (now - lastTouchWriteRef.current > 2000) {
        lastTouchWriteRef.current = now;
        lastActivityRef.current = now;
      }
    };

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart', 'click'] as const;
    events.forEach((ev) => window.addEventListener(ev, onActivity, { passive: true }));

    const timer = window.setInterval(() => {
      const remaining = SESSION_IDLE_TIMEOUT_MS - (Date.now() - lastActivityRef.current);
      if (remaining <= 0) {
        setSessionRemainingMs(0);
        void performLogout('Your session timed out after 15 minutes of inactivity.');
      } else {
        setSessionRemainingMs(remaining);
      }
    }, 1000);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, onActivity));
      window.clearInterval(timer);
    };
  }, [unlocked, performLogout]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loginGuard.lockedUntil > Date.now()) {
      setLockRemainingMs(loginGuard.lockedUntil - Date.now());
      setPinError(`Too many failed attempts. Try again in ${formatCountdown(loginGuard.lockedUntil - Date.now())}.`);
      return;
    }

    const entered = pinInput.trim();
    if (!entered) return;
    setCheckingLogin(true);
    setPinError('');
    setAuthNotice('');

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
        const nextGuard = recordFailedAttempt();
        if (nextGuard.lockedUntil > Date.now()) {
          setPinError(
            `Too many failed attempts. Login locked for ${formatCountdown(nextGuard.lockedUntil - Date.now())}.`
          );
        } else {
          const left = Math.max(0, MAX_FAILED_ATTEMPTS - nextGuard.attempts);
          setPinError(
            `${error?.message || 'Invalid email or password.'}${left <= 3 && left > 0 ? ` (${left} attempts remaining)` : ''}`
          );
        }
        return;
      }
      if (!isSupabaseAdmin(data.session)) {
        await supabase.auth.signOut();
        setPinError('This account does not have admin permission (app_metadata.role = "admin").');
        return;
      }
      resetLoginGuard();
      lastActivityRef.current = Date.now();
      setSessionRemainingMs(SESSION_IDLE_TIMEOUT_MS);
      setActiveTab('overview');
      setUnlocked(true);
      void loadSupabaseAdminData();
      return;
    }

    const workerCheck = await verifyAdminPasswordViaWorker(entered);
    setCheckingLogin(false);

    const allowed =
      workerCheck === 'ok' || (workerCheck === 'unavailable' && entered === storedPin);

    if (allowed) {
      resetLoginGuard();
      lastActivityRef.current = Date.now();
      setSessionRemainingMs(SESSION_IDLE_TIMEOUT_MS);
      setActiveTab('overview');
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
      const nextGuard = recordFailedAttempt();
      if (nextGuard.lockedUntil > Date.now()) {
        setPinError(
          `Too many failed attempts. Login locked for ${formatCountdown(nextGuard.lockedUntil - Date.now())}.`
        );
      } else {
        const left = Math.max(0, MAX_FAILED_ATTEMPTS - nextGuard.attempts);
        setPinError(
          `Incorrect clinic passcode.${left <= 3 && left > 0 ? ` ${left} attempt${left === 1 ? '' : 's'} remaining.` : ' Please try again.'}`
        );
      }
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetEmail = recoveryEmail.trim();
    if (!targetEmail) {
      setPinError('Please enter your admin email address.');
      return;
    }
    setPinError('');
    setAuthNotice('');

    if (!isSupabaseConfigured || !supabase) {
      setAuthNotice(
        'Email password recovery requires Supabase Auth. In passcode mode, update the ADMIN_PASSWORD secret in your Cloudflare Worker dashboard.'
      );
      return;
    }

    setSendingRecovery(true);
    try {
      const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL}admin`;
      const { error } = await supabase.auth.resetPasswordForEmail(targetEmail, { redirectTo });
      if (error) {
        setPinError(error.message || 'Could not send recovery email.');
      } else {
        setAuthNotice(
          `Password recovery link sent to ${targetEmail}. Open the email and follow the link to reset your password.`
        );
      }
    } catch (err) {
      setPinError(err instanceof Error ? err.message : 'Could not send recovery email.');
    } finally {
      setSendingRecovery(false);
    }
  };

  const handleCompleteRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');
    setAuthNotice('');
    if (recoveryPassword.trim().length < 8) {
      setPinError('New password must be at least 8 characters.');
      return;
    }
    if (recoveryPassword !== recoveryConfirm) {
      setPinError('Passwords do not match.');
      return;
    }
    if (!supabase) return;
    setSendingRecovery(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: recoveryPassword.trim() });
      if (error) {
        setPinError(error.message || 'Could not update password.');
        return;
      }
      setRecoveryPassword('');
      setRecoveryConfirm('');
      setAuthMode('login');
      setAuthNotice('Password updated successfully! Sign in with your new password.');
    } finally {
      setSendingRecovery(false);
    }
  };

  const handleLock = () => {
    void performLogout('Signed out of Clinic Admin Panel.');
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
    const isLockedOut = lockRemainingMs > 0;
    return (
      <div className="min-h-[calc(100vh-120px)] bg-gradient-to-br from-[#F4F9FC] via-white to-[#E6F7F6]/60 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-[390px] space-y-4">
          <div className="card-modern rounded-2xl p-6 border border-[#DCE6EE] bg-white shadow-lg shadow-[#123B5D]/8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[#123B5D] text-[#16A6A1] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h1 className="font-display text-lg font-bold text-[#123B5D] leading-tight">
                  {authMode === 'forgot'
                    ? 'Password Recovery'
                    : authMode === 'recovery'
                      ? 'Set New Password'
                      : 'Clinic Admin Login'}
                </h1>
                <p className="text-xs text-[#4E6274] truncate">
                  Infinity Clinics • Dr. Mahendra Maske
                </p>
              </div>
            </div>

            {authNotice && (
              <div className="mb-4 rounded-xl bg-[#E6F7F6] border border-[#16A6A1]/30 px-3.5 py-2.5 text-xs text-[#123B5D] leading-relaxed flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                <span>{authNotice}</span>
              </div>
            )}

            {pinError && (
              <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-700 leading-relaxed flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-[#E85D75] shrink-0 mt-0.5" />
                <span>{pinError}</span>
              </div>
            )}

            {authMode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-3.5">
                {isSupabaseConfigured && (
                  <div>
                    <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                      Admin Email
                    </label>
                    <input
                      required
                      type="email"
                      autoComplete="username"
                      disabled={isLockedOut}
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="admin@clinic.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm text-[#123B5D] focus:outline-none focus:bg-white focus:border-[#16A6A1] disabled:opacity-60"
                    />
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-[#123B5D]">
                      {isSupabaseConfigured ? 'Password' : 'Admin Passcode'}
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setRecoveryEmail(adminEmail);
                        setPinError('');
                        setAuthNotice('');
                        setAuthMode('forgot');
                      }}
                      className="text-[11px] font-semibold text-[#118783] hover:text-[#123B5D] cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      required
                      type={showLoginPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      disabled={isLockedOut}
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder={isSupabaseConfigured ? 'Enter password' : 'Enter passcode'}
                      className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm text-[#123B5D] focus:outline-none focus:bg-white focus:border-[#16A6A1] disabled:opacity-60"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#4E6274] hover:text-[#123B5D] cursor-pointer"
                    >
                      {showLoginPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={checkingLogin || isLockedOut}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A6A1] hover:bg-[#118783] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm cursor-pointer transition-colors shadow-sm"
                >
                  {isLockedOut ? (
                    <>
                      <Clock className="w-4 h-4" /> Locked ({formatCountdown(lockRemainingMs)})
                    </>
                  ) : checkingLogin ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Signing in...
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4" /> Sign In
                    </>
                  )}
                </button>

                <div className="pt-2 border-t border-[#DCE6EE] flex items-center justify-between text-[11px] text-[#4E6274]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#16A6A1]" />
                    Rate-limit protected
                  </span>
                  <span>15 min auto-logout</span>
                </div>
              </form>
            )}

            {authMode === 'forgot' && (
              <form onSubmit={handleForgotPassword} className="space-y-3.5">
                <p className="text-xs text-[#4E6274] leading-relaxed">
                  {isSupabaseConfigured
                    ? 'Enter your registered admin email and we will send a secure password recovery link.'
                    : 'Supabase Auth is not enabled on this deployment. Enter your email to see recovery guidance.'}
                </p>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Admin Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#4E6274] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="email"
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      placeholder="admin@clinic.com"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm text-[#123B5D] focus:outline-none focus:bg-white focus:border-[#16A6A1]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={sendingRecovery}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A6A1] hover:bg-[#118783] disabled:opacity-60 text-white font-semibold text-sm cursor-pointer transition-colors"
                >
                  {sendingRecovery ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4" /> Send Recovery Link
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPinError('');
                    setAuthNotice('');
                    setAuthMode('login');
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold text-[#4E6274] hover:text-[#123B5D] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
                </button>
              </form>
            )}

            {authMode === 'recovery' && (
              <form onSubmit={handleCompleteRecovery} className="space-y-3.5">
                <p className="text-xs text-[#4E6274]">
                  Choose a strong new password (minimum 8 characters).
                </p>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      required
                      minLength={8}
                      type={showNewPassword ? 'text' : 'password'}
                      value={recoveryPassword}
                      onChange={(e) => setRecoveryPassword(e.target.value)}
                      placeholder="New password"
                      className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm text-[#123B5D] focus:outline-none focus:bg-white focus:border-[#16A6A1]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((p) => !p)}
                      aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#4E6274] hover:text-[#123B5D] cursor-pointer"
                    >
                      {showNewPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Confirm New Password
                  </label>
                  <input
                    required
                    minLength={8}
                    type={showNewPassword ? 'text' : 'password'}
                    value={recoveryConfirm}
                    onChange={(e) => setRecoveryConfirm(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm text-[#123B5D] focus:outline-none focus:bg-white focus:border-[#16A6A1]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sendingRecovery}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A6A1] hover:bg-[#118783] disabled:opacity-60 text-white font-semibold text-sm cursor-pointer"
                >
                  {sendingRecovery ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Updating...
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4" /> Update Password
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <div className="text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E6274] hover:text-[#123B5D]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Infinity Clinics Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const newAppointmentsCount = appointments.filter((a) => a.status === 'new').length;
  const sessionWarningActive = sessionRemainingMs <= SESSION_WARNING_MS;

  return (
    <div className="bg-[#F4F9FC] min-h-screen">
      <PageHeader
        eyebrow="Infinity Clinics Management"
        title="Clinic Admin Dashboard"
        subtitle="Manage appointments, doctor & clinic content, media, reviews, articles, and security from one place."
        breadcrumbLabel="Admin Dashboard"
      />

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Session Timeout Warning Banner */}
          {sessionWarningActive && (
            <div className="rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-950 shadow-xs">
              <div className="flex items-center gap-2 font-semibold">
                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  Auto-logout in <span className="tabular-nums font-bold">{formatCountdown(sessionRemainingMs)}</span> due to inactivity.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleStaySignedIn}
                  className="px-3.5 py-1.5 rounded-full bg-[#123B5D] text-white font-semibold cursor-pointer"
                >
                  Stay Signed In
                </button>
                <button
                  type="button"
                  onClick={handleLock}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-amber-300 text-amber-900 font-semibold cursor-pointer"
                >
                  Logout Now
                </button>
              </div>
            </div>
          )}

          {/* Top Action Bar */}
          <div className="bg-white rounded-2xl border border-[#DCE6EE] p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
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
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tabular-nums ${
                  sessionWarningActive
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-[#F4F9FC] text-[#4E6274] border border-[#DCE6EE]'
                }`}
                title="Automatic logout timer resets on any activity"
              >
                <Clock className="w-3.5 h-3.5 text-[#16A6A1]" />
                Session: {formatCountdown(sessionRemainingMs)}
              </span>
              {adminEmail && (
                <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full bg-[#F4F9FC] text-[11px] font-medium text-[#123B5D]">
                  {adminEmail}
                </span>
              )}
              {isUploading && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F9FC] text-xs font-semibold text-[#118783]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Uploading {uploadingFileName || 'file'}...
                </span>
              )}
              {statusNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#118783]">
                  <CheckCircle2 className="w-4 h-4" /> {statusNotice}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4F9FC] hover:bg-[#123B5D] hover:text-white text-xs font-semibold text-[#123B5D] transition-colors"
              >
                Preview Site <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                disabled={publishing}
                onClick={handlePublishLive}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#16A6A1] hover:bg-[#118783] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer shadow-sm"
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DCE6EE] hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs font-semibold text-[#4E6274] cursor-pointer transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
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
              { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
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
              { id: 'password', label: 'Security & Password', icon: KeyRound },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold border cursor-pointer transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#123B5D] text-white border-[#123B5D] shadow-sm'
                      : 'bg-white text-[#123B5D] border-[#DCE6EE] hover:border-[#16A6A1]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 0: DASHBOARD OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* KPI Summary Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {isSupabaseConfigured && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('appointments')}
                    className="card-modern rounded-2xl p-5 text-left cursor-pointer hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#E6F7F6] text-[#16A6A1] flex items-center justify-center">
                        <Calendar className="w-4.5 h-4.5" />
                      </span>
                      {newAppointmentsCount > 0 && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E85D75]/15 text-[#E85D75]">
                          {newAppointmentsCount} new
                        </span>
                      )}
                    </div>
                    <div className="font-display text-2xl font-bold text-[#123B5D] tabular-nums">
                      {appointments.length}
                    </div>
                    <div className="text-xs font-medium text-[#4E6274] mt-0.5">Appointments</div>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setActiveTab('reviews')}
                  className="card-modern rounded-2xl p-5 text-left cursor-pointer hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center mb-3">
                    <Star className="w-4.5 h-4.5" />
                  </div>
                  <div className="font-display text-2xl font-bold text-[#123B5D] tabular-nums">
                    {siteData.reviews.length}
                  </div>
                  <div className="text-xs font-medium text-[#4E6274] mt-0.5">Patient Reviews</div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('articles')}
                  className="card-modern rounded-2xl p-5 text-left cursor-pointer hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#F4F9FC] text-[#123B5D] flex items-center justify-center mb-3">
                    <FileText className="w-4.5 h-4.5" />
                  </div>
                  <div className="font-display text-2xl font-bold text-[#123B5D] tabular-nums">
                    {siteData.articles.length}
                  </div>
                  <div className="text-xs font-medium text-[#4E6274] mt-0.5">Articles & Guides</div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('media')}
                  className="card-modern rounded-2xl p-5 text-left cursor-pointer hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#E6F7F6] text-[#118783] flex items-center justify-center mb-3">
                    <ImageIcon className="w-4.5 h-4.5" />
                  </div>
                  <div className="font-display text-2xl font-bold text-[#123B5D] tabular-nums">
                    {siteData.photos.length + siteData.videos.length}
                  </div>
                  <div className="text-xs font-medium text-[#4E6274] mt-0.5">Photos & Videos</div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('faqs')}
                  className="card-modern rounded-2xl p-5 text-left cursor-pointer hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#E85D75]/10 text-[#E85D75] flex items-center justify-center mb-3">
                    <HelpCircle className="w-4.5 h-4.5" />
                  </div>
                  <div className="font-display text-2xl font-bold text-[#123B5D] tabular-nums">
                    {siteData.faqs.length}
                  </div>
                  <div className="text-xs font-medium text-[#4E6274] mt-0.5">Published FAQs</div>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Quick Actions */}
                <div className="lg:col-span-7 bg-white rounded-3xl border border-[#DCE6EE] p-6 space-y-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#123B5D]">
                      Quick Actions
                    </h2>
                    <p className="text-xs text-[#4E6274]">
                      Jump straight into common clinic website updates.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        tab: 'hero' as AdminTab,
                        title: 'Update Hero & Banner',
                        desc: 'Edit announcement bar & intro',
                        icon: Megaphone,
                      },
                      {
                        tab: 'contact' as AdminTab,
                        title: 'Clinic Info & Timings',
                        desc: 'Phone, WhatsApp, address & stats',
                        icon: Phone,
                      },
                      {
                        tab: 'media' as AdminTab,
                        title: 'Upload Photos & Files',
                        desc: 'Doctor portrait, gallery & PDFs',
                        icon: Upload,
                      },
                      {
                        tab: 'articles' as AdminTab,
                        title: 'Publish Heart Article',
                        desc: 'Blog, news or case of the month',
                        icon: FileText,
                      },
                      {
                        tab: 'reviews' as AdminTab,
                        title: 'Add Patient Review',
                        desc: 'Feature Google reviews on Home',
                        icon: Star,
                      },
                      {
                        tab: 'password' as AdminTab,
                        title: 'Password & Security',
                        desc: 'Update admin password & check guard',
                        icon: KeyRound,
                      },
                    ].map((action) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={action.title}
                          type="button"
                          onClick={() => setActiveTab(action.tab)}
                          className="flex items-start gap-3 p-4 rounded-2xl border border-[#DCE6EE] bg-[#F4F9FC]/50 hover:bg-white hover:border-[#16A6A1] text-left transition-all cursor-pointer"
                        >
                          <div className="w-9 h-9 rounded-xl bg-white border border-[#DCE6EE] text-[#16A6A1] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-display font-bold text-sm text-[#123B5D]">
                              {action.title}
                            </div>
                            <div className="text-xs text-[#4E6274] mt-0.5">{action.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Security & Recent Activity */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="bg-white rounded-3xl border border-[#DCE6EE] p-6 space-y-4">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-5 h-5 text-[#16A6A1]" />
                      <h2 className="font-display text-lg font-bold text-[#123B5D]">
                        Security & Session Status
                      </h2>
                    </div>
                    <ul className="space-y-2.5 text-xs text-[#4E6274]">
                      <li className="flex items-center justify-between py-2 border-b border-[#DCE6EE]/70">
                        <span>Authentication Mode</span>
                        <strong className="text-[#123B5D]">
                          {isSupabaseConfigured ? 'Supabase Auth (Admin)' : 'Passcode / Worker'}
                        </strong>
                      </li>
                      <li className="flex items-center justify-between py-2 border-b border-[#DCE6EE]/70">
                        <span>Login Rate Limiting</span>
                        <strong className="text-emerald-700">Active (5 attempts / lockout)</strong>
                      </li>
                      <li className="flex items-center justify-between py-2 border-b border-[#DCE6EE]/70">
                        <span>Idle Auto-Logout</span>
                        <strong className="text-[#123B5D] tabular-nums">
                          {formatCountdown(sessionRemainingMs)} left
                        </strong>
                      </li>
                      <li className="flex items-center justify-between py-2">
                        <span>Website Content State</span>
                        <strong className={hasLocalOverrides ? 'text-amber-700' : 'text-emerald-700'}>
                          {hasLocalOverrides ? 'Unpublished Draft' : 'Live & Synced'}
                        </strong>
                      </li>
                    </ul>
                  </div>

                  {isSupabaseConfigured && (
                    <div className="bg-white rounded-3xl border border-[#DCE6EE] p-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-bold text-base text-[#123B5D]">
                          Recent Appointments
                        </h3>
                        <button
                          type="button"
                          onClick={() => setActiveTab('appointments')}
                          className="text-xs font-semibold text-[#118783] hover:underline cursor-pointer"
                        >
                          View all →
                        </button>
                      </div>
                      {loadingAdminData ? (
                        <div className="text-xs text-[#4E6274] flex items-center gap-2 py-2">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Loading appointments...
                        </div>
                      ) : appointments.length === 0 ? (
                        <p className="text-xs text-[#4E6274] py-2">
                          No appointment requests yet.
                        </p>
                      ) : (
                        <div className="divide-y divide-[#DCE6EE]/70">
                          {appointments.slice(0, 4).map((appt) => (
                            <div key={appt.id} className="py-2.5 flex items-center justify-between gap-3">
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-[#123B5D] truncate">
                                  {appt.patient_name}
                                </div>
                                <div className="text-[11px] text-[#4E6274] truncate">
                                  {appt.service} • {appt.phone}
                                </div>
                              </div>
                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                                  appt.status === 'new'
                                    ? 'bg-[#E85D75]/15 text-[#E85D75]'
                                    : appt.status === 'confirmed'
                                      ? 'bg-[#E6F7F6] text-[#118783]'
                                      : appt.status === 'completed'
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {appt.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 1: HERO & ANNOUNCEMENT BANNER */}
          {activeTab === 'hero' && (
            <div className="bg-white rounded-3xl border border-[#DCE6EE] p-6 sm:p-8 space-y-6">
              <div className="p-4 rounded-2xl bg-[#F4F9FC]/70 border border-[#CBD8E2] space-y-3">
                <label className="flex items-center justify-between gap-4 cursor-pointer">
                  <div>
                    <div className="font-display font-bold text-sm text-[#123B5D]">
                      Live Top Announcement Banner
                    </div>
                    <div className="text-xs text-[#4E6274]">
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
                    className="w-5 h-5 accent-[#16A6A1]"
                  />
                </label>
                <input
                  type="text"
                  value={siteData.announcementText}
                  onChange={(e) =>
                    updateSiteData((prev) => ({ ...prev, announcementText: e.target.value }))
                  }
                  placeholder="Enter banner message..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-white text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Hero Badge Text
                  </label>
                  <input
                    type="text"
                    value={siteData.heroBadge}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, heroBadge: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Doctor Display Name
                  </label>
                  <input
                    type="text"
                    value={siteData.doctorName}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, doctorName: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Hero H1 Prefix
                  </label>
                  <input
                    type="text"
                    value={siteData.heroTitlePrefix}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, heroTitlePrefix: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Hero H1 Highlight (Cyan)
                  </label>
                  <input
                    type="text"
                    value={siteData.heroTitleHighlight}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, heroTitleHighlight: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Hero H1 Suffix
                  </label>
                  <input
                    type="text"
                    value={siteData.heroTitleSuffix}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, heroTitleSuffix: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Medical Qualifications
                  </label>
                  <input
                    type="text"
                    value={siteData.credentials}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, credentials: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Clinical Title
                  </label>
                  <input
                    type="text"
                    value={siteData.title}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, title: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                  Doctor Intro Paragraph
                </label>
                <textarea
                  rows={3}
                  value={siteData.intro}
                  onChange={(e) => updateSiteData((prev) => ({ ...prev, intro: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                />
              </div>
            </div>
          )}

          {/* TAB 2: CLINIC INFO & STATS */}
          {activeTab === 'contact' && (
            <div className="bg-white rounded-3xl border border-[#DCE6EE] p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Primary Appointment Phone
                  </label>
                  <input
                    type="text"
                    value={siteData.primaryPhone}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, primaryPhone: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Secondary Phone
                  </label>
                  <input
                    type="text"
                    value={siteData.secondaryPhone}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, secondaryPhone: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    WhatsApp Number (Country code, no +)
                  </label>
                  <input
                    type="text"
                    value={siteData.whatsappNumber}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                    Primary Contact Email
                  </label>
                  <input
                    type="email"
                    value={siteData.primaryEmail}
                    onChange={(e) =>
                      updateSiteData((prev) => ({ ...prev, primaryEmail: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#123B5D] mb-1">
                  Clinic Address
                </label>
                <input
                  type="text"
                  value={siteData.clinicAddress}
                  onChange={(e) =>
                    updateSiteData((prev) => ({ ...prev, clinicAddress: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                />
              </div>

              <div className="space-y-3 pt-2 border-t border-[#DCE6EE]">
                <h3 className="font-display font-bold text-base text-[#123B5D]">
                  Key Clinical Stats Band
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {siteData.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#F4F9FC]/50 border border-[#DCE6EE] space-y-2.5"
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
                          placeholder="10000+"
                          className="px-3 py-2 rounded-xl border border-[#DCE6EE] bg-white text-sm font-bold"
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
                          className="col-span-2 px-3 py-2 rounded-xl border border-[#DCE6EE] bg-white text-sm"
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
                        className="w-full px-3 py-2 rounded-xl border border-[#DCE6EE] bg-white text-xs text-[#4E6274]"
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
              <div className="bg-white rounded-3xl border border-[#DCE6EE] p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6">
                <div className="relative w-28 h-28 shrink-0">
                  <img
                    src={siteData.doctorPhoto}
                    alt={siteData.doctorName}
                    className={`w-28 h-28 rounded-2xl object-cover object-top border border-[#DCE6EE] ${
                      uploadingTarget === 'doctor' ? 'opacity-50' : ''
                    }`}
                  />
                  {uploadingTarget === 'doctor' && (
                    <div className="absolute inset-0 rounded-2xl bg-[#123B5D]/45 flex items-center justify-center">
                      <Loader2 className="w-6 h-6 text-white animate-spin" />
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#123B5D]">
                      Doctor Profile &amp; Hero Photo
                    </h3>
                    <p className="text-xs text-[#4E6274]">
                      Upload a photo from your device or paste an image link, then click Publish
                      Live.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <label
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-xs font-semibold ${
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
                      className="px-4 py-2 rounded-full border border-[#DCE6EE] text-xs font-semibold text-[#123B5D] hover:bg-[#F4F9FC] cursor-pointer"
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
                    className="w-full px-3.5 py-2 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-xs"
                  />
                </div>
              </div>

              {/* Photo Gallery Manager */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={handleAddPhoto}
                  className="lg:col-span-5 bg-white rounded-3xl border border-[#DCE6EE] p-6 space-y-4 h-fit"
                >
                  <h3 className="font-display text-lg font-bold text-[#123B5D] flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-[#16A6A1]" /> Add Gallery Photo
                  </h3>
                  <select
                    value={photoCategory}
                    onChange={(e) => setPhotoCategory(e.target.value as GalleryItem['category'])}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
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
                      className="px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                    />
                    <input
                      type="text"
                      value={photoTag}
                      onChange={(e) => setPhotoTag(e.target.value)}
                      placeholder="Tag (e.g. Echo Suite)"
                      className="px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={photoCaption}
                    onChange={(e) => setPhotoCaption(e.target.value)}
                    placeholder="Short caption..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                  <div className="space-y-2">
                    <label
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4F9FC] hover:bg-[#123B5D] hover:text-white text-xs font-semibold text-[#123B5D] transition-colors ${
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
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Photo to Gallery
                  </button>
                </form>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 h-fit">
                  {siteData.photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="bg-white rounded-2xl border border-[#DCE6EE] overflow-hidden flex flex-col justify-between"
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
                          <span className="text-[10px] font-bold uppercase text-[#118783]">
                            {photo.tag} • {photo.category}
                          </span>
                          <div className="font-display font-bold text-xs text-[#123B5D] line-clamp-1">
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
                  className="lg:col-span-5 bg-white rounded-3xl border border-[#DCE6EE] p-6 space-y-4 h-fit"
                >
                  <h3 className="font-display text-lg font-bold text-[#123B5D] flex items-center gap-2">
                    <Video className="w-5 h-5 text-[#16A6A1]" /> Add Patient Education Video
                  </h3>
                  <input
                    required
                    type="text"
                    value={vidTitle}
                    onChange={(e) => setVidTitle(e.target.value)}
                    placeholder="Video title"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={vidTopic}
                      onChange={(e) => setVidTopic(e.target.value)}
                      placeholder="Topic (e.g. Echo)"
                      className="px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                    />
                    <input
                      type="text"
                      value={vidDuration}
                      onChange={(e) => setVidDuration(e.target.value)}
                      placeholder="Duration (04:30)"
                      className="px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={vidUrl}
                    onChange={(e) => setVidUrl(e.target.value)}
                    placeholder="YouTube, Vimeo, or .mp4 URL (recommended)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                  <textarea
                    required
                    rows={2}
                    value={vidSummary}
                    onChange={(e) => setVidSummary(e.target.value)}
                    placeholder="Short video description..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                  <textarea
                    rows={2}
                    value={vidHighlights}
                    onChange={(e) => setVidHighlights(e.target.value)}
                    placeholder="Key bullet highlights (one per line)..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Video
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {siteData.videos.map((vid) => (
                    <div
                      key={vid.id}
                      className="bg-white rounded-2xl border border-[#DCE6EE] p-5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-[#118783]">
                            {vid.topic} • {vid.duration}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[#123B5D]">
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
                        className="w-full px-3 py-2 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
              {/* Supabase Storage: Uploaded Images & Small Files Manager */}
              {isSupabaseConfigured && (
                <div className="bg-white rounded-3xl border border-[#DCE6EE] p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#123B5D] flex items-center gap-2">
                        <FolderOpen className="w-5 h-5 text-[#16A6A1]" /> Uploaded Files &amp;
                        Small Documents (Supabase Storage)
                      </h3>
                      <p className="text-xs text-[#4E6274] mt-0.5">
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
                        className="px-3.5 py-2 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-xs"
                      />
                      <label
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-xs font-semibold ${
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
                    <p className="text-xs text-[#4E6274]">Loading uploaded files...</p>
                  ) : mediaFiles.length === 0 ? (
                    <p className="text-xs text-[#4E6274] bg-[#F4F9FC]/50 rounded-2xl p-4">
                      No files uploaded to Supabase Storage yet.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {mediaFiles.map((file) => (
                        <div
                          key={file.id}
                          className="rounded-2xl border border-[#DCE6EE] bg-[#F4F9FC]/30 p-3.5 flex items-center gap-3"
                        >
                          {file.category === 'image' ? (
                            <img
                              src={file.public_url}
                              alt={file.title}
                              className="w-12 h-12 rounded-xl object-cover border border-[#DCE6EE] shrink-0"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-[#123B5D] text-[#7EE2DC] flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5" />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="font-display font-bold text-xs text-[#123B5D] truncate">
                              {file.title}
                            </div>
                            <div className="text-[11px] text-[#4E6274]">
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
                              className="p-2 rounded-lg text-[#123B5D] hover:bg-white cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <a
                              href={file.public_url}
                              target="_blank"
                              rel="noreferrer"
                              title="Open file"
                              className="p-2 rounded-lg text-[#118783] hover:bg-white"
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
            <div className="bg-white rounded-3xl border border-[#DCE6EE] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#123B5D] flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#16A6A1]" /> Patient Appointment Requests
                  </h3>
                  <p className="text-xs text-[#4E6274] mt-0.5">
                    Protected by Row Level Security — visible only to authenticated clinic admins.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void loadSupabaseAdminData()}
                  className="px-4 py-2 rounded-full bg-[#F4F9FC] hover:bg-[#123B5D] hover:text-white text-xs font-semibold text-[#123B5D] cursor-pointer"
                >
                  Refresh
                </button>
              </div>

              {loadingAdminData ? (
                <p className="text-xs text-[#4E6274]">Loading appointment requests...</p>
              ) : appointments.length === 0 ? (
                <p className="text-xs text-[#4E6274] bg-[#F4F9FC]/50 rounded-2xl p-5">
                  No appointment requests yet. Bookings submitted from the website modal will
                  appear here automatically.
                </p>
              ) : (
                <div className="space-y-3">
                  {appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="rounded-2xl border border-[#DCE6EE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display font-bold text-sm text-[#123B5D]">
                            {appt.patient_name}
                          </span>
                          <a
                            href={`tel:${appt.phone.replace(/\s+/g, '')}`}
                            className="text-xs font-semibold text-[#118783] hover:underline"
                          >
                            {appt.phone}
                          </a>
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#F4F9FC] text-[#123B5D]">
                            {appt.status}
                          </span>
                        </div>
                        <div className="text-xs text-[#4E6274]">
                          {appt.service} • {appt.preferred_date || 'Earliest available'} •{' '}
                          {appt.time_slot || 'Any slot'}
                        </div>
                        {appt.notes && (
                          <div className="text-xs text-[#4E6274] italic">Notes: {appt.notes}</div>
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
                          className="px-3 py-1.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-xs font-semibold"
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
                className="lg:col-span-5 bg-white rounded-3xl border border-[#DCE6EE] p-6 space-y-4 h-fit"
              >
                <h3 className="font-display text-lg font-bold text-[#123B5D] flex items-center gap-2">
                  <MessageSquarePlus className="w-5 h-5 text-[#16A6A1]" /> Add Patient Review
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    value={revAuthor}
                    onChange={(e) => setRevAuthor(e.target.value)}
                    placeholder="Patient / Doctor Name"
                    className="px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                  <input
                    type="text"
                    value={revDate}
                    onChange={(e) => setRevDate(e.target.value)}
                    placeholder="Month Year"
                    className="px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                  />
                </div>
                <select
                  value={revRating}
                  onChange={(e) => setRevRating(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                />
                <textarea
                  rows={2}
                  value={revReply}
                  onChange={(e) => setRevReply(e.target.value)}
                  placeholder="Optional Infinity Clinics reply..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Review
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {siteData.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-white rounded-2xl border border-[#DCE6EE] p-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#123B5D]">
                        <span>{rev.author}</span>
                        <span className="text-amber-500">{'★'.repeat(rev.rating)}</span>
                        <span className="text-[#4E6274] font-normal">{rev.date}</span>
                      </div>
                      <p className="text-xs text-[#4E6274] leading-relaxed">{rev.comment}</p>
                      {rev.doctorReply && (
                        <p className="text-[11px] text-[#118783] bg-[#F4F9FC] px-3 py-1.5 rounded-lg">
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
                className="lg:col-span-5 bg-white rounded-3xl border border-[#DCE6EE] p-6 space-y-4 h-fit"
              >
                <h3 className="font-display text-lg font-bold text-[#123B5D] flex items-center gap-2">
                  <Plus className="w-5 h-5 text-[#16A6A1]" /> New Article / Case Study
                </h3>
                <select
                  value={artCategory}
                  onChange={(e) => setArtCategory(e.target.value as ArticlePost['category'])}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                />
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#123B5D]">
                      Cover Image (Optional)
                    </span>
                    <label
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F9FC] hover:bg-[#123B5D] hover:text-white text-[11px] font-semibold text-[#123B5D] transition-colors ${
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
                    className="w-full px-3.5 py-2 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-xs"
                  />
                  {artImage && (
                    <img
                      src={artImage}
                      alt="Cover preview"
                      className="w-full aspect-[16/9] object-cover rounded-xl border border-[#DCE6EE]"
                    />
                  )}
                </div>
                <textarea
                  required
                  rows={2}
                  value={artExcerpt}
                  onChange={(e) => setArtExcerpt(e.target.value)}
                  placeholder="Short summary..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  value={artContent}
                  onChange={(e) => setArtContent(e.target.value)}
                  placeholder="Full article paragraphs (press Enter between paragraphs)..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Publish Article
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {siteData.articles.map((art) => (
                  <div
                    key={art.slug}
                    className="bg-white rounded-2xl border border-[#DCE6EE] p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        {art.image && (
                          <img
                            src={art.image}
                            alt={art.title}
                            className="w-20 h-14 rounded-xl object-cover border border-[#DCE6EE] shrink-0"
                          />
                        )}
                        <div className="space-y-1 min-w-0">
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F4F9FC] text-[#118783]">
                            {art.category} • {art.date}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[#123B5D]">
                            {art.title}
                          </h4>
                          <p className="text-xs text-[#4E6274]">{art.excerpt}</p>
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
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#DCE6EE]">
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
                        className="flex-1 min-w-[180px] px-3 py-1.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-xs"
                      />
                      <label
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F9FC] hover:bg-[#123B5D] hover:text-white text-[11px] font-semibold text-[#123B5D] transition-colors ${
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
                className="lg:col-span-5 bg-white rounded-3xl border border-[#DCE6EE] p-6 space-y-4 h-fit"
              >
                <h3 className="font-display text-lg font-bold text-[#123B5D] flex items-center gap-2">
                  <Plus className="w-5 h-5 text-[#16A6A1]" /> Add Patient FAQ
                </h3>
                <select
                  value={faqCategory}
                  onChange={(e) => setFaqCategory(e.target.value as FaqItem['category'])}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  value={faqAnswer}
                  onChange={(e) => setFaqAnswer(e.target.value)}
                  placeholder="Clear, evidence-based answer..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add FAQ
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {siteData.faqs.map((faq) => (
                  <div
                    key={faq.id}
                    className="bg-white rounded-2xl border border-[#DCE6EE] p-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F4F9FC] text-[#118783]">
                        {faq.category}
                      </span>
                      <h4 className="font-display font-bold text-sm text-[#123B5D]">
                        {faq.question}
                      </h4>
                      <p className="text-xs text-[#4E6274]">{faq.answer[0]}</p>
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
            <div className="max-w-lg bg-white rounded-3xl border border-[#DCE6EE] p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="font-display text-xl font-bold text-[#123B5D] flex items-center gap-2">
                  <KeyRound className="w-5 h-5 text-[#16A6A1]" /> Change Admin Password
                </h3>
                <p className="text-xs text-[#4E6274] mt-1">
                  Update the clinic admin passcode.
                </p>
              </div>

              <form onSubmit={handleUpdatePin} className="space-y-3">
                <label className="block text-xs font-bold text-[#123B5D]">
                  New Admin Password
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <input
                      required
                      minLength={isSupabaseConfigured ? 8 : 4}
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value)}
                      placeholder={
                        isSupabaseConfigured
                          ? 'Enter new password (min 8 chars)'
                          : 'Enter new password (min 4 chars)'
                      }
                      className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/40 text-sm focus:outline-none focus:bg-white focus:border-[#16A6A1]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#4E6274] hover:text-[#123B5D] cursor-pointer"
                    >
                      {showNewPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-xs font-semibold cursor-pointer"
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
