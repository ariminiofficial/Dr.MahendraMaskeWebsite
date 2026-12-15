import React from 'react';
import { Award, BookOpen, Presentation, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { PageHeader } from '../components/PageHeader';

export const CertificatesAwardsPage: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Academic & Clinical Recognition"
        title="Registrations, Research Publications & Conferences"
        subtitle="Peer-reviewed national & international cardiology publications, conference case presentations, and specialized training workshops completed by Dr. Mahendra M. Maske."
        breadcrumbLabel="Certificates, Awards & Research"
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-modern rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#ECF5FB] text-[#00B0D0] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#566593]/80">
                  Medical Council Registration
                </div>
                <h2 className="font-display text-xl font-bold text-[#031B4E] mt-0.5">
                  Maharashtra Medical Council (MMC)
                </h2>
                <p className="text-sm text-[#566593] mt-1">
                  Registration No.: <strong>{DOCTOR_PROFILE.mmcRegNo}</strong>
                </p>
              </div>
            </div>

            <div className="card-modern rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#566593]/80">
                  Society Membership
                </div>
                <h2 className="font-display text-xl font-bold text-[#031B4E] mt-0.5">
                  Cardiological Society of India (CSI)
                </h2>
                <p className="text-sm text-[#566593] mt-1">
                  Active Member since 2018 • National & Vidarbha Chapter Presenter
                </p>
              </div>
            </div>
          </div>

          <div className="card-modern rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-5">
              <BookOpen className="w-5 h-5 text-[#00B0D0]" />
              <h2 className="font-display text-2xl font-bold text-[#031B4E]">
                Peer-Reviewed Research Publications ({DOCTOR_PROFILE.publications.length})
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {DOCTOR_PROFILE.publications.map((pub, idx) => (
                <div key={pub.title} className="py-4 first:pt-0 last:pb-0 space-y-1">
                  <div className="text-xs font-semibold text-[#00B0D0]">
                    {idx + 1}. {pub.journal} ({pub.year}) — {pub.details}
                  </div>
                  <h3 className="font-bold text-base text-[#031B4E]">{pub.title}</h3>
                  <p className="text-xs text-[#566593]">{pub.authors}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-modern rounded-2xl p-6 sm:p-8 bg-[#ECF5FB]/50">
            <div className="flex items-center gap-2.5 border-b border-[#E1EBF1] pb-4 mb-5">
              <Presentation className="w-5 h-5 text-blue-600" />
              <h2 className="font-display text-2xl font-bold text-[#031B4E]">
                Conference Paper & Case Presentations ({DOCTOR_PROFILE.presentations.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DOCTOR_PROFILE.presentations.map((pres) => (
                <div key={pres.title} className="p-5 rounded-xl bg-white border border-[#E1EBF1] space-y-1">
                  <div className="text-xs font-semibold text-[#00B0D0]">{pres.date}</div>
                  <h3 className="font-bold text-sm text-[#031B4E]">{pres.title}</h3>
                  <p className="text-xs text-[#566593]">{pres.conference}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-modern rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#031B4E] mb-5">
              Specialized Cardiology Workshops & Training ({DOCTOR_PROFILE.workshops.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DOCTOR_PROFILE.workshops.map((w) => (
                <div
                  key={w.name}
                  className="flex items-start gap-2.5 p-4 rounded-xl bg-[#ECF5FB]/60 border border-[#E1EBF1]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#00B0D0] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm text-[#031B4E]">{w.name}</div>
                    <div className="text-xs text-[#566593]">
                      {w.location} • {w.year}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
