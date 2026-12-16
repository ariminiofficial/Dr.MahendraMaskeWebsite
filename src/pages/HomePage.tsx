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
  MessageCircle,
} from 'lucide-react';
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
  const [openFaqId, setOpenFaqId] = useState<string>(siteData.faqs[0]?.id || '');
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const clinicStatus = useClinicStatus();

  const reviewsList = siteData.reviews.length > 0 ? siteData.reviews : PATIENT_REVIEWS;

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
    <div className="bg-white text-[#031B4E]">
      {siteData.announcementEnabled && siteData.announcementText && (
        <div className="bg-[#00B0D0] text-white text-xs font-semibold py-2 px-4 text-center">
          {siteData.announcementText}
        </div>
      )}
      {/* 1. CLINICMASTER SIGNATURE HERO WITH FLOATING CARDS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#ECF5FB]/85 via-white to-[#ECF5FB]/50 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Composite Visual (Doctor + Floating Heart Card + Floating Open Hours Widget) */}
            <div className="lg:col-span-6 relative sm:px-8 lg:px-4">
              <div className="relative max-w-md mx-auto lg:mx-0 lg:ml-10">
                <div className="rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-[#ECF5FB] aspect-[4/4.35]">
                  <img
                    src={siteData.doctorPhoto}
                    alt={`${siteData.doctorName} — Best Cardiologist in Nagpur`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Floating Left Mini 3D Heart Badge with Vertical Strip */}
                <a
                  href="#heart-3d"
                  className="hidden sm:flex absolute -left-10 top-8 bg-white p-2.5 rounded-2xl shadow-xl border border-[#E1EBF1] items-stretch gap-2 animate-float group"
                >
                  <div
                    className="bg-[#031B4E] text-white text-[10px] font-bold uppercase tracking-widest px-2 py-3 rounded-xl flex items-center justify-center"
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
                    <div className="absolute inset-x-1.5 bottom-1.5 bg-[#031B4E]/80 backdrop-blur-xs text-white text-[9px] font-semibold px-2 py-1 rounded-full text-center">
                      Interactive 360°
                    </div>
                  </div>
                </a>

                {/* Floating Open Hours Cyan Card (ClinicMaster Style) */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-right-8 sm:-bottom-6 w-full sm:w-64 rounded-3xl bg-[#00B0D0] text-white p-5 shadow-xl shadow-[#00B0D0]/25 relative">
                  <div className="hidden sm:flex w-13 h-13 rounded-full bg-[#031B4E] border-[3px] border-white items-center justify-center absolute -right-4 -top-4 shadow-md">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-display text-base font-bold mb-1">Infinity Clinics OPD</h2>
                  <div className="text-[11px] font-medium text-white/90 mb-2.5 flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        clinicStatus.isWithinHours ? 'bg-emerald-300 animate-pulse' : 'bg-white'
                      }`}
                    />
                    <span>{clinicStatus.sublabel}</span>
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    <li className="flex justify-between border-b border-white/20 pb-1">
                      <span>Mon – Fri</span>
                      <strong className="font-semibold">OPD & Echo</strong>
                    </li>
                    <li className="flex justify-between border-b border-white/20 pb-1">
                      <span>Saturday</span>
                      <strong className="font-semibold">OPD & TMT</strong>
                    </li>
                    <li className="flex justify-between pt-0.5">
                      <span>Emergency</span>
                      <strong className="font-semibold">24×7 Guidance</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Narrative & Signature CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E1EBF1] shadow-xs text-xs font-semibold text-[#031B4E]">
                <HeartPulse className="w-4 h-4 text-[#E11D48]" />
                <span>{siteData.heroBadge}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#031B4E] leading-[1.15]">
                {siteData.heroTitlePrefix}
                <span className="text-[#00B0D0]">{siteData.heroTitleHighlight}</span>
                {siteData.heroTitleSuffix}
              </h1>

              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-[#031B4E]">
                  {siteData.doctorName}
                </div>
                <div className="text-sm sm:text-base font-semibold text-[#0097B3] mt-0.5">
                  {siteData.credentials} • Physician, Intensivist &amp; Director, Infinity Clinics, Nagpur
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#566593] leading-relaxed">
                {siteData.intro}
              </p>

              <div className="p-3.5 rounded-2xl bg-white border border-[#E1EBF1] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#031B4E]/85 font-medium leading-relaxed">
                  {HERO_GREETINGS[heroLang]}
                </p>
                <div className="inline-flex p-1 rounded-xl bg-[#ECF5FB] shrink-0 self-start sm:self-center">
                  {(['EN', 'HI', 'MR'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setHeroLang(code)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        heroLang === code
                          ? 'bg-[#031B4E] text-white'
                          : 'text-[#566593] hover:text-[#031B4E]'
                      }`}
                    >
                      {code === 'EN' ? 'EN' : code === 'HI' ? 'हिन्दी' : 'मराठी'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAppointment()}
                  className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-sm font-semibold shadow-lg shadow-[#00B0D0]/30 transition-all cursor-pointer group"
                >
                  <span>Book Appointment</span>
                  <span className="w-9 h-9 rounded-full bg-white text-[#031B4E] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <a
                  href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#031B4E] hover:bg-[#052870] text-white text-sm font-semibold shadow-md transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#00B0D0]" />
                  {siteData.primaryPhone}
                </a>
              </div>

              <div className="pt-4 border-t border-[#E1EBF1] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2 text-xs text-[#566593]">
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E1EBF1] font-medium text-[#031B4E]">
                    MMC {DOCTOR_PROFILE.mmcRegNo}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E1EBF1] font-medium text-[#031B4E]">
                    CSI Member
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E1EBF1] font-medium text-[#031B4E]">
                    EN / HI / MR / OR
                  </span>
                </div>
                <div className="w-36">
                  <EcgWaveform className="w-full h-6" strokeColor="#00B0D0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DARK NAVY STATS BAND WITH AVATAR CLUSTER */}
      <section className="bg-[#031B4E] text-white py-12 lg:py-16">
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
                  <div className="text-xs font-semibold text-[#00B0D0] mt-1">{stat.label}</div>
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
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#ECF5FB] text-[#0097B3] text-xs font-bold uppercase tracking-wider">
                Interactive 3D Cardiac Anatomy
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#031B4E] mt-2.5">
                Explore Heart Chambers, Arteries & Valves in 3D
              </h2>
            </div>
            <p className="text-sm text-[#566593] max-w-md">
              Rotate the 3D beating heart and select any numbered marker to see Dr. Mahendra
              Maske’s diagnostic and interventional protocols.
            </p>
          </div>
          <Heart3DViewer />
        </div>
      </section>

      {/* 4. SERVICES SHOWCASE ON SOFT ICE-BLUE (#ECF5FB) */}
      <section className="py-16 lg:py-22 bg-[#ECF5FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-[#0097B3] text-xs font-bold uppercase tracking-wider">
                Our Cardiology Services
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#031B4E] mt-2.5">
                Start Feeling Your Best — Services at Infinity Clinics
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#031B4E] hover:text-[#00B0D0]"
            >
              All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Spotlight Carousel */}
          <div className="mb-8 rounded-3xl bg-white/10 border border-white/15 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1 text-amber-400 font-bold">
                  {Array.from({ length: spotlightReview.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </span>
                <span className="text-[#7CE8FC] font-semibold">
                  Featured Review ({activeReviewIdx + 1} / {PATIENT_REVIEWS.length})
                </span>
              </div>
              <p className="text-base sm:text-lg text-white leading-relaxed font-medium">
                “{spotlightReview.comment}”
              </p>
              <div className="text-xs text-white/75 font-semibold">
                — {spotlightReview.author} • {spotlightReview.date} • Verified {spotlightReview.source} Review
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
              <button
                type="button"
                onClick={() =>
                  setActiveReviewIdx(
                    (prev) => (prev - 1 + PATIENT_REVIEWS.length) % PATIENT_REVIEWS.length
                  )
                }
                aria-label="Previous review"
                className="p-2.5 rounded-full bg-white/10 hover:bg-[#00B0D0] text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsAutoPlay((p) => !p)}
                aria-label={isAutoPlay ? 'Pause testimonial rotation' : 'Play testimonial rotation'}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {isAutoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setActiveReviewIdx((prev) => (prev + 1) % PATIENT_REVIEWS.length)}
                aria-label="Next review"
                className="p-2.5 rounded-full bg-white/10 hover:bg-[#00B0D0] text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_PILLARS.map((pillar, i) => (
              <div
                key={pillar.id}
                className="group bg-white hover:bg-[#031B4E] rounded-3xl p-7 border border-[#E1EBF1] hover:border-[#031B4E] shadow-sm transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-11 h-11 rounded-2xl bg-[#ECF5FB] group-hover:bg-[#00B0D0] text-[#031B4E] group-hover:text-white flex items-center justify-center font-display font-bold text-sm transition-colors">
                      0{i + 1}
                    </span>
                    <span className="text-[11px] font-semibold text-[#0097B3] group-hover:text-[#7CE8FC]">
                      {pillar.subtitle}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#031B4E] group-hover:text-white transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#566593] group-hover:text-white/75 mt-2 leading-relaxed transition-colors">
                    {pillar.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#E1EBF1] group-hover:border-white/15 pt-4">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#031B4E]/85 group-hover:text-white/90"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00B0D0] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAppointment(pillar.title)}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#00B0D0] group-hover:text-white cursor-pointer"
                >
                  Book Consultation <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE HEART CHECK-UP & VISIT PLANNER (ZERO API / ZERO DB) */}
      <HeartCheckupPlanner onOpenAppointment={onOpenAppointment} />

      {/* 5. WHY CHOOSE DR. MAHENDRA MASKE — ORBITAL RINGS SECTION */}
      <section className="py-16 lg:py-24 bg-[#031B4E] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Portrait with Concentric Spinning Orbital Rings */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-6">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88">
              {/* Orbital Ring 1 */}
              <div className="absolute left-1/2 top-1/2 w-[108%] h-[108%] rounded-full border-2 border-dashed border-white/15 animate-orbit pointer-events-none">
                <span className="w-3 h-3 rounded-full bg-[#00B0D0] absolute -top-1.5 left-1/2 -translate-x-1/2" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48] absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
              </div>
              {/* Orbital Ring 2 */}
              <div className="absolute left-1/2 top-1/2 w-[88%] h-[88%] rounded-full border border-white/15 animate-orbit-slow pointer-events-none">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00B0D0] absolute top-1/2 -right-1 -translate-y-1/2" />
              </div>

              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <img
                  src={assetUrl('images/cardiology-consult-patient.jpg')}
                  alt="Dr. Mahendra Maske explaining cardiac diagnostic reports"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Experience Pill */}
              <div className="absolute -bottom-3 -left-2 sm:left-0 bg-white/95 backdrop-blur-md text-[#031B4E] px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-float">
                <span className="font-display text-3xl font-extrabold text-[#00B0D0] tabular-nums">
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
              <span className="text-xs font-bold uppercase tracking-widest text-[#00B0D0]">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: Stethoscope,
                  title: 'More Experience',
                  desc: 'MD Medicine + DM Cardiology + ex-Assistant Professor at GMC-SSH Nagpur with 500+ angioplasties & 100+ valvuloplasties.',
                },
                {
                  icon: Activity,
                  title: 'Diagnostics Under One Roof',
                  desc: '12-Lead ECG, Adult/Paediatric/3D/TEE/Fetal Echo, TMT, X-ray, blood sugar & pharmacy at Infinity Clinics.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Evidence-Based Decisions',
                  desc: 'CSI member with 7 peer-reviewed publications and honest guidance on medicines vs. stenting.',
                },
                {
                  icon: HeartPulse,
                  title: 'Adult & Paediatric Care',
                  desc: 'From congenital device closures (ASD/VSD/PDA) and Fetal Echo to emergency heart attack interventions.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-white/10 border border-white/10 hover:bg-white/15 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#00B0D0] text-white flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-base text-white">{item.title}</h3>
                    <p className="text-xs text-white/75 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/about-doctor"
                className="px-6 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-sm font-semibold transition-colors"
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

      {/* 6. HOW IT WORKS — 4-STEP RIPPLE TIMELINE + CLINIC SHOWCASE */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#00B0D0]">
                Patient Care Journey
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#031B4E] mt-2">
                How Care Works at Infinity Clinics
              </h2>
              <p className="text-sm text-[#566593] mt-2 leading-relaxed">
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
                  <div className="w-14 h-14 rounded-full bg-[#ECF5FB] text-[#00B0D0] group-hover:bg-[#00B0D0] group-hover:text-white flex items-center justify-center font-display font-bold text-base shrink-0 transition-all duration-300 shadow-xs">
                    {s.step}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-[#031B4E]">{s.title}</h3>
                    <p className="text-xs text-[#566593]">{s.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/infinity-clinics"
                className="px-5 py-2.5 rounded-full bg-[#031B4E] hover:bg-[#052870] text-white text-xs font-semibold"
              >
                Explore Infinity Clinics
              </Link>
              <Link
                to="/cardiac-care-center"
                className="px-5 py-2.5 rounded-full border border-[#E1EBF1] hover:bg-[#ECF5FB] text-[#031B4E] text-xs font-semibold"
              >
                Cath Lab Coordination
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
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
                className="group card-modern rounded-3xl overflow-hidden bg-white"
              >
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="font-display font-bold text-sm text-[#031B4E]">{card.title}</div>
                  <div className="text-xs text-[#566593] mt-0.5">{card.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROCEDURES & TREATMENTS AT A GLANCE */}
      <section className="py-16 lg:py-22 bg-[#ECF5FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-[#0097B3] text-xs font-bold uppercase tracking-wider">
                Clinical Directory
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#031B4E] mt-2.5">
                Procedures & Treatments at a Glance
              </h2>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0097B3] hover:text-[#031B4E]"
            >
              View All {TREATMENTS_LIST.length} Guides <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <CardiacProcedureDiagram variant="coronary" />
            <CardiacProcedureDiagram variant="valve" />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white border border-[#E1EBF1]">
              {TREATMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#031B4E] text-white shadow-xs'
                      : 'text-[#566593] hover:text-[#031B4E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#566593] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={treatmentSearch}
                onChange={(e) => setTreatmentSearch(e.target.value)}
                placeholder="Search Echo, Angioplasty, BP..."
                aria-label="Search cardiac treatments and conditions"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#E1EBF1] text-xs font-medium text-[#031B4E] placeholder:text-[#566593]/70 focus:outline-none focus:border-[#00B0D0]"
              />
            </div>
          </div>

          {filteredTreatments.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E1EBF1] p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-[#031B4E]">
                No procedures matched &ldquo;{treatmentSearch}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTreatmentSearch('');
                  setSelectedCategory('All');
                }}
                className="text-xs font-semibold text-[#00B0D0] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTreatments.slice(0, 15).map((item) => (
                <Link
                  key={item.slug}
                  to={`/treatments/${item.slug}`}
                  className="group card-modern rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-0.5"
                >
                  <div>
                    <span className="inline-block text-[11px] font-semibold text-[#0097B3] bg-[#ECF5FB] px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#031B4E] mt-2.5 group-hover:text-[#00B0D0] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#566593] mt-1.5 leading-relaxed line-clamp-2">
                      {item.shortDesc}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#031B4E] group-hover:text-[#00B0D0]">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. REAL PATIENTS, REAL STORIES (TESTIMONIALS ON DEEP NAVY) */}
      <section className="py-16 lg:py-22 bg-[#031B4E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#00B0D0]">
                Patient Testimonials
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                Real Patients, Real Stories
              </h2>
            </div>
            <Link
              to="/patient-reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00B0D0] hover:text-white"
            >
              Read All Google Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Spotlight Carousel */}
          <div className="mb-8 rounded-3xl bg-[#072668] border border-white/20 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1 text-amber-400 font-bold">
                  {Array.from({ length: spotlightReview.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </span>
                <span className="text-[#7CE8FC] font-semibold">
                  Featured Review ({safeReviewIdx + 1} / {reviewsList.length})
                </span>
              </div>
              <p className="text-base sm:text-lg text-white leading-relaxed font-medium">
                “{spotlightReview.comment}”
              </p>
              <div className="text-xs text-[#BAE6FD] font-semibold">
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
                className="p-2.5 rounded-full bg-white/15 hover:bg-[#00B0D0] text-white transition-colors cursor-pointer"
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
                className="p-2.5 rounded-full bg-white/15 hover:bg-[#00B0D0] text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviewsList.slice(0, 6).map((rev) => (
              <div
                key={rev.id}
                className="bg-white text-[#031B4E] rounded-3xl p-6 flex flex-col justify-between shadow-lg border border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="inline-flex items-center gap-1 text-amber-500 font-bold">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </span>
                    <span className="text-[#0097B3] font-semibold">Posted on Google</span>
                  </div>
                  <p className="text-sm text-[#1E293B] leading-relaxed font-normal">
                    “{rev.comment}”
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E1EBF1] flex items-center justify-between text-xs">
                  <span className="font-bold text-[#031B4E]">{rev.author}</span>
                  <span className="text-[#475569] font-medium">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. BLOG, CASE OF THE MONTH & NEWS */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#ECF5FB] text-[#0097B3] text-xs font-bold uppercase tracking-wider">
                Stay Informed
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#031B4E] mt-2.5">
                Heart Health Blog, News & Case Studies
              </h2>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0097B3] hover:text-[#031B4E]"
            >
              All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteData.articles.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/articles?post=${post.slug}`}
                className="group card-modern rounded-3xl overflow-hidden flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  {post.image && (
                    <div className="overflow-hidden aspect-[16/9] bg-[#ECF5FB]">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#0097B3] mb-2">
                      <span>{post.category}</span>
                      <span className="text-[#566593] font-normal">{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#031B4E] group-hover:text-[#00B0D0] leading-snug transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#566593] mt-2 leading-relaxed">{post.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#031B4E]">
                  <BookOpen className="w-3.5 h-3.5 text-[#00B0D0]" /> Read Article
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INFORMATIVE VIDEOS & PHOTO GALLERY */}
      <section className="py-16 lg:py-22 bg-[#ECF5FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0097B3]">
                  Patient Education
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#031B4E]">
                  Informative Videos
                </h2>
              </div>
              <Link to="/video-gallery" className="text-xs font-semibold text-[#0097B3] hover:underline">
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
                  <div className="w-11 h-11 rounded-xl bg-[#ECF5FB] text-[#00B0D0] flex items-center justify-center shrink-0">
                    <PlayCircle className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#0097B3]">
                      {vid.topic} • {vid.duration}
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#031B4E] mt-0.5">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-[#566593] mt-1 line-clamp-2">{vid.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0097B3]">
                  Inside Infinity Clinics
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#031B4E]">
                  Photo Gallery
                </h2>
              </div>
              <Link to="/photo-gallery" className="text-xs font-semibold text-[#0097B3] hover:underline">
                View More →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {siteData.photos.slice(0, 4).map((photo) => (
                <Link
                  key={photo.id}
                  to="/photo-gallery"
                  className="group card-modern rounded-2xl overflow-hidden"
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
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#00B0D0]">
                      {photo.tag}
                    </div>
                    <div className="text-xs font-bold text-[#031B4E] mt-0.5 line-clamp-1">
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
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#ECF5FB] text-[#0097B3] text-xs font-bold uppercase tracking-wider">
              Patient Answers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#031B4E] mt-2.5">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {siteData.faqs.slice(0, 6).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#E1EBF1] bg-[#ECF5FB]/45 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#031B4E]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#00B0D0] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#566593] space-y-2.5 border-t border-[#E1EBF1] bg-white">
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

          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#E1EBF1] hover:bg-[#ECF5FB] text-sm font-semibold text-[#031B4E]"
            >
              Read All FAQs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. CLINIC LOCATION MAP & QUICK NAVIGATION HUB */}
      <section className="py-16 bg-[#031B4E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Embedded Google Map + Direct Navigation Actions */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-[#072668] border border-white/15 flex flex-col shadow-xl">
            <div className="relative flex-1 min-h-[260px]">
              <iframe
                title="Infinity Clinics Manewada Ring Road Nagpur Map"
                src="https://maps.google.com/maps?q=21.1050899,79.0963607&z=16&output=embed"
                className="w-full h-full min-h-[260px] border-0"
                loading="lazy"
              />
            </div>
            <div className="p-4 bg-[#051E54] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-white/90 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#00B0D0] shrink-0" />
                <span>55, Omkar Nagar, Manewada Ring Road, Nagpur</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${DOCTOR_PROFILE.clinic.coordinates.lat},${DOCTOR_PROFILE.clinic.coordinates.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-xs font-semibold transition-colors"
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
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7CE8FC]">
                <MapPin className="w-3.5 h-3.5" /> Visit Infinity Clinics, Nagpur
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Ready to Schedule Your Heart Evaluation?
              </h2>
              <p className="text-sm text-white/85 leading-relaxed">
                {siteData.clinicAddress}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#BAE6FD] font-semibold tabular-nums">
                <a href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-[#00B0D0]" /> {siteData.primaryPhone}
                </a>
                <a href={`tel:${siteData.secondaryPhone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-[#00B0D0]" /> {siteData.secondaryPhone}
                </a>
                <a
                  href={`https://wa.me/${siteData.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Desk
                </a>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenAppointment()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-sm font-semibold cursor-pointer shadow-lg shadow-[#00B0D0]/25"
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
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#7CE8FC]">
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
                    className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#00B0D0] text-white text-xs font-medium transition-colors"
                  >
                    {nav.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
