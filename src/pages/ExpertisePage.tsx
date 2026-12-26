import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Calendar } from 'lucide-react';
import { CORE_EXPERTISE } from '../data/servicesAndTreatments';
import { PageHeader } from '../components/PageHeader';
import { Heart3DViewer } from '../components/Heart3DViewer';
import { CardiacProcedureDiagram } from '../components/HeartCareVisuals';

interface ExpertisePageProps {
  onOpenAppointment: (preselectedService?: string) => void;
}

export const ExpertisePage: React.FC<ExpertisePageProps> = ({ onOpenAppointment }) => {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Best Cardiologist in Nagpur • Interventional & Diagnostic Cardiology"
        title="Specialized Cardiology Expertise"
        subtitle="Minimally invasive coronary, structural, valvular, congenital, and peripheral vascular interventions alongside adult, paediatric, 3D, TEE & fetal echocardiography."
        breadcrumbLabel="Expertise"
      />

      <section className="py-14 bg-[#F4F9FC]/60 border-b border-[#DCE6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Heart3DViewer />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <CardiacProcedureDiagram variant="pacemaker" />
            <CardiacProcedureDiagram variant="echo" />
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_EXPERTISE.map((exp, idx) => (
            <div
              key={exp.slug}
              className="card-modern rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#F4F9FC] text-[#118783] text-xs font-semibold">
                    0{idx + 1} • Clinical Focus
                  </span>
                  {exp.metric && (
                    <span className="px-3 py-1 rounded-full bg-[#123B5D] text-white text-xs font-semibold tabular-nums">
                      {exp.metric}
                    </span>
                  )}
                </div>
                <h2 className="font-display text-xl font-bold text-[#123B5D]">{exp.title}</h2>
                <p className="text-sm text-[#4E6274] mt-2 leading-relaxed">{exp.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {exp.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-[#123B5D]/85">
                      <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link
                  to={`/treatments/${exp.linkedTreatmentSlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A6A1] hover:underline"
                >
                  Clinical Protocol <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenAppointment(exp.title)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4F9FC] hover:bg-[#123B5D] hover:text-white text-xs font-semibold text-[#123B5D] cursor-pointer transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" /> Consult
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
