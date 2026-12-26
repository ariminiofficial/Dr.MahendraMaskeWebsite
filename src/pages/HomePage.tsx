import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  PlayCircle,
  BookOpen,
  Star,
  HeartPulse,
  Stethoscope,
  Activity,
  ShieldCheck,
  Calendar,
  Search,
  Pause,
  Play,
  ExternalLink,
  Navigation,
  Trophy,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import {
  SERVICE_PILLARS,
  TREATMENTS_LIST,
  TreatmentCategory,
} from '../data/servicesAndTreatments';
import {
  PATIENT_REVIEWS,
  CARDIOLOGY_FAQS,
  ARTICLES_AND_POSTS,
  PHOTO_GALLERY_ITEMS,
  VIDEO_GALLERY_ITEMS,
} from '../data/communityContent';
import { Heart3DViewer } from '../components/Heart3DViewer';
import { CardiacProcedureDiagram } from '../components/HeartCareVisuals';
import { HeartCheckupPlanner } from '../components/HeartCheckupPlanner';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { useClinicStatus } from '../utils/clinicClock';
import { useSiteData } from '../context/SiteDataContext';
import { assetUrl } from '../utils/asset';
import { EcgWaveform } from '../components/EcgWaveform';

interface HomePageProps {
  onOpenAppointment: (preselectedService?: string) => void;
}

const TREATMENT_CATEGORIES: ('All' | TreatmentCategory)[] = [
  'All',
  'Interventional Procedure',
  'Diagnostic Test',
  'Cardiac Condition',
  'Symptom Care',
  'Preventive & Paediatric',
];

const HERO_GREETINGS = {
  EN: 'Comprehensive adult & paediatric cardiology, echocardiography, TMT & interventional care in Nagpur.',
  HI: 'नागपुर में संपूर्ण वयस्क और बाल हृदय रोग परामर्श, इको, ईसीजी, टीएमटी और एंजियोप्लास्टी सेवाएँ।',
  MR: 'नागपूर येथे प्रौढ व बाल हृदयविकार तपासणी, इको, ईसीजी, टीएमटी व अँजिओप्लास्टी उपचार एकाच छताखाली.',
} as const;

