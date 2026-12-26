import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Phone, Calendar, ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { TREATMENTS_LIST } from '../data/servicesAndTreatments';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { useSiteData } from '../context/SiteDataContext';
import { PageHeader } from '../components/PageHeader';
import { CardiacProcedureDiagram } from '../components/HeartCareVisuals';
import { assetUrl } from '../utils/asset';

interface TreatmentDetailPageProps {
  onOpenAppointment: (preselectedService?: string) => void;
}

export const TreatmentDetailPage: React.FC<TreatmentDetailPageProps> = ({ onOpenAppointment }) => {
  const { siteData } = useSiteData();
  const { slug } = useParams<{ slug: string }>();
  const treatment = TREATMENTS_LIST.find((t) => t.slug === slug);

  if (!treatment) {
    return (
      <div className="py-20 text-center max-w-xl mx-auto px-4 space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#123B5D]">Treatment Not Found</h1>
        <p className="text-[#4E6274] text-sm">
          Please browse our complete directory of cardiac procedures, tests, and conditions.
        </p>
        <Link
          to="/treatments"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#123B5D] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Treatments
        </Link>
      </div>
    );
  }

  const related = TREATMENTS_LIST.filter(
    (t) => t.slug !== treatment.slug && t.category === treatment.category
  ).slice(0, 4);

  const diagramVariant: 'coronary' | 'valve' | 'pacemaker' | 'echo' =
    treatment.slug.includes('valv')
      ? 'valve'
      : treatment.slug.includes('pacemaker') ||
          treatment.slug.includes('icd') ||
          treatment.slug.includes('arrhythmia') ||
          treatment.slug.includes('syncope')
        ? 'pacemaker'
        : treatment.category === 'Diagnostic Test' ||
            treatment.slug.includes('pediatric') ||
            treatment.slug.includes('device-closure')
          ? 'echo'
          : 'coronary';

  const heroImage =
    diagramVariant === 'valve'
      ? assetUrl('images/heart-3d-render.jpg')
      : diagramVariant === 'pacemaker'
        ? assetUrl('images/cath-lab.jpg')
        : diagramVariant === 'echo'
          ? treatment.slug.includes('stress')
            ? assetUrl('images/tmt-stress-lab.jpg')
            : assetUrl('images/echo-diagnostics.jpg')
          : assetUrl('images/coronary-stent-model.jpg');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={`${treatment.category} • Nagpur`}
        title={treatment.title}
        subtitle={treatment.shortDesc}
        breadcrumbLabel={treatment.title}
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="card-modern rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <img
                src={heroImage}
                alt={treatment.title}
                className="md:col-span-5 w-full aspect-[4/3] object-cover rounded-xl border border-[#DCE6EE]"
              />
              <div className="md:col-span-7 space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F4F9FC] text-[#118783] text-[11px] font-semibold">
                  Clinical Overview
                </span>
                <h2 className="font-display text-2xl font-bold text-[#123B5D]">
                  Understanding {treatment.title}
                </h2>
                <p className="text-[#4E6274] leading-relaxed text-sm">{treatment.overview}</p>
              </div>
            </div>

            <CardiacProcedureDiagram variant={diagramVariant} />

            <div className="card-modern rounded-2xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#123B5D]">
                When Is Evaluation or Treatment Needed?
              </h3>
              <ul className="space-y-2.5 text-sm text-[#123B5D]/85">
                {treatment.whenNeeded.map((w) => (
                  <li key={w} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-modern rounded-2xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#123B5D]">
                Key Causes & Risk Factors
              </h3>
              <ul className="space-y-2.5 text-sm text-[#123B5D]/85">
                {treatment.causesOrRisks.map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-modern rounded-2xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#123B5D]">
                Diagnostic & Treatment Approach at Infinity Clinics
              </h3>
              <ul className="space-y-2.5 text-sm text-[#123B5D]/85">
                {treatment.procedureOrApproach.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {treatment.faqs.length > 0 && (
              <div className="card-modern rounded-2xl p-6 space-y-4">
                <h3 className="font-display text-lg font-bold text-[#123B5D]">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3">
                  {treatment.faqs.map((f) => (
                    <div key={f.q} className="p-4 rounded-xl bg-[#F4F9FC]/60 border border-[#DCE6EE]">
                      <h4 className="font-bold text-sm text-[#123B5D]">{f.q}</h4>
                      <p className="text-sm text-[#4E6274] mt-1.5 leading-relaxed">{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#16A6A1] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Treatments & Conditions
            </Link>
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#123B5D] text-white p-6 rounded-2xl space-y-4 shadow-xl">
              <div className="flex items-center gap-3.5">
                <img
                  src={siteData.doctorPhoto}
                  alt={siteData.doctorName}
                  className="w-14 h-14 rounded-xl object-cover object-top border border-white/20"
                />
                <div>
                  <div className="font-display font-bold text-base">{siteData.doctorName}</div>
                  <div className="text-xs text-[#16A6A1]">MBBS, MD, DM Cardiology</div>
                  <div className="text-[11px] text-[#4E6274]/80">MMC Reg: {DOCTOR_PROFILE.mmcRegNo}</div>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Director at Infinity Clinics — Heart & Multispeciality Diagnostic Research Centre,
                Omkar Nagar, Manewada Ring Road, Nagpur.
              </p>
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAppointment(treatment.title)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white font-semibold text-sm cursor-pointer"
                >
                  <Calendar className="w-4 h-4" /> Book Consultation
                </button>
                <a
                  href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4" /> {siteData.primaryPhone}
                </a>
              </div>
              <div className="text-[11px] text-[#4E6274]/80 flex items-start gap-2 pt-2 border-t border-white/10">
                <MapPin className="w-3.5 h-3.5 text-[#16A6A1] shrink-0 mt-0.5" />
                <span>{siteData.clinicAddress}</span>
              </div>
            </div>

            {related.length > 0 && (
              <div className="card-modern rounded-2xl p-5 space-y-3">
                <h3 className="font-display text-sm font-bold text-[#123B5D]">
                  Related {treatment.category}s
                </h3>
                <ul className="space-y-2">
                  {related.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        to={`/treatments/${rel.slug}`}
                        className="flex items-center justify-between p-3 rounded-xl bg-[#F4F9FC]/60 hover:bg-[#F4F9FC] text-xs font-semibold text-[#123B5D] hover:text-[#118783] transition-colors"
                      >
                        <span>{rel.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
};
