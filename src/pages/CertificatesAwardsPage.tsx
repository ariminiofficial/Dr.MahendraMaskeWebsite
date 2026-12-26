import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileBadge2,
  Newspaper,
  Presentation,
  ShieldCheck,
  X,
} from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { PageHeader } from '../components/PageHeader';

interface PreviewItem {
  title: string;
  subtitle: string;
  image: string;
}

export const CertificatesAwardsPage: React.FC = () => {
  const [preview, setPreview] = useState<PreviewItem | null>(null);

  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preview]);

  return (
    <div className="bg-[#F4F9FC]">
      <PageHeader
        eyebrow="Academic & Clinical Recognition"
        title="Certificates, Press Features, Research & Conferences"
        subtitle="Verified registrations, certificates, media coverage, peer-reviewed publications, and national conference presentations by Dr. Mahendra M. Maske."
        breadcrumbLabel="Certificates, Awards & Research"
      />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Registration & Membership Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-modern rounded-2xl p-6 flex items-start gap-4 border-l-4 border-l-[#16A6A1]">
              <div className="w-11 h-11 rounded-xl bg-[#E6F7F6] text-[#16A6A1] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#118783]">
                  Medical Council Registration
                </div>
                <h2 className="font-display text-xl font-bold text-[#123B5D] mt-0.5">
                  Maharashtra Medical Council (MMC)
                </h2>
                <p className="text-sm text-[#4E6274] mt-1 tabular-nums">
                  Registration No.: <strong className="text-[#123B5D]">{DOCTOR_PROFILE.mmcRegNo}</strong>
                </p>
              </div>
            </div>

            <div className="card-modern rounded-2xl p-6 flex items-start gap-4 border-l-4 border-l-[#123B5D]">
              <div className="w-11 h-11 rounded-xl bg-[#F4F9FC] text-[#123B5D] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#118783]">
                  Society Membership
                </div>
                <h2 className="font-display text-xl font-bold text-[#123B5D] mt-0.5">
                  Cardiological Society of India (CSI)
                </h2>
                <p className="text-sm text-[#4E6274] mt-1">
                  Active Member since 2018 • National &amp; Vidarbha Chapter Presenter
                </p>
              </div>
            </div>
          </div>

          {/* Certificates Section */}
          <div className="card-modern rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5 border-b border-[#DCE6EE] pb-4">
              <FileBadge2 className="w-5 h-5 text-[#16A6A1]" />
              <h2 className="font-display text-2xl font-bold text-[#123B5D]">
                Certificates &amp; Continuing Medical Education
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {DOCTOR_PROFILE.certificates.map((cert) => (
                <button
                  key={cert.title}
                  type="button"
                  onClick={() =>
                    setPreview({
                      title: cert.title,
                      subtitle: `${cert.issuer} • ${cert.date}`,
                      image: cert.image,
                    })
                  }
                  className="group text-left rounded-2xl overflow-hidden border border-[#DCE6EE] bg-[#F4F9FC]/60 hover:border-[#16A6A1] cursor-pointer transition-all"
                >
                  <div className="aspect-[4/3] bg-white overflow-hidden border-b border-[#DCE6EE]">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <div className="text-xs font-bold text-[#118783]">{cert.date}</div>
                    <h3 className="font-display font-bold text-sm text-[#123B5D]">{cert.title}</h3>
                    <p className="text-xs text-[#4E6274]">{cert.detail}</p>
                    <div className="text-[11px] font-bold text-[#16A6A1] pt-1">
                      Click to view full certificate →
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Verified Conferences, Press & Awareness Features */}
          <div className="card-modern rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5 border-b border-[#DCE6EE] pb-4">
              <Newspaper className="w-5 h-5 text-[#E85D75]" />
              <div>
                <h2 className="font-display text-2xl font-bold text-[#123B5D]">
                  National Conferences, Press &amp; Awareness Features
                </h2>
                <p className="text-xs text-[#4E6274]">
                  Click any clipping or conference photo to view full size
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {DOCTOR_PROFILE.achievements.map((ach) => (
                <button
                  key={ach.title}
                  type="button"
                  onClick={() =>
                    ach.image &&
                    setPreview({
                      title: ach.title,
                      subtitle: `${ach.subtitle} • ${ach.year}`,
                      image: ach.image,
                    })
                  }
                  className="group text-left rounded-2xl overflow-hidden border border-[#DCE6EE] bg-[#F4F9FC]/60 hover:border-[#16A6A1] flex flex-col cursor-pointer transition-all"
                >
                  {ach.image && (
                    <div className="aspect-[16/10] overflow-hidden bg-white border-b border-[#DCE6EE] w-full">
                      <img
                        src={ach.image}
                        alt={ach.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-4 space-y-1 flex-1">
                    <div className="text-xs font-bold text-[#118783]">{ach.year}</div>
                    <h3 className="font-display font-bold text-sm text-[#123B5D]">{ach.title}</h3>
                    <p className="text-xs text-[#4E6274] leading-relaxed line-clamp-3">
                      {ach.description}
                    </p>
                    <div className="text-[11px] font-bold text-[#16A6A1] pt-1">
                      Click to enlarge →
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Peer-Reviewed Publications */}
          <div className="card-modern rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE6EE] pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#16A6A1]" />
                <h2 className="font-display text-2xl font-bold text-[#123B5D]">
                  Peer-Reviewed Research Publications ({DOCTOR_PROFILE.publications.length})
                </h2>
              </div>
              <a
                href={DOCTOR_PROFILE.social.researchGate}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E6F7F6] border border-[#16A6A1]/30 text-xs font-bold text-[#118783] hover:bg-[#16A6A1] hover:text-white transition-colors"
              >
                ResearchGate Profile <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="divide-y divide-[#DCE6EE]">
              {DOCTOR_PROFILE.publications.map((pub, idx) => (
                <div key={pub.title} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs font-semibold text-[#118783]">
                      {idx + 1}. {pub.journal} ({pub.year}) — {pub.details}
                    </div>
                    <h3 className="font-bold text-base text-[#123B5D]">
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#16A6A1] transition-colors"
                      >
                        {pub.title}
                      </a>
                    </h3>
                    <p className="text-xs text-[#4E6274]">{pub.authors}</p>
                    {pub.doi && (
                      <p className="text-[11px] font-mono text-[#4E6274]/85">DOI: {pub.doi}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0 sm:pt-1">
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F4F9FC] hover:bg-[#16A6A1] hover:text-white border border-[#DCE6EE] text-xs font-bold text-[#123B5D] transition-colors"
                    >
                      {pub.sourceLabel} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    {pub.doi && !pub.url.includes('doi.org') && (
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white hover:bg-[#123B5D] hover:text-white border border-[#DCE6EE] text-xs font-semibold text-[#4E6274] transition-colors"
                      >
                        DOI <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conference Presentations */}
          <div className="card-modern rounded-3xl p-6 sm:p-8 bg-white">
            <div className="flex items-center gap-2.5 border-b border-[#DCE6EE] pb-4 mb-5">
              <Presentation className="w-5 h-5 text-[#123B5D]" />
              <h2 className="font-display text-2xl font-bold text-[#123B5D]">
                Conference Paper &amp; Case Presentations ({DOCTOR_PROFILE.presentations.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DOCTOR_PROFILE.presentations.map((pres) => (
                <div
                  key={pres.title}
                  className="p-5 rounded-xl bg-[#F4F9FC]/70 border border-[#DCE6EE] space-y-1"
                >
                  <div className="text-xs font-semibold text-[#118783]">{pres.date}</div>
                  <h3 className="font-bold text-sm text-[#123B5D]">{pres.title}</h3>
                  <p className="text-xs text-[#4E6274]">{pres.conference}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Workshops */}
          <div className="card-modern rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#123B5D] mb-5">
              Specialized Cardiology Workshops &amp; Training ({DOCTOR_PROFILE.workshops.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DOCTOR_PROFILE.workshops.map((w) => (
                <div
                  key={w.name}
                  className="flex items-start gap-2.5 p-4 rounded-xl bg-[#F4F9FC]/70 border border-[#DCE6EE]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm text-[#123B5D]">{w.name}</div>
                    <div className="text-xs text-[#4E6274]">
                      {w.location} • {w.year}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for full certificate / newspaper reading */}
      {preview && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreview(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden border border-[#DCE6EE] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-4 border-b border-[#DCE6EE]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#123B5D]">{preview.title}</h3>
                <p className="text-xs text-[#4E6274]">{preview.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close preview"
                className="p-2 rounded-full hover:bg-[#F4F9FC] text-[#123B5D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F4F9FC] p-3 flex items-center justify-center">
              <img
                src={preview.image}
                alt={preview.title}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
