import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Accessibility,
  CreditCard,
  Calendar,
} from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { useSiteData } from '../context/SiteDataContext';
import { SERVICE_PILLARS } from '../data/servicesAndTreatments';
import { PageHeader } from '../components/PageHeader';
import { assetUrl } from '../utils/asset';

interface AboutClinicPageProps {
  mode: 'clinic' | 'center';
  onOpenAppointment: (preselectedService?: string) => void;
}

export const AboutClinicPage: React.FC<AboutClinicPageProps> = ({ mode, onOpenAppointment }) => {
  const { siteData } = useSiteData();
  const isClinic = mode === 'clinic';

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={
          isClinic
            ? 'Heart & Multispeciality Diagnostic Research Centre'
            : 'Interventional Cardiology & Cath Lab Coordination'
        }
        title={isClinic ? 'Infinity Clinics, Nagpur' : 'Cardiac Care & Catheterization'}
        subtitle={
          isClinic
            ? 'Integrated cardiology consultation, Echocardiography, ECG, TMT, X-ray, blood sugar screening, and pharmacy under one roof on Manewada Ring Road.'
            : 'Seamless transition from outpatient diagnostics at Infinity Clinics to cath-lab coronary, valvular, congenital, and peripheral interventions.'
        }
        breadcrumbLabel={isClinic ? 'Infinity Clinics' : 'Cardiac Care & Cath Lab'}
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <img
                  src={isClinic ? assetUrl('images/clinic-consultation.jpg') : assetUrl('images/cath-lab.jpg')}
                  alt={isClinic ? 'Infinity Clinics Consultation' : 'Cardiac Cath Lab'}
                  className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#E1EBF1]"
                />
                <img
                  src={assetUrl('images/echo-diagnostics.jpg')}
                  alt="Echocardiography Diagnostics Suite"
                  className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#E1EBF1]"
                />
                <img
                  src={isClinic ? assetUrl('images/tmt-stress-lab.jpg') : assetUrl('images/coronary-stent-model.jpg')}
                  alt={isClinic ? 'TMT Stress Testing Lab' : 'Coronary Stent Model'}
                  className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#E1EBF1]"
                />
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#031B4E]">
                  {isClinic
                    ? 'Single-Location Outpatient Cardiology & Diagnostics'
                    : 'Evidence-Based Interventional & Critical Cardiac Care'}
                </h2>
                <p className="text-[#566593] leading-relaxed text-sm sm:text-base">
                  {isClinic
                    ? 'Infinity Clinics — Heart & Multispeciality Diagnostic Research Centre brings specialist consultations and comprehensive non-invasive diagnostics together in Omkar Nagar, Manewada Ring Road. Patients benefit from immediate 12-lead ECG, Adult/Paediatric/3D/TEE/Fetal Echocardiography, Treadmill Stress Testing (TMT), X-ray, BP & blood sugar testing, and an on-site pharmacy.'
                    : 'Patients requiring invasive angiography, simple or complex angioplasty (including bifurcation and left main lesions), primary PCI during heart attack, pacemaker/ICD implantation, balloon valvuloplasty, or congenital ASD/VSD/PDA device closures receive end-to-end specialist evaluation, procedural execution, and post-procedure rehabilitation led by Dr. Mahendra M. Maske.'}
                </p>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#031B4E] mb-3">
                  Available Facilities & Diagnostics
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DOCTOR_PROFILE.clinic.facilities.map((fac) => (
                    <div
                      key={fac}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#ECF5FB]/60 border border-[#E1EBF1] text-xs sm:text-sm text-[#031B4E]/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00B0D0] shrink-0 mt-0.5" />
                      <span>{fac}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#031B4E] text-white p-7 rounded-2xl space-y-4 shadow-xl">
                <h3 className="font-display text-xl font-bold">Infinity Clinics — Visit & Schedule</h3>
                <div className="space-y-3 text-sm text-slate-300">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#00B0D0] shrink-0 mt-1" />
                    <span>{siteData.clinicAddress}</span>
                  </div>
                  <div className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="w-4 h-4 text-[#00B0D0] shrink-0" />
                    <span>
                      {siteData.primaryPhone} / {siteData.secondaryPhone}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#00B0D0] shrink-0 mt-1" />
                    <div className="text-xs space-y-1">
                      {DOCTOR_PROFILE.clinic.opdHours.map((h) => (
                        <div key={h.days}>
                          <strong className="text-white">{h.days}:</strong> {h.time}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenAppointment()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white font-semibold text-sm cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" /> Book Appointment
                  </button>
                  <a
                    href={DOCTOR_PROFILE.clinic.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm"
                  >
                    Google Maps
                  </a>
                </div>
              </div>

              <div className="card-modern rounded-2xl p-6 space-y-4">
                <h3 className="font-display text-base font-bold text-[#031B4E]">
                  Accessibility & Payment Options
                </h3>
                <div className="space-y-3 text-sm text-[#031B4E]/85">
                  <div className="flex items-start gap-2.5">
                    <Accessibility className="w-4 h-4 text-[#00B0D0] shrink-0 mt-1" />
                    <span>
                      Wheelchair-accessible entrance, elevator, seating, and patient restrooms.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CreditCard className="w-4 h-4 text-blue-600 shrink-0 mt-1" />
                    <span>UPI, Credit/Debit Cards, Netbanking & Cash accepted.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-bold text-[#031B4E]">
                Integrated Cardiac Care Pillars
              </h2>
              <Link to="/services" className="text-xs font-semibold text-[#00B0D0] hover:underline">
                View All Services →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICE_PILLARS.map((p) => (
                <div key={p.id} className="card-modern rounded-2xl p-6">
                  <h3 className="font-display font-bold text-lg text-[#031B4E]">{p.title}</h3>
                  <p className="text-xs text-[#566593] mt-1">{p.description}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#031B4E]/85">
                    {p.items.slice(0, 4).map((i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00B0D0] shrink-0 mt-0.5" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
