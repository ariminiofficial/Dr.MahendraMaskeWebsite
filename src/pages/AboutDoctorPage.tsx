import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Briefcase,
  BookOpen,
  CheckCircle2,
  Languages,
  ShieldCheck,
  Calendar,
  Award,
} from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { useSiteData } from '../context/SiteDataContext';
import { PageHeader } from '../components/PageHeader';

interface AboutDoctorPageProps {
  onOpenAppointment: (preselectedService?: string) => void;
}

export const AboutDoctorPage: React.FC<AboutDoctorPageProps> = ({ onOpenAppointment }) => {
  const { siteData } = useSiteData();
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Best Cardiologist in Nagpur • Interventional Cardiologist"
        title={siteData.doctorName}
        subtitle={`${siteData.credentials} — Best Cardiologist in Nagpur | ${siteData.title}`}
        breadcrumbLabel="Dr. Mahendra Maske"
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start card-modern rounded-2xl p-6 sm:p-8">
            <div className="lg:col-span-4 space-y-4">
              <div className="aspect-[4/4.2] rounded-2xl overflow-hidden bg-[#ECF5FB]">
                <img
                  src={siteData.doctorPhoto}
                  alt={siteData.doctorName}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-4 rounded-xl bg-[#ECF5FB]/60 border border-[#E1EBF1] space-y-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#031B4E]">
                  <ShieldCheck className="w-4 h-4 text-[#00B0D0]" />
                  MMC Reg. No: {DOCTOR_PROFILE.mmcRegNo}
                </div>
                <div className="flex items-center gap-2 text-[#031B4E]/85">
                  <Award className="w-4 h-4 text-blue-600 shrink-0" />
                  {DOCTOR_PROFILE.csiMembership}
                </div>
                <div className="flex items-center gap-2 text-[#031B4E]/85">
                  <Languages className="w-4 h-4 text-blue-600 shrink-0" />
                  {DOCTOR_PROFILE.languages.join(', ')}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenAppointment('Cardiology OPD Consultation')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white font-semibold text-sm cursor-pointer transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book Consultation
              </button>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#031B4E]">
                  Clinical Biography & Practice Philosophy
                </h2>
                <p className="mt-3 text-[#566593] leading-relaxed text-sm sm:text-base">
                  {siteData.intro}
                </p>
                <p className="mt-3 text-[#566593] leading-relaxed text-sm sm:text-base">
                  {DOCTOR_PROFILE.careerObjective}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {DOCTOR_PROFILE.stats.map((s) => (
                  <div key={s.label} className="p-4 rounded-xl bg-[#ECF5FB]/60 border border-[#E1EBF1]">
                    <div className="font-display text-2xl font-extrabold text-[#031B4E] tabular-nums">
                      {s.value}
                    </div>
                    <div className="text-xs font-semibold text-[#00B0D0] mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#031B4E] mb-3">
                  Procedural & Diagnostic Capabilities
                </h3>
                <ul className="space-y-2.5 text-sm text-[#031B4E]/85">
                  {DOCTOR_PROFILE.clinicalSkills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#00B0D0] shrink-0 mt-1" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card-modern rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-5">
                <GraduationCap className="w-5 h-5 text-[#00B0D0]" />
                <h2 className="font-display text-xl font-bold text-[#031B4E]">Medical Education</h2>
              </div>
              <div className="space-y-5">
                {DOCTOR_PROFILE.education.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-rose-500 pl-4 space-y-0.5">
                    <div className="text-xs font-semibold text-[#00B0D0]">{edu.period}</div>
                    <h3 className="font-bold text-base text-[#031B4E]">
                      {edu.degree} — {edu.field}
                    </h3>
                    <p className="text-sm text-[#031B4E]/85">{edu.institution}</p>
                    {edu.university && <p className="text-xs text-[#566593]">{edu.university}</p>}
                  </div>
                ))}
              </div>
            </div>

            <div className="card-modern rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-5">
                <Briefcase className="w-5 h-5 text-blue-600" />
                <h2 className="font-display text-xl font-bold text-[#031B4E]">
                  Hospital & Academic Experience
                </h2>
              </div>
              <div className="space-y-4">
                {DOCTOR_PROFILE.experience.map((exp) => (
                  <div key={exp.period} className="border-l-2 border-slate-900 pl-4 space-y-0.5">
                    <div className="text-xs font-semibold text-blue-600">{exp.period}</div>
                    <h3 className="font-bold text-sm text-[#031B4E]">{exp.role}</h3>
                    <p className="text-xs text-[#031B4E]/85">{exp.organization}</p>
                    <p className="text-[11px] text-[#566593]">{exp.location}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card-modern rounded-2xl p-6 sm:p-8 space-y-6 bg-[#ECF5FB]/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#00B0D0]" />
                <div>
                  <h2 className="font-display text-xl font-bold text-[#031B4E]">
                    National & International Research Publications
                  </h2>
                  <p className="text-xs text-[#566593]">
                    Peer-reviewed cardiology & hematology studies
                  </p>
                </div>
              </div>
              <Link
                to="/certificates-awards"
                className="text-xs font-semibold text-[#00B0D0] hover:underline"
              >
                View Presentations & Workshops →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DOCTOR_PROFILE.publications.map((pub) => (
                <div key={pub.title} className="p-5 rounded-xl bg-white border border-[#E1EBF1] space-y-1.5">
                  <div className="text-xs font-semibold text-[#00B0D0]">
                    {pub.journal} • {pub.year}
                  </div>
                  <h3 className="font-bold text-sm text-[#031B4E]">{pub.title}</h3>
                  <p className="text-xs text-[#566593]">{pub.authors}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
