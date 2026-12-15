import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Lock, Scale } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { PageHeader } from '../components/PageHeader';

export const DisclaimerPage: React.FC = () => {
  const paragraphs = [
    `The information provided on this website of ${DOCTOR_PROFILE.name} (MMC Reg. No. ${DOCTOR_PROFILE.mmcRegNo}) and ${DOCTOR_PROFILE.clinic.name} is strictly for general patient education and informational awareness. It should not be construed as medical advice, diagnosis, prescription, or a substitute for an in-person clinical evaluation.`,
    'No doctor-patient relationship is created by browsing this website or submitting contact forms, emails, WhatsApp inquiries, or online appointment requests. A doctor-patient relationship is established only after formal registration and clinical consultation at Infinity Clinics or an affiliated hospital, or via a verified teleconsultation conducted under the Telemedicine Practice Guidelines, 2020 (Ministry of Health & Family Welfare, Government of India).',
    'In accordance with the National Medical Commission (NMC) / Indian Medical Council (Professional Conduct, Etiquette and Ethics) Regulations and the Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954, nothing on this website promises or guarantees a cure or uniform clinical outcome. Treatment plans and procedural outcomes vary based on individual medical history and pathology.',
    'Always consult a qualified cardiologist or registered medical practitioner regarding your specific symptoms or reports. Never disregard professional medical advice or delay seeking clinical care based on educational material read online.',
    'Any patient testimonials or clinical case summaries displayed on this website reflect individual patient experiences or academic educational highlights and do not guarantee identical results for every patient.',
    'This website may contain links to third-party platforms (such as Google Maps, WhatsApp, Facebook, or Eka Care) for patient convenience. We do not control or assume responsibility for the availability, content, or privacy practices of external platforms.',
  ];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="NMC, Telemedicine & Legal Notice"
        title="Website & Medical Disclaimer"
        subtitle="Important clinical, statutory, and emergency-care notice for visitors to Dr. Mahendra M. Maske & Infinity Clinics, Nagpur."
        breadcrumbLabel="Disclaimer"
      />
      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-modern rounded-2xl p-7 sm:p-10 space-y-5 text-[#031B4E]/85 leading-relaxed text-sm sm:text-base">
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-rose-900">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <strong>Cardiac Emergency Notice:</strong> If you experience acute chest pain,
                shortness of breath, profuse sweating, or collapse, call{' '}
                <strong>108 / 112</strong> immediately or visit the nearest hospital emergency
                department. Do not rely on website forms or WhatsApp messages for emergencies.
              </div>
            </div>

            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            <div className="pt-3 border-t border-[#E1EBF1] flex flex-wrap gap-4 text-xs font-semibold">
              <Link to="/privacy-policy" className="inline-flex items-center gap-1.5 text-[#00B0D0] hover:underline">
                <Lock className="w-3.5 h-3.5" /> Privacy Policy (DPDP Act, 2023)
              </Link>
              <Link to="/terms-and-conditions" className="inline-flex items-center gap-1.5 text-[#031B4E] hover:text-[#00B0D0]">
                <Scale className="w-3.5 h-3.5" /> Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
