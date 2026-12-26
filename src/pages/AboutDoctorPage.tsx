import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Languages,
  MapPin,
  Navigation,
  ShieldCheck,
  Stethoscope,
  Trophy,
} from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { useSiteData } from '../context/SiteDataContext';
import { PageHeader } from '../components/PageHeader';

interface AboutDoctorPageProps {
  onOpenAppointment: (preselectedService?: string) => void;
}

export const AboutDoctorPage: React.FC<AboutDoctorPageProps> = ({ onOpenAppointment }) => {
  const { siteData } = useSiteData();
  const [bioExpanded, setBioExpanded] = useState(false);
  const [showAllAchievements, setShowAllAchievements] = useState(false);
  const [showAllPublications, setShowAllPublications] = useState(false);

  return (
    <div className="bg-[#F4F9FC]">
      <PageHeader
        eyebrow="Consultant Interventional Cardiologist • Nagpur"
        title={siteData.doctorName}
        subtitle={`${siteData.credentials} — ${siteData.title}`}
        breadcrumbLabel="Dr. Mahendra Maske"
      />

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 1. HERO PROFILE CARD: Professional Photos + Registration Badge + Experience + Bio */}
          <div className="card-modern rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Dual Professional Photography */}
            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-12 gap-3 items-stretch">
                <div className="col-span-7 rounded-2xl overflow-hidden bg-[#F4F9FC] border border-[#DCE6EE] aspect-[3/3.6]">
                  <img
                    src={DOCTOR_PROFILE.cathLabPhotoPath}
                    alt={`${siteData.doctorName} performing interventional cardiology in Cath Lab`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-3">
                  <div className="flex-1 rounded-2xl overflow-hidden bg-[#F4F9FC] border border-[#DCE6EE]">
                    <img
                      src={siteData.doctorPhoto}
                      alt={`${siteData.doctorName} portrait`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="rounded-2xl bg-[#123B5D] text-white p-3.5 text-center">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#7EE2DC]">
                      Verified Experience
                    </div>
                    <div className="font-display text-2xl font-extrabold mt-0.5 tabular-nums">
                      Since 2010
                    </div>
                    <div className="text-[11px] text-white/80 leading-tight mt-0.5">
                      Cardiology since 2015
                    </div>
                  </div>
                </div>
              </div>

              {/* Prominent Medical Registration Card */}
              <div className="rounded-2xl bg-[#E6F7F6] border-2 border-[#16A6A1]/35 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#16A6A1] text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#118783]">
                      Maharashtra Medical Council Reg. No.
                    </div>
                    <div className="font-display text-lg font-extrabold text-[#123B5D] tabular-nums tracking-wide">
                      {DOCTOR_PROFILE.mmcRegNo}
                    </div>
                  </div>
                </div>
                <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-white text-[11px] font-bold text-[#118783] border border-[#16A6A1]/25">
                  Verified
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4E6274] px-1">
                <Languages className="w-4 h-4 text-[#16A6A1] shrink-0" />
                <span className="font-semibold text-[#123B5D]">Languages:</span>
                <span>{DOCTOR_PROFILE.languages.join(', ')}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenAppointment('Cardiology OPD Consultation')}
                className="appointment-blink w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white font-bold text-sm cursor-pointer transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#E85D75] animate-dot-blink ring-2 ring-white/80" />
                <Calendar className="w-4 h-4" />
                Book Consultation with Dr. Maske
              </button>
            </div>

            {/* Right: Biography & Key Verified Metrics */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4F9FC] border border-[#DCE6EE] text-xs font-semibold text-[#123B5D] mb-3">
                  <HeartPulse className="w-4 h-4 text-[#E85D75]" />
                  <span>{DOCTOR_PROFILE.directorTitle}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B5D]">
                  Clinical Biography &amp; Practice Philosophy
                </h2>
                <p className={`mt-3 text-[#4E6274] leading-relaxed text-[15.5px] ${bioExpanded ? '' : 'line-clamp-3'}`}>
                  {siteData.intro}
                </p>
                {bioExpanded && (
                  <p className="mt-3 text-[#4E6274] leading-relaxed text-[15.5px]">
                    {DOCTOR_PROFILE.careerObjective}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setBioExpanded((p) => !p)}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#118783] hover:text-[#123B5D] cursor-pointer"
                >
                  {bioExpanded ? 'Show Less' : 'Read More'}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${bioExpanded ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {siteData.stats.map((s) => (
                  <div
                    key={s.label}
                    className="p-4 rounded-2xl bg-[#F4F9FC] border border-[#DCE6EE]"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#123B5D] tabular-nums">
                      {s.value}
                    </div>
                    <div className="text-xs font-semibold text-[#118783] mt-1 leading-snug">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#F4F9FC] border border-[#DCE6EE] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#118783]">
                    Primary Academic Background
                  </div>
                  <div className="font-display font-bold text-base text-[#123B5D]">
                    Ex-Assistant Professor, Dept. of Cardiology
                  </div>
                  <div className="text-sm text-[#4E6274]">
                    Government Medical College &amp; Super Speciality Hospital (GMC-SSH), Nagpur
                  </div>
                </div>
                <Link
                  to="/certificates-awards"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#118783] hover:text-[#123B5D] shrink-0"
                >
                  Publications &amp; Research <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* 2. QUALIFICATIONS — SEPARATELY HIGHLIGHTED */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#123B5D] text-[#7EE2DC] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B5D]">
                  Academic Qualifications
                </h2>
                <p className="text-sm text-[#4E6274]">
                  Verified super-speciality medical degrees from government medical colleges
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {DOCTOR_PROFILE.education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className={`rounded-3xl p-6 border transition-all ${
                    idx === 0
                      ? 'bg-[#123B5D] text-white border-[#123B5D] shadow-lg shadow-[#123B5D]/15'
                      : 'bg-white text-[#123B5D] border-[#DCE6EE] card-modern'
                  }`}
                >
                  <div
                    className={`inline-flex px-3 py-1 rounded-full text-xs font-bold mb-4 ${
                      idx === 0
                        ? 'bg-[#16A6A1] text-white'
                        : 'bg-[#E6F7F6] text-[#118783]'
                    }`}
                  >
                    {edu.period}
                  </div>
                  <h3 className="font-display text-xl font-bold">{edu.degree}</h3>
                  <div
                    className={`text-sm font-semibold mt-1 ${
                      idx === 0 ? 'text-[#7EE2DC]' : 'text-[#118783]'
                    }`}
                  >
                    {edu.field}
                  </div>
                  <p
                    className={`text-sm mt-3 leading-relaxed ${
                      idx === 0 ? 'text-white/90' : 'text-[#123B5D]/90'
                    }`}
                  >
                    {edu.institution}
                  </p>
                  {edu.university && (
                    <p
                      className={`text-xs mt-1.5 ${
                        idx === 0 ? 'text-white/70' : 'text-[#4E6274]'
                      }`}
                    >
                      {edu.university}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 3. MEDICAL SPECIALISATIONS IN CARDS */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E6F7F6] text-[#16A6A1] flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B5D]">
                    Medical Specialisations
                  </h2>
                  <p className="text-sm text-[#4E6274]">
                    Adult &amp; paediatric interventional, diagnostic, and critical cardiac care
                  </p>
                </div>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#118783] hover:text-[#123B5D]"
              >
                Explore All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DOCTOR_PROFILE.specialisations.map((spec) => (
                <Link
                  key={spec.title}
                  to={`/treatments/${spec.slug}`}
                  className="group card-modern rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#F4F9FC] text-[#E85D75] flex items-center justify-center group-hover:bg-[#16A6A1] group-hover:text-white transition-colors">
                        <HeartPulse className="w-4.5 h-4.5" />
                      </span>
                      {spec.metric && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E6F7F6] text-[#118783]">
                          {spec.metric}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-base text-[#123B5D] group-hover:text-[#16A6A1] transition-colors">
                      {spec.title}
                    </h3>
                    <p className="text-sm text-[#4E6274] mt-2 leading-relaxed">{spec.summary}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#118783] group-hover:text-[#123B5D]">
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 4. VERIFIED CLINICAL & ACADEMIC EXPERIENCE */}
          <div className="card-modern rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DCE6EE] pb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#123B5D] text-white flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#123B5D]">
                    Clinical &amp; Academic Experience
                  </h2>
                  <p className="text-sm text-[#4E6274]">
                    {DOCTOR_PROFILE.verifiedExperienceNote}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E6F7F6] text-[#118783] text-xs font-bold">
                <ShieldCheck className="w-4 h-4" /> Verified Chronology Only
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DOCTOR_PROFILE.experience.map((exp) => (
                <div
                  key={`${exp.period}-${exp.role}`}
                  className={`rounded-2xl p-5 border transition-colors ${
                    exp.current
                      ? 'bg-[#E6F7F6]/65 border-[#16A6A1]/45'
                      : 'bg-[#F4F9FC]/60 border-[#DCE6EE]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-[#118783] tabular-nums">
                      {exp.period}
                    </span>
                    {exp.current && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#16A6A1] text-white">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-base text-[#123B5D]">{exp.role}</h3>
                  {exp.department && (
                    <div className="text-xs font-semibold text-[#4E6274] mt-0.5">
                      {exp.department}
                    </div>
                  )}
                  <p className="text-sm text-[#123B5D]/90 mt-1.5">{exp.organization}</p>
                  <p className="text-xs text-[#4E6274] mt-0.5">{exp.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. PROFESSIONAL MEMBERSHIPS & ACHIEVEMENTS */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E85D75]/12 text-[#E85D75] flex items-center justify-center">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B5D]">
                    Memberships &amp; Verified Achievements
                  </h2>
                  <p className="text-sm text-[#4E6274]">
                    Registrations, society memberships, national conference panels &amp; media milestones
                  </p>
                </div>
              </div>
              <Link
                to="/certificates-awards"
                className="text-sm font-semibold text-[#118783] hover:text-[#123B5D]"
              >
                Full Research &amp; Workshops →
              </Link>
            </div>

            {/* Memberships Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DOCTOR_PROFILE.memberships.map((mem) => (
                <div
                  key={mem.title}
                  className="card-modern rounded-2xl p-5 flex items-start gap-4 border-l-4 border-l-[#16A6A1]"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E6F7F6] text-[#16A6A1] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#118783]">
                      {mem.since}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#123B5D] mt-0.5">
                      {mem.title}
                    </h3>
                    <p className="text-sm text-[#4E6274] mt-0.5">{mem.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Verified Achievements Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {(showAllAchievements
                ? DOCTOR_PROFILE.achievements
                : DOCTOR_PROFILE.achievements.slice(0, 3)
              ).map((ach) => (
                <div key={ach.title} className="card-modern rounded-2xl overflow-hidden flex flex-col">
                  {ach.image && (
                    <div className="aspect-[16/10] overflow-hidden bg-[#F4F9FC] border-b border-[#DCE6EE]">
                      <img
                        src={ach.image}
                        alt={ach.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-xs font-bold text-[#118783]">{ach.year}</div>
                    <h3 className="font-display font-bold text-base text-[#123B5D] mt-1">
                      {ach.title}
                    </h3>
                    <div className="text-xs font-medium text-[#4E6274] mt-0.5">{ach.subtitle}</div>
                    <p className="text-sm text-[#4E6274] mt-2 leading-relaxed line-clamp-3">
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {DOCTOR_PROFILE.achievements.length > 3 && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowAllAchievements((p) => !p)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#DCE6EE] hover:border-[#16A6A1] text-xs font-bold text-[#123B5D] cursor-pointer"
                >
                  {showAllAchievements
                    ? 'Show Fewer Achievements'
                    : `View More Achievements (${DOCTOR_PROFILE.achievements.length - 3} more)`}
                  <ChevronDown
                    className={`w-4 h-4 text-[#16A6A1] transition-transform ${
                      showAllAchievements ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <Link
                  to="/certificates-awards"
                  className="text-xs font-bold text-[#118783] hover:text-[#123B5D]"
                >
                  Open Full Certificates &amp; Press Gallery →
                </Link>
              </div>
            )}
          </div>

          {/* 6. RESEARCH PUBLICATIONS PREVIEW */}
          <div className="card-modern rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4F9FC] text-[#16A6A1] flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#123B5D]">
                    Peer-Reviewed Research Publications ({DOCTOR_PROFILE.publications.length})
                  </h2>
                  <p className="text-sm text-[#4E6274]">
                    National &amp; international cardiology and hematology studies
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={DOCTOR_PROFILE.social.researchGate}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E6F7F6] border border-[#16A6A1]/30 text-xs font-bold text-[#118783] hover:bg-[#16A6A1] hover:text-white transition-colors"
                >
                  ResearchGate Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/certificates-awards"
                  className="text-sm font-semibold text-[#118783] hover:underline"
                >
                  View All →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(showAllPublications ? DOCTOR_PROFILE.publications : DOCTOR_PROFILE.publications.slice(0, 4)).map((pub) => (
                <a
                  key={pub.title}
                  href={pub.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group p-5 rounded-2xl bg-[#F4F9FC]/70 border border-[#DCE6EE] hover:border-[#16A6A1] hover:bg-white space-y-2 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#118783]">
                      <span>
                        {pub.journal} • {pub.year}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#DCE6EE] text-[11px] font-bold text-[#123B5D] group-hover:border-[#16A6A1] group-hover:text-[#16A6A1]">
                        {pub.sourceLabel} <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#123B5D] group-hover:text-[#16A6A1] transition-colors">
                      {pub.title}
                    </h3>
                    <p className="text-xs text-[#4E6274]">{pub.authors}</p>
                  </div>
                  {pub.doi && (
                    <div className="text-[11px] font-mono text-[#4E6274]/85 pt-1">
                      DOI: {pub.doi}
                    </div>
                  )}
                </a>
              ))}
            </div>

            {DOCTOR_PROFILE.publications.length > 4 && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllPublications((p) => !p)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4F9FC] border border-[#DCE6EE] hover:border-[#16A6A1] text-xs font-bold text-[#123B5D] cursor-pointer"
                >
                  {showAllPublications
                    ? 'Show Fewer Publications'
                    : `View More Publications (${DOCTOR_PROFILE.publications.length - 4} more)`}
                  <ChevronDown
                    className={`w-4 h-4 text-[#16A6A1] transition-transform ${
                      showAllPublications ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            )}
          </div>

          {/* 7. GOOGLE MAPS LOCATION */}
          <div className="card-modern rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-[#123B5D] text-white p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7EE2DC]">
                  <MapPin className="w-4 h-4" /> Clinic Location
                </span>
                <h2 className="font-display text-2xl font-bold">
                  Visit {DOCTOR_PROFILE.clinic.name}
                </h2>
                <p className="text-sm text-white/85 leading-relaxed">
                  {siteData.clinicAddress}
                </p>
                <div className="text-xs text-[#CBEAE8] space-y-1 pt-2 border-t border-white/15">
                  <div>MMC Reg. No.: <strong className="text-white">{DOCTOR_PROFILE.mmcRegNo}</strong></div>
                  <div>Appointments: <strong className="text-white tabular-nums">{siteData.primaryPhone}</strong></div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${DOCTOR_PROFILE.clinic.coordinates.lat},${DOCTOR_PROFILE.clinic.coordinates.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4" /> Get Directions
                </a>
                <a
                  href={DOCTOR_PROFILE.clinic.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
                >
                  Open Maps <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-7 min-h-[300px]">
              <iframe
                title="Infinity Clinics Nagpur Google Map"
                src="https://maps.google.com/maps?q=21.1050899,79.0963607&z=16&output=embed"
                className="w-full h-full min-h-[300px] border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