export const HomePage: React.FC<HomePageProps> = ({ onOpenAppointment }) => {
  const { siteData } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<'All' | TreatmentCategory>('All');
  const [treatmentSearch, setTreatmentSearch] = useState('');
  const [heroLang, setHeroLang] = useState<'EN' | 'HI' | 'MR'>('EN');
  const [expandedServiceIds, setExpandedServiceIds] = useState<string[]>([]);
  const [showDiagrams, setShowDiagrams] = useState(false);
  const [activeAchievement, setActiveAchievement] = useState<{
    title: string;
    subtitle: string;
    image: string;
    description: string;
  } | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(siteData.faqs[0]?.id || '');

  const toggleServiceExpand = (id: string) => {
    setExpandedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const clinicStatus = useClinicStatus();

  const reviewsList = siteData.reviews.length > 0 ? siteData.reviews : PATIENT_REVIEWS;

  useEffect(() => {
    if (!activeAchievement) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setActiveAchievement(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeAchievement]);

  useEffect(() => {
    if (!isAutoPlay || reviewsList.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % reviewsList.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [isAutoPlay, reviewsList.length]);

  const filteredTreatments = TREATMENTS_LIST.filter((t) => {
    const matchCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const q = treatmentSearch.trim().toLowerCase();
    const matchQuery =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.shortDesc.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const safeReviewIdx = activeReviewIdx % reviewsList.length;
  const spotlightReview = reviewsList[safeReviewIdx];

  return (
    <div className="bg-white text-[#123B5D] overflow-x-clip">
      {siteData.announcementEnabled && siteData.announcementText && (
        <div className="bg-[#16A6A1] text-white text-xs font-semibold py-2 px-4 text-center">
          {siteData.announcementText}
        </div>
      )}
      {/* 1. CLINICMASTER SIGNATURE HERO WITH FLOATING CARDS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F4F9FC]/85 via-white to-[#F4F9FC]/50 py-7 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Left Composite Visual (Desktop: Large Doctor Portrait + Floating Heart Card + OPD Widget) */}
            <div className="hidden lg:block lg:col-span-6 relative px-4">
              <div className="relative max-w-md ml-10">
                <div className="rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-[#F4F9FC] aspect-[4/4.35]">
                  <img
                    src={siteData.doctorPhoto}
                    alt={`${siteData.doctorName} — Best Cardiologist in Nagpur`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Floating Left Mini 3D Heart Badge with Vertical Strip */}
                <a
                  href="#heart-3d"
                  className="flex absolute -left-10 top-8 bg-white p-2.5 rounded-2xl shadow-xl border border-[#DCE6EE] items-stretch gap-2 animate-float group"
                >
                  <div
                    className="bg-[#123B5D] text-white text-[10px] font-bold uppercase tracking-widest px-2 py-3 rounded-xl flex items-center justify-center"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    3D Heart Explorer
                  </div>
                  <div className="w-24 rounded-xl overflow-hidden relative bg-[#0A0F1C]">
                    <img
                      src={assetUrl('images/heart-3d-render.jpg')}
                      alt="3D Heart Preview"
                      className="w-full h-28 object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-x-1.5 bottom-1.5 bg-[#123B5D]/80 backdrop-blur-xs text-white text-[10.5px] font-semibold px-2 py-1 rounded-full text-center">
                      Interactive 360°
                    </div>
                  </div>
                </a>

                {/* Floating Open Hours Teal Card */}
                <div className="absolute -right-8 -bottom-6 w-64 rounded-3xl bg-[#16A6A1] text-white p-5 shadow-xl shadow-[#16A6A1]/25">
                  <div className="flex w-13 h-13 rounded-full bg-[#123B5D] border-[3px] border-white items-center justify-center absolute -right-4 -top-4 shadow-md">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-display text-base font-bold mb-1">Infinity Clinics OPD</h2>
                  <div className="text-[11px] font-medium text-white/90 mb-2.5 flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${clinicStatus.isWithinHours ? 'bg-emerald-300 animate-pulse' : 'bg-white'
                        }`}
                    />
                    <span>{clinicStatus.sublabel}</span>
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    <li className="flex justify-between border-b border-white/20 pb-1">
                      <span>Mon – Sat</span>
                      <strong className="font-semibold">Available</strong>
                    </li>
                    <li className="flex justify-between pt-0.5">
                      <span>Emergency</span>
                      <strong className="font-semibold">24×7 Guidance</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Narrative & Horizontal CTAs — Clean Editorial Layout */}
            <div className="lg:col-span-6 space-y-4 lg:space-y-5">
              {/* Mobile First-Glance: Doctor Photo + Name side-by-side above the fold */}
              <div className="flex lg:hidden items-center gap-4">
                <div className="w-24 sm:w-32 aspect-[4/4.6] rounded-2xl overflow-hidden border-[3px] border-white shadow-lg bg-[#F4F9FC] shrink-0">
                  <img
                    src={siteData.doctorPhoto}
                    alt={`${siteData.doctorName} — Cardiologist in Nagpur`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#E85D75]">
                    <HeartPulse className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Cardiologist • Nagpur</span>
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#123B5D] tracking-tight leading-[1.1]">
                    {siteData.doctorName}
                  </h1>
                  <p className="text-xs sm:text-sm font-bold text-[#118783] leading-snug">
                    MBBS • MD (Medicine) • DM (Cardiology)
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#4E6274] font-medium leading-snug">
                    Director — Infinity Clinics, Nagpur
                  </p>
                </div>
              </div>

              {/* Desktop Eyebrow & Doctor Identity */}
              <div className="hidden lg:inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#E85D75]">
                <HeartPulse className="w-4 h-4 shrink-0" />
                <span>{siteData.heroBadge}</span>
              </div>

              <div className="hidden lg:block space-y-1.5">
                <h1 className="font-display text-[44px] font-extrabold text-[#123B5D] tracking-tight leading-[1.08]">
                  {siteData.doctorName}
                </h1>
                <p className="text-base font-bold text-[#118783] tracking-wide">
                  MBBS <span className="text-[#CBD8E2] mx-1">•</span> MD (General Medicine){' '}
                  <span className="text-[#CBD8E2] mx-1">•</span> DM (Cardiology)
                </p>
                <p className="text-sm text-[#4E6274] font-medium">
                  Physician, Intensivist &amp; Director — Infinity Clinics, Nagpur
                </p>
              </div>

              {/* Tagline */}
              <p className="font-display text-xl sm:text-2xl font-bold text-[#123B5D] leading-snug pt-0.5">
                <span className="text-[#16A6A1]">{siteData.heroTitlePrefix}</span>
                <span className="underline decoration-[#E85D75]/75 decoration-[3px] underline-offset-4">
                  {siteData.heroTitleHighlight}
                </span>
                {siteData.heroTitleSuffix}
              </p>

              {/* Borderless Summary + Minimal Language Switcher */}
              <div className="space-y-2 max-w-xl">
                <p className="text-sm sm:text-[15px] text-[#4E6274] leading-relaxed">
                  {HERO_GREETINGS[heroLang]}
                </p>
                <div className="inline-flex items-center gap-3 text-xs font-semibold">
                  {(['EN', 'HI', 'MR'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setHeroLang(code)}
                      className={`pb-0.5 transition-colors cursor-pointer border-b-2 ${
                        heroLang === code
                          ? 'border-[#16A6A1] text-[#123B5D] font-bold'
                          : 'border-transparent text-[#4E6274]/75 hover:text-[#123B5D]'
                      }`}
                    >
                      {code === 'EN' ? 'English' : code === 'HI' ? 'हिन्दी' : 'मराठी'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Horizontal CTA Row with Blinking Appointment Button */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAppointment()}
                  className="appointment-blink inline-flex items-center gap-2.5 pl-4 pr-1.5 py-2 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-bold transition-all cursor-pointer group"
                >
                  <span className="w-2 h-2 rounded-full bg-[#E85D75] animate-dot-blink ring-2 ring-white/80 shrink-0" />
                  <span>Book Appointment</span>
                  <span className="w-7 h-7 rounded-full bg-white text-[#123B5D] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <a
                  href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#123B5D] hover:bg-[#0E314E] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#7EE2DC]" />
                  {siteData.primaryPhone}
                </a>

                <a
                  href={`https://wa.me/${siteData.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>

              {/* Mobile Compact Availability + 3D Heart Quick Strip */}
              <div className="flex lg:hidden items-center justify-between gap-2 pt-3 border-t border-[#DCE6EE] text-xs">
                <div className="flex items-center gap-2 text-[#123B5D] font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#16A6A1] shrink-0" />
                  <span>Mon–Sat Available</span>
                  <span className="text-[#CBD8E2]">•</span>
                  <span className="text-[#118783]">24×7 Emergency</span>
                </div>
                <a
                  href="#heart-3d"
                  className="inline-flex items-center gap-1 text-[#16A6A1] font-bold shrink-0"
                >
                  3D Heart <ArrowRight className="w-3 h-3" />
                </a>
              </div>

              {/* Clean Single-Line Trust Metadata (no pill boxes) */}
              <div className="pt-3 lg:pt-4 border-t border-[#DCE6EE] flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4E6274]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#123B5D] tabular-nums">
                    <ShieldCheck className="w-4 h-4 text-[#16A6A1] shrink-0" />
                    MMC Reg. {DOCTOR_PROFILE.mmcRegNo}
                  </span>
                  <span className="text-[#CBD8E2]">•</span>
                  <span className="font-medium text-[#123B5D]">CSI Member (2018)</span>
                  <span className="text-[#CBD8E2]">•</span>
                  <span className="font-medium text-[#123B5D]">IndiaLive 2025 Panellist</span>
                </div>
                <div className="w-20 shrink-0 hidden sm:block">
                  <EcgWaveform className="w-full h-5" strokeColor="#16A6A1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DARK NAVY STATS BAND WITH AVATAR CLUSTER */}
      <section className="bg-[#123B5D] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <div className="flex -space-x-3">
                {[
                  assetUrl('images/dr-mahendra-maske.jpg'),
                  assetUrl('images/cardiology-consult-patient.jpg'),
                  assetUrl('images/clinic-consultation.jpg'),
                  assetUrl('images/echo-diagnostics.jpg'),
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Cardiology care highlight"
                    className="w-12 h-12 rounded-full object-cover border-[3px] border-white"
                  />
                ))}
              </div>
              <h2 className="font-display text-xl font-semibold leading-snug">
                Best Cardiologist in Nagpur for Adult & Paediatric Cardiac Care
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {siteData.stats.map((stat) => (
                <div key={stat.label} className="border-l border-white/15 pl-4">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-xs font-semibold text-[#16A6A1] mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 3D HEART STUDIO */}
      <section id="heart-3d" className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F4F9FC] text-[#118783] text-xs font-bold uppercase tracking-wider">
                Interactive 3D Cardiac Anatomy
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#123B5D] mt-2.5">
                Explore Heart Chambers, Arteries & Valves in 3D
              </h2>
            </div>
            <p className="text-sm text-[#4E6274] max-w-md">
              Rotate the 3D beating heart and select any numbered marker to see Dr. Mahendra
              Maske’s diagnostic and interventional protocols.
            </p>
          </div>
          <Heart3DViewer />
        </div>
      </section>

      {/* 4. SERVICES SHOWCASE ON SOFT ICE-BLUE (#F4F9FC) */}
      <section className="py-16 lg:py-22 bg-[#F4F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-[#118783] text-xs font-bold uppercase tracking-wider">
                Our Cardiology Services
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#123B5D] mt-2.5">
                Start Feeling Your Best — Services at Infinity Clinics
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B5D] hover:text-[#16A6A1]"
            >
              All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex items-center justify-between md:hidden text-[11px] font-semibold text-[#118783] mb-2">
            <span>Swipe to explore services</span>
            <span>→</span>
          </div>

          <div className="flex overflow-x-auto overflow-y-hidden touch-pan-x snap-x snap-mandatory gap-4 pb-2 no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:pb-0 md:overflow-visible">
            {SERVICE_PILLARS.map((pillar, i) => {
              const isExpanded = expandedServiceIds.includes(pillar.id);
              const visibleItems = isExpanded ? pillar.items : pillar.items.slice(0, 2);
              return (
                <div
                  key={pillar.id}
                  className="w-[82vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none group bg-white rounded-3xl overflow-hidden border border-[#DCE6EE] hover:border-[#16A6A1] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#F4F9FC]">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#123B5D]/88 backdrop-blur-xs text-white text-[11px] font-bold">
                        0{i + 1}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="text-[11px] font-bold text-[#118783] uppercase tracking-wider">
                        {pillar.subtitle}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#123B5D] mt-1">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#4E6274] mt-1.5 leading-relaxed line-clamp-2">
                        {pillar.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#DCE6EE] pt-3">
                        {visibleItems.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#123B5D]/90"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A6A1] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {pillar.items.length > 2 && (
                        <button
                          type="button"
                          onClick={() => toggleServiceExpand(pillar.id)}
                          className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#118783] hover:text-[#123B5D] cursor-pointer"
                        >
                          {isExpanded
                            ? 'Show Less'
                            : `View More (${pillar.items.length - 2} more)`}
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''
                              }`}
                          />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-0 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenAppointment(pillar.title)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Book Visit <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      to="/services"
                      className="text-xs font-semibold text-[#4E6274] hover:text-[#123B5D]"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE HEART CHECK-UP & VISIT PLANNER */}
      <HeartCheckupPlanner onOpenAppointment={onOpenAppointment} />

      {/* 5. WHY CHOOSE DR. MAHENDRA MASKE — ORBITAL RINGS SECTION */}
      <section className="py-16 lg:py-24 bg-[#123B5D] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Portrait with Concentric Spinning Orbital Rings */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-6">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88">
              {/* Orbital Ring 1 */}
              <div className="absolute left-1/2 top-1/2 w-[108%] h-[108%] rounded-full border-2 border-dashed border-white/15 animate-orbit pointer-events-none">
                <span className="w-3 h-3 rounded-full bg-[#16A6A1] absolute -top-1.5 left-1/2 -translate-x-1/2" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E85D75] absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
              </div>
              {/* Orbital Ring 2 */}
              <div className="absolute left-1/2 top-1/2 w-[88%] h-[88%] rounded-full border border-white/15 animate-orbit-slow pointer-events-none">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16A6A1] absolute top-1/2 -right-1 -translate-y-1/2" />
              </div>

              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/25 shadow-2xl">
                <img
                  src={DOCTOR_PROFILE.cathLabPhotoPath}
                  alt="Dr. Mahendra Maske in the Cath Lab performing interventional cardiology"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Experience Pill */}
              <div className="absolute -bottom-3 -left-2 sm:left-0 bg-white/95 backdrop-blur-md text-[#123B5D] px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-float">
                <span className="font-display text-3xl font-extrabold text-[#16A6A1] tabular-nums">
                  15+
                </span>
                <span className="text-xs font-bold leading-tight">
                  Years Clinical
                  <br />
                  Experience
                </span>
              </div>
            </div>
          </div>

          {/* Right 4-Pillar Reasons */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
                Why Choose Us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                Why Dr. Mahendra Maske Is Trusted as the Best Cardiologist in Nagpur
              </h2>
              <p className="text-sm text-white/75 mt-2 leading-relaxed max-w-2xl">
                Combining academic cardiology training from GMC & Super Speciality Hospital,
                Nagpur with complete outpatient diagnostic facilities at Infinity Clinics.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Stethoscope,
                  img: assetUrl('images/dr-mahendra-maske.jpg'),
                  title: 'More Experience',
                  desc: '10,000+ angioplasties, 300+ valvuloplasties & GMC-SSH Nagpur faculty.',
                },
                {
                  icon: Activity,
                  img: assetUrl('images/echo-diagnostics.jpg'),
                  title: 'Diagnostics Under One Roof',
                  desc: 'ECG, 2D/3D/TEE/Fetal Echo, TMT, X-ray & pharmacy on-site.',
                },
                {
                  icon: ShieldCheck,
                  img: assetUrl('images/coronary-stent-model.jpg'),
                  title: 'Evidence-Based Decisions',
                  desc: 'CSI member, 7 publications & transparent guidance.',
                },
                {
                  icon: HeartPulse,
                  img: assetUrl('images/cardiology-consult-patient.jpg'),
                  title: 'Adult & Paediatric Care',
                  desc: 'Congenital closures, Fetal Echo & emergency heart care.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white/10 border border-white/15 hover:bg-white/15 transition-colors overflow-hidden flex items-stretch"
                  >
                    <div className="w-24 shrink-0 hidden sm:block">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-4 flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4 text-[#7EE2DC] shrink-0" />
                        <h3 className="font-display font-bold text-sm text-white">{item.title}</h3>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/about-doctor"
                className="px-6 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-semibold transition-colors"
              >
                Full Doctor Profile
              </Link>
              <Link
                to="/certificates-awards"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                7 Publications & Conferences
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5B. COMPACT ACHIEVEMENTS, PRESS & CERTIFICATES STRIP */}
      <section className="py-10 bg-[#F4F9FC] border-y border-[#DCE6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#E85D75]/12 text-[#E85D75] flex items-center justify-center shrink-0">
                <Trophy className="w-4.5 h-4.5" />
              </span>
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#123B5D] leading-tight">
                  Achievements, Press &amp; Certificates
                </h2>
                <p className="text-xs text-[#4E6274]">
                  Click any milestone to view full clipping or certificate
                </p>
              </div>
            </div>

            <Link
              to="/certificates-awards"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#DCE6EE] hover:border-[#16A6A1] text-xs font-bold text-[#118783] hover:text-[#123B5D] whitespace-nowrap transition-colors"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {(() => {
            const highlights = [
              ...DOCTOR_PROFILE.achievements.map((a) => ({
                title: a.title,
                subtitle: `${a.subtitle} • ${a.year}`,
                badge: a.year,
                description: a.description,
                image: a.image || '',
              })),
              ...DOCTOR_PROFILE.certificates.map((c) => ({
                title: c.title,
                subtitle: `${c.issuer} • ${c.date}`,
                badge: 'Certificate',
                description: c.detail,
                image: c.image,
              })),
            ];
            return (
              <div className="flex overflow-x-auto overflow-y-hidden touch-pan-x snap-x snap-mandatory gap-3.5 pb-2 no-scrollbar lg:grid lg:grid-cols-4 lg:pb-0 lg:overflow-visible">
                {highlights.slice(0, 4).map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() =>
                      item.image &&
                      setActiveAchievement({
                        title: item.title,
                        subtitle: item.subtitle,
                        image: item.image,
                        description: item.description,
                      })
                    }
                    className="w-[72vw] max-w-[260px] shrink-0 snap-start lg:w-auto lg:max-w-none group text-left bg-white rounded-2xl border border-[#DCE6EE] hover:border-[#16A6A1] overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col"
                  >
                    {item.image && (
                      <div className="relative aspect-[16/9] bg-[#F4F9FC] overflow-hidden border-b border-[#DCE6EE]">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#123B5D]/88 text-white text-[11px] font-bold">
                          {item.badge}
                        </span>
                      </div>
                    )}
                    <div className="p-3">
                      <h3 className="font-display font-bold text-xs sm:text-[13px] text-[#123B5D] line-clamp-2 leading-snug group-hover:text-[#16A6A1] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-[#4E6274] mt-0.5 line-clamp-1">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* 6. HOW IT WORKS — 4-STEP RIPPLE TIMELINE + CLINIC SHOWCASE */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
                Patient Care Journey
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#123B5D] mt-2">
                How Care Works at Infinity Clinics
              </h2>
              <p className="text-sm text-[#4E6274] mt-2 leading-relaxed">
                Streamlined outpatient cardiac assessment and interventional care coordination in
                Omkar Nagar, Manewada Ring Road, Nagpur.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: '01',
                  title: 'Book an Appointment',
                  sub: 'Schedule via phone, WhatsApp, or Eka Care',
                },
                {
                  step: '02',
                  title: 'Conduct Cardiac Checkup',
                  sub: 'In-house ECG, 2D/3D Echo, TMT & blood tests',
                },
                {
                  step: '03',
                  title: 'Diagnosis & Treatment Plan',
                  sub: 'Unhurried report explanation with Dr. Maske',
                },
                {
                  step: '04',
                  title: 'Procedure, Pharmacy & Follow-Up',
                  sub: 'Cath-lab coordination & long-term recovery care',
                },
              ].map((s) => (
                <div key={s.step} className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-[#F4F9FC] text-[#16A6A1] group-hover:bg-[#16A6A1] group-hover:text-white flex items-center justify-center font-display font-bold text-base shrink-0 transition-all duration-300 shadow-xs">
                    {s.step}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-[#123B5D]">{s.title}</h3>
                    <p className="text-xs text-[#4E6274]">{s.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/infinity-clinics"
                className="px-5 py-2.5 rounded-full bg-[#123B5D] hover:bg-[#0E314E] text-white text-xs font-semibold"
              >
                Explore Infinity Clinics
              </Link>
              <Link
                to="/cardiac-care-center"
                className="px-5 py-2.5 rounded-full border border-[#DCE6EE] hover:bg-[#F4F9FC] text-[#123B5D] text-xs font-semibold"
              >
                Cath Lab Coordination
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 w-full flex overflow-x-auto overflow-y-hidden touch-pan-x snap-x snap-mandatory gap-3.5 pb-2 no-scrollbar sm:grid sm:grid-cols-2 sm:gap-4 sm:pb-0 sm:overflow-visible">
            {[
              {
                img: assetUrl('images/clinic-consultation.jpg'),
                title: 'Consultation OPD',
                sub: 'Manewada Ring Road, Nagpur',
              },
              {
                img: assetUrl('images/echo-diagnostics.jpg'),
                title: 'Echocardiography Suite',
                sub: 'Adult, Paediatric, 3D & Fetal Echo',
              },
              {
                img: assetUrl('images/tmt-stress-lab.jpg'),
                title: 'TMT Stress & ECG Lab',
                sub: 'Exercise ischemia & rhythm testing',
              },
              {
                img: assetUrl('images/cath-lab.jpg'),
                title: 'Cath Lab Interventions',
                sub: 'Angiography, Stenting & Pacemakers',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="w-[72vw] max-w-[260px] shrink-0 snap-start sm:w-auto sm:max-w-none group card-modern rounded-3xl overflow-hidden bg-white"
              >
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="font-display font-bold text-sm text-[#123B5D]">{card.title}</div>
                  <div className="text-xs text-[#4E6274] mt-0.5">{card.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROCEDURES & TREATMENTS AT A GLANCE */}
      <section className="py-16 lg:py-22 bg-[#F4F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-[#118783] text-xs font-bold uppercase tracking-wider">
                Clinical Directory
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#123B5D] mt-2.5">
                Procedures & Treatments at a Glance
              </h2>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#118783] hover:text-[#123B5D]"
            >
              View All {TREATMENTS_LIST.length} Guides <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mb-6">
            <button
              type="button"
              onClick={() => setShowDiagrams((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#DCE6EE] hover:border-[#16A6A1] text-xs font-bold text-[#123B5D] cursor-pointer shadow-xs transition-colors"
            >
              <Activity className="w-4 h-4 text-[#16A6A1]" />
              {showDiagrams ? 'Hide Visual Procedure Diagrams' : 'View Visual Procedure Diagrams'}
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#16A6A1] transition-transform ${showDiagrams ? 'rotate-180' : ''
                  }`}
              />
            </button>
          </div>

          {showDiagrams && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <CardiacProcedureDiagram variant="coronary" />
              <CardiacProcedureDiagram variant="valve" />
            </div>
          )}

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white border border-[#DCE6EE]">
              {TREATMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${selectedCategory === cat
                    ? 'bg-[#123B5D] text-white shadow-xs'
                    : 'text-[#4E6274] hover:text-[#123B5D]'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#4E6274] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={treatmentSearch}
                onChange={(e) => setTreatmentSearch(e.target.value)}
                placeholder="Search Echo, Angioplasty, BP..."
                aria-label="Search cardiac treatments and conditions"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#DCE6EE] text-xs font-medium text-[#123B5D] placeholder:text-[#4E6274]/70 focus:outline-none focus:border-[#16A6A1]"
              />
            </div>
          </div>

          {filteredTreatments.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#DCE6EE] p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-[#123B5D]">
                No procedures matched &ldquo;{treatmentSearch}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTreatmentSearch('');
                  setSelectedCategory('All');
                }}
                className="text-xs font-semibold text-[#16A6A1] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex overflow-x-auto overflow-y-hidden touch-pan-x snap-x snap-mandatory gap-3.5 pb-2 no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:pb-0 sm:overflow-visible">
                {filteredTreatments.slice(0, 6).map((item) => (
                  <Link
                    key={item.slug}
                    to={`/treatments/${item.slug}`}
                    className="w-[78vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none group card-modern rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-0.5"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-semibold text-[#118783] bg-[#F4F9FC] px-2.5 py-0.5 rounded-full">
                        {item.category}
                      </span>
                      <h3 className="font-display text-base font-bold text-[#123B5D] mt-2 group-hover:text-[#16A6A1] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#4E6274] mt-1 leading-relaxed line-clamp-2">
                        {item.shortDesc}
                      </p>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#118783] group-hover:text-[#123B5D]">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="flex justify-center">
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#DCE6EE] hover:border-[#16A6A1] text-xs font-bold text-[#123B5D] shadow-xs transition-colors"
                >
                  View All {TREATMENTS_LIST.length} Treatments <ArrowRight className="w-3.5 h-3.5 text-[#16A6A1]" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. REAL PATIENTS, REAL STORIES (TESTIMONIALS ON DEEP NAVY) */}
      <section className="py-16 lg:py-22 bg-[#123B5D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
                Patient Testimonials
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                Real Patients, Real Stories
              </h2>
            </div>
            <Link
              to="/patient-reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16A6A1] hover:text-white"
            >
              Read All Google Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Spotlight Carousel */}
          <div className="mb-8 rounded-3xl bg-[#16466E] border border-white/20 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1 text-amber-400 font-bold">
                  {Array.from({ length: spotlightReview.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </span>
                <span className="text-[#7EE2DC] font-semibold">
                  Featured Review ({safeReviewIdx + 1} / {reviewsList.length})
                </span>
              </div>
              <p className="text-base sm:text-lg text-white leading-relaxed font-medium">
                “{spotlightReview.comment}”
              </p>
              <div className="text-xs text-[#CBEAE8] font-semibold">
                — {spotlightReview.author} • {spotlightReview.date} • Verified {spotlightReview.source} Review
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
              <button
                type="button"
                onClick={() =>
                  setActiveReviewIdx(
                    (prev) => (prev - 1 + reviewsList.length) % reviewsList.length
                  )
                }
                aria-label="Previous review"
                className="p-2.5 rounded-full bg-white/15 hover:bg-[#16A6A1] text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsAutoPlay((p) => !p)}
                aria-label={isAutoPlay ? 'Pause testimonial rotation' : 'Play testimonial rotation'}
                className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                {isAutoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setActiveReviewIdx((prev) => (prev + 1) % reviewsList.length)}
                aria-label="Next review"
                className="p-2.5 rounded-full bg-white/15 hover:bg-[#16A6A1] text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-2">
            {reviewsList.map((rev, idx) => (
              <button
                key={rev.id}
                type="button"
                onClick={() => setActiveReviewIdx(idx)}
                aria-label={`View review ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${idx === safeReviewIdx ? 'w-7 bg-[#16A6A1]' : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. BLOG, CASE OF THE MONTH & NEWS */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F4F9FC] text-[#118783] text-xs font-bold uppercase tracking-wider">
                Stay Informed
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#123B5D] mt-2.5">
                Heart Health Blog, News & Case Studies
              </h2>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#118783] hover:text-[#123B5D]"
            >
              All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex overflow-x-auto overflow-y-hidden touch-pan-x snap-x snap-mandatory gap-4 pb-2 no-scrollbar md:grid md:grid-cols-3 md:gap-6 md:pb-0 md:overflow-visible">
            {siteData.articles.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/articles?post=${post.slug}`}
                className="w-[82vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none group card-modern rounded-3xl overflow-hidden flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  {post.image && (
                    <div className="overflow-hidden aspect-[16/9] bg-[#F4F9FC]">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#118783] mb-2">
                      <span>{post.category}</span>
                      <span className="text-[#4E6274] font-normal">{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#123B5D] group-hover:text-[#16A6A1] leading-snug transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#4E6274] mt-2 leading-relaxed">{post.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B5D]">
                  <BookOpen className="w-3.5 h-3.5 text-[#16A6A1]" /> Read Article
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INFORMATIVE VIDEOS & PHOTO GALLERY */}
      <section className="py-16 lg:py-22 bg-[#F4F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="min-w-0">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#118783]">
                  Patient Education
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B5D]">
                  Informative Videos
                </h2>
              </div>
              <Link to="/video-gallery" className="text-xs font-semibold text-[#118783] hover:underline">
                View All →
              </Link>
            </div>
            <div className="space-y-3">
              {siteData.videos.slice(0, 3).map((vid) => (
                <Link
                  key={vid.id}
                  to="/video-gallery"
                  className="card-modern rounded-2xl flex items-start gap-4 p-4 hover:-translate-y-0.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F4F9FC] text-[#16A6A1] flex items-center justify-center shrink-0">
                    <PlayCircle className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#118783]">
                      {vid.topic} • {vid.duration}
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#123B5D] mt-0.5">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-[#4E6274] mt-1 line-clamp-2">{vid.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#118783]">
                  Inside Infinity Clinics
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B5D]">
                  Photo Gallery
                </h2>
              </div>
              <Link to="/photo-gallery" className="text-xs font-semibold text-[#118783] hover:underline">
                View All →
              </Link>
            </div>
            <div className="flex overflow-x-auto overflow-y-hidden touch-pan-x snap-x snap-mandatory gap-3.5 pb-2 no-scrollbar sm:grid sm:grid-cols-2 sm:gap-4 sm:pb-0 sm:overflow-visible">
              {siteData.photos.slice(0, 4).map((photo) => (
                <Link
                  key={photo.id}
                  to="/photo-gallery"
                  className="w-[70vw] max-w-[260px] shrink-0 snap-start sm:w-auto sm:max-w-none group card-modern rounded-2xl overflow-hidden"
                >
                  {photo.image && (
                    <div className="overflow-hidden aspect-[4/2.9] bg-white">
                      <img
                        src={photo.image}
                        alt={photo.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-3.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#16A6A1]">
                      {photo.tag}
                    </div>
                    <div className="text-xs font-bold text-[#123B5D] mt-0.5 line-clamp-1">
                      {photo.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F4F9FC] text-[#118783] text-xs font-bold uppercase tracking-wider">
              Patient Answers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#123B5D] mt-2.5">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {siteData.faqs.slice(0, 4).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#DCE6EE] bg-[#F4F9FC]/45 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#123B5D]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#16A6A1] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#4E6274] space-y-2.5 border-t border-[#DCE6EE] bg-white">
                      {faq.answer.map((p, i) => (
                        <p key={i} className="leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {faq.bullets && (
                        <ul className="space-y-1.5 pl-5 list-disc">
                          {faq.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-7 flex justify-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#DCE6EE] hover:border-[#16A6A1] text-xs font-bold text-[#123B5D] transition-colors"
            >
              View All FAQs <ArrowRight className="w-3.5 h-3.5 text-[#16A6A1]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. CLINIC LOCATION MAP & QUICK NAVIGATION HUB */}
      <section className="py-16 bg-[#123B5D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Embedded Google Map + Direct Navigation Actions */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-[#16466E] border border-white/15 flex flex-col shadow-xl">
            <div className="relative flex-1 min-h-[260px]">
              <iframe
                title="Infinity Clinics Manewada Ring Road Nagpur Map"
                src="https://maps.google.com/maps?q=21.1050899,79.0963607&z=16&output=embed"
                className="w-full h-full min-h-[260px] border-0"
                loading="lazy"
              />
            </div>
            <div className="p-4 bg-[#0D2C47] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-white/90 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#16A6A1] shrink-0" />
                <span>55, Omkar Nagar, Manewada Ring Road, Nagpur</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${DOCTOR_PROFILE.clinic.coordinates.lat},${DOCTOR_PROFILE.clinic.coordinates.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-xs font-semibold transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" /> Get Directions
                </a>
                <a
                  href={DOCTOR_PROFILE.clinic.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  Maps <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Visit CTA + Quick Navigation Links */}
          <div className="lg:col-span-6 rounded-3xl bg-white/5 border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7EE2DC]">
                <MapPin className="w-3.5 h-3.5" /> Visit Infinity Clinics, Nagpur
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Ready to Schedule Your Heart Evaluation?
              </h2>
              <p className="text-sm text-white/85 leading-relaxed">
                {siteData.clinicAddress}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#CBEAE8] font-semibold tabular-nums">
                <a href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-[#16A6A1]" /> {siteData.primaryPhone}
                </a>
                <a href={`tel:${siteData.secondaryPhone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-[#16A6A1]" /> {siteData.secondaryPhone}
                </a>
                <a
                  href={`https://wa.me/${siteData.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" /> WhatsApp Desk
                </a>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenAppointment()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-semibold cursor-pointer shadow-lg shadow-[#16A6A1]/25"
                >
                  <Calendar className="w-4 h-4" /> Book Appointment
                </button>
                <Link
                  to="/contact"
                  className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-semibold"
                >
                  Contact &amp; Timings
                </Link>
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#7EE2DC]">
                Quick Navigation
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Dr. Mahendra Maske', to: '/about-doctor' },
                  { label: 'Services', to: '/services' },
                  { label: 'Treatments', to: '/treatments' },
                  { label: 'Expertise', to: '/expertise' },
                  { label: 'Testimonials', to: '/patient-reviews' },
                  { label: 'Articles', to: '/articles' },
                  { label: 'Photo Gallery', to: '/photo-gallery' },
                  { label: 'Video Gallery', to: '/video-gallery' },
                  { label: 'FAQ', to: '/faq' },
                  { label: 'Privacy Policy', to: '/privacy-policy' },
                  { label: 'Terms', to: '/terms-and-conditions' },
                ].map((nav) => (
                  <Link
                    key={nav.to}
                    to={nav.to}
                    className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#16A6A1] text-white text-xs font-medium transition-colors"
                  >
                    {nav.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {activeAchievement && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveAchievement(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden border border-[#DCE6EE] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-4 border-b border-[#DCE6EE]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#123B5D]">
                  {activeAchievement.title}
                </h3>
                <p className="text-xs text-[#4E6274]">{activeAchievement.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveAchievement(null)}
                aria-label="Close achievement preview"
                className="p-2 rounded-full hover:bg-[#F4F9FC] text-[#123B5D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F4F9FC] p-3 flex items-center justify-center">
              <img
                src={activeAchievement.image}
                alt={activeAchievement.title}
                className="max-h-[65vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE6EE]">
              <p className="text-xs text-[#4E6274] flex-1 min-w-[200px]">
                {activeAchievement.description}
              </p>
              <Link
                to="/certificates-awards"
                onClick={() => setActiveAchievement(null)}
                className="px-4 py-2 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-xs font-semibold shrink-0"
              >
                All Certificates &amp; Press
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
