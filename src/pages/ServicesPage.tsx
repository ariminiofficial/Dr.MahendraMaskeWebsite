import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Calendar, ChevronDown } from 'lucide-react';
import { SERVICE_PILLARS } from '../data/servicesAndTreatments';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { PageHeader } from '../components/PageHeader';

interface ServicesPageProps {
  onOpenAppointment: (preselectedService?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenAppointment }) => {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-[#F4F9FC]">
      <PageHeader
        eyebrow="Cardiological Services • Nagpur"
        title="Cardiology Services at Infinity Clinics"
        subtitle="Preventive cardiology, echocardiography & stress testing, interventional cath-lab procedures, and critical cardiac care under Dr. Mahendra M. Maske."
        breadcrumbLabel="Services"
      />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="card-modern rounded-2xl p-6 sm:p-8 bg-white grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#123B5D]">
                Preventing, Diagnosing &amp; Treating Heart Disease Across All Age Groups
              </h2>
              <p className="text-[#4E6274] leading-relaxed text-sm sm:text-base">
                From fetal and paediatric echocardiography to complex adult coronary angioplasty and
                ICU critical care at Infinity Clinics, Manewada Ring Road, Nagpur.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenAppointment()}
                className="appointment-blink inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white font-semibold text-sm cursor-pointer"
              >
                <Calendar className="w-4 h-4" /> Book Diagnostic / OPD Visit
              </button>
              <Link
                to="/treatments"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#DCE6EE] bg-[#F4F9FC] hover:bg-white text-[#123B5D] font-semibold text-sm"
              >
                Browse Conditions &amp; Procedures <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_PILLARS.map((pillar, i) => {
              const isExpanded = expandedIds.includes(pillar.id);
              const visibleItems = isExpanded ? pillar.items : pillar.items.slice(0, 2);
              return (
                <div
                  key={pillar.id}
                  className="group card-modern rounded-3xl overflow-hidden flex flex-col justify-between bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#F4F9FC]">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#123B5D]/90 text-white text-[11px] font-bold">
                        0{i + 1}
                      </span>
                    </div>

                    <div className="p-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#118783]">
                        {pillar.subtitle}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#123B5D] mt-1">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#4E6274] mt-1.5 leading-relaxed line-clamp-2">
                        {pillar.description}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[#DCE6EE] pt-3.5">
                        {visibleItems.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#123B5D]/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A6A1] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {pillar.items.length > 2 && (
                        <button
                          type="button"
                          onClick={() => toggleExpand(pillar.id)}
                          className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#118783] hover:text-[#123B5D] cursor-pointer"
                        >
                          {isExpanded
                            ? 'Show Less'
                            : `View More (${pillar.items.length - 2} more)`}
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onOpenAppointment(pillar.title)}
                      className="w-full py-2.5 rounded-full bg-[#F4F9FC] hover:bg-[#123B5D] hover:text-white text-xs font-semibold text-[#123B5D] cursor-pointer transition-colors"
                    >
                      Enquire About {pillar.title}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#123B5D] text-white p-7 sm:p-9 rounded-3xl space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Why Patients Trust Dr. Mahendra Maske in Nagpur
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/15 pt-5">
              {[
                {
                  t: 'Dual Physician & Cardiologist',
                  d: 'MD Medicine + DM Cardiology + ex-Assistant Professor at GMC-SSH Nagpur.',
                },
                {
                  t: 'Proven Track Record',
                  d: '10,000+ angioplasties, 300+ valvuloplasties & 300+ permanent pacemakers.',
                },
                {
                  t: 'In-House Diagnostics',
                  d: 'ECG, Echo (2D/3D/TEE/Fetal), TMT, X-ray & pharmacy on-site.',
                },
                {
                  t: 'Clear Multilingual Care',
                  d: 'English, Hindi, Marathi & Odia with honest treatment advice.',
                },
              ].map((item) => (
                <div key={item.t} className="p-4 rounded-2xl bg-white/8 border border-white/10">
                  <h3 className="font-semibold text-sm text-white">{item.t}</h3>
                  <p className="text-xs text-white/80 mt-1 leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#CBEAE8]">
              MMC Reg. No.: {DOCTOR_PROFILE.mmcRegNo} • {DOCTOR_PROFILE.csiMembership}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
