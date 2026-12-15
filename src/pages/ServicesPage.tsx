import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Calendar } from 'lucide-react';
import { SERVICE_PILLARS } from '../data/servicesAndTreatments';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { PageHeader } from '../components/PageHeader';

interface ServicesPageProps {
  onOpenAppointment: (preselectedService?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenAppointment }) => {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Best Cardiologist in Nagpur • Cardiological Services"
        title="Best Cardiologist in Nagpur — Cardiological Services"
        subtitle="Preventive cardiology, advanced non-invasive echocardiography & stress testing, interventional cath-lab procedures, and critical cardiac care under Dr. Mahendra M. Maske."
        breadcrumbLabel="Services"
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="card-modern rounded-2xl p-6 sm:p-8 bg-[#ECF5FB]/60 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <h2 className="font-display text-2xl font-bold text-[#031B4E]">
                Preventing, Diagnosing & Treating Heart Disease Across All Age Groups
              </h2>
              <p className="text-[#566593] leading-relaxed text-sm sm:text-base">
                From fetal and paediatric echocardiography to complex adult coronary angioplasty and
                ICU critical care, Dr. Mahendra M. Maske delivers integrated cardiovascular care at
                Infinity Clinics, Manewada Ring Road, Nagpur.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenAppointment()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white font-semibold text-sm cursor-pointer"
              >
                <Calendar className="w-4 h-4" /> Book Diagnostic / OPD Visit
              </button>
              <Link
                to="/treatments"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#E1EBF1] bg-white hover:bg-[#ECF5FB]/60 text-[#031B4E] font-semibold text-sm"
              >
                Browse Conditions & Procedures <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_PILLARS.map((pillar, i) => (
              <div
                key={pillar.id}
                className="card-modern rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#ECF5FB] text-[#0097B3] text-[11px] font-semibold">
                    0{i + 1} • {pillar.subtitle}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#031B4E] mt-3">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#566593] mt-2 leading-relaxed">{pillar.description}</p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#031B4E]/85">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00B0D0] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenAppointment(pillar.title)}
                  className="mt-6 w-full py-2.5 rounded-full bg-[#ECF5FB] hover:bg-[#031B4E] hover:text-white text-xs font-semibold text-[#031B4E] cursor-pointer transition-colors"
                >
                  Enquire About {pillar.title}
                </button>
              </div>
            ))}
          </div>

          <div className="bg-[#031B4E] text-white p-8 sm:p-10 rounded-2xl space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Why Patients Rate Dr. Mahendra Maske the Best Cardiologist in Nagpur & Vidarbha
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/10 pt-6">
              {[
                {
                  t: 'Dual Physician & Cardiologist Training',
                  d: 'MD General Medicine + DM Cardiology + former Assistant Professor at GMC-SSH Nagpur.',
                },
                {
                  t: 'Proven Procedural Track Record',
                  d: '500+ coronary angioplasties, 100+ balloon valvuloplasties, and 50+ permanent pacemakers.',
                },
                {
                  t: 'Diagnostics Under One Roof',
                  d: 'ECG, Adult/Paediatric/3D/TEE/Fetal Echo, TMT, X-ray, blood sugar & pharmacy at Infinity Clinics.',
                },
                {
                  t: 'Clear, Unhurried Communication',
                  d: 'Consultation in English, Hindi, Marathi & Odia with transparent treatment guidance.',
                },
              ].map((item) => (
                <div key={item.t} className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h3 className="font-semibold text-sm text-white">{item.t}</h3>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#566593]/80">
              MMC Registration No.: {DOCTOR_PROFILE.mmcRegNo} • {DOCTOR_PROFILE.csiMembership}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
