import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Stethoscope, ShieldAlert, FileCheck2, Lock } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { PageHeader } from '../components/PageHeader';

export const TermsConditionsPage: React.FC = () => {
  const effectiveDate = '15 December 2026';

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Legal Terms, Telemedicine & Medical Compliance"
        title="Terms & Conditions"
        subtitle="Terms governing the use of Dr. Mahendra M. Maske & Infinity Clinics website, appointment requests, patient educational material, and compliance with Indian medical and IT laws."
        breadcrumbLabel="Terms & Conditions"
      />

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-[#ECF5FB]/80 border border-[#D3E3EE] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0097B3]">
                <Scale className="w-4 h-4" />
                Governing Framework (India)
              </div>
              <p className="text-xs sm:text-sm text-[#031B4E]/85">
                Subject to the <strong>Information Technology Act, 2000</strong>,{' '}
                <strong>Telemedicine Practice Guidelines, 2020 (MoHFW)</strong>,{' '}
                <strong>NMC / IMC Professional Conduct Regulations</strong>, and{' '}
                <strong>Consumer Protection Act, 2019</strong>.
              </p>
            </div>
            <div className="text-xs font-semibold text-[#031B4E] bg-white px-3.5 py-2 rounded-xl border border-[#E1EBF1] shrink-0">
              Effective: {effectiveDate}
            </div>
          </div>

          <div className="card-modern rounded-2xl p-7 sm:p-10 space-y-8 text-[#031B4E]/85 leading-relaxed text-sm sm:text-base">
            {/* 1 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#031B4E]">
                1. Acceptance of Terms &amp; Practice Credentials
              </h2>
              <p>
                By accessing or using this website of <strong>{DOCTOR_PROFILE.name}</strong> (
                {DOCTOR_PROFILE.credentials}, Maharashtra Medical Council Reg. No.{' '}
                <strong>{DOCTOR_PROFILE.mmcRegNo}</strong>) and{' '}
                <strong>{DOCTOR_PROFILE.clinic.name}</strong>, Nagpur, you agree to be bound by
                these Terms &amp; Conditions, our{' '}
                <Link to="/privacy-policy" className="text-[#00B0D0] font-semibold hover:underline">
                  Privacy Policy
                </Link>
                , and our{' '}
                <Link to="/disclaimer" className="text-[#00B0D0] font-semibold hover:underline">
                  Medical Disclaimer
                </Link>
                . If you do not agree with any part of these terms, please discontinue use of this
                website.
              </p>
            </section>

            {/* 2 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#031B4E] flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-[#00B0D0]" />
                2. Educational Content &amp; No Automatic Doctor-Patient Relationship
              </h2>
              <p>
                All medical articles, FAQs, 3D heart anatomy visuals, and procedure descriptions on
                this website are provided strictly for <strong>patient education and general
                awareness</strong>. Browsing this website, viewing diagnostic descriptions, or
                submitting an appointment/contact inquiry does <strong>not</strong> establish a
                doctor-patient relationship, nor does it constitute medical diagnosis, prescription,
                or treatment advice. A formal doctor-patient relationship begins only after clinical
                registration and evaluation by a qualified physician.
              </p>
            </section>

            {/* 3 */}
            <section className="space-y-2.5 rounded-2xl bg-rose-50 border border-rose-200 p-5">
              <h2 className="font-display text-lg font-bold text-rose-900 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-600" />
                3. Strict Exclusion for Medical Emergencies
              </h2>
              <p className="text-sm text-rose-900">
                This website, its inquiry forms, email addresses, and WhatsApp links are{' '}
                <strong>NOT intended for acute cardiac or medical emergencies</strong>. If you or
                someone nearby experiences sudden chest pain, heaviness, radiating arm/jaw pain,
                severe breathlessness, profuse sweating, or sudden fainting, immediately call
                national emergency services (<strong>108 / 112</strong>) or proceed to the
                nearest hospital emergency department.
              </p>
            </section>

            {/* 4 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#031B4E]">
                4. Appointments, Telemedicine &amp; Statutory Medical Compliance
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>
                  <strong>Appointment Confirmation:</strong> Submitting a preferred date or service
                  via the booking modal or WhatsApp generates a scheduling request only; appointment
                  slots are confirmed subject to doctor availability and clinic OPD timings.
                </li>
                <li>
                  <strong>Telemedicine Practice Guidelines, 2020:</strong> Where remote consultation
                  is separately arranged via authorized platforms (such as Eka Care or scheduled
                  audio/video consultation), it is conducted strictly under the{' '}
                  <em>Telemedicine Practice Guidelines, 2020</em> issued by the Ministry of Health
                  &amp; Family Welfare (MoHFW), Government of India—including mandatory patient
                  identity verification, explicit consent, practitioner registration disclosure
                  (MMC {DOCTOR_PROFILE.mmcRegNo}), and statutory restrictions on prohibited or
                  Schedule X medications.
                </li>
                <li>
                  <strong>No Guarantee of Cure (Drugs &amp; Magic Remedies Act, 1954 &amp; NMC
                  Ethics):</strong> Cardiac outcomes depend on individual clinical pathology,
                  comorbidities, timeliness of care, and patient adherence. Nothing on this website
                  promises or guarantees a cure or specific surgical/interventional outcome.
                </li>
              </ul>
            </section>

            {/* 5 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#031B4E]">
                5. Diagnostics, Interventional Procedures &amp; Fees
              </h2>
              <p>
                Outpatient consultations and non-invasive diagnostics (ECG, 2D/3D/TEE/Fetal
                Echocardiography, TMT, Holter, blood sugar, X-ray) are conducted at{' '}
                {DOCTOR_PROFILE.clinic.name}. Invasive cath-lab procedures (coronary angiography,
                angioplasty, pacemaker implantation, valvuloplasty, device closures) are coordinated
                and performed at equipped cardiac catheterization centers. Applicable consultation,
                diagnostic, and procedural charges are communicated transparently before service
                delivery.
              </p>
            </section>

            {/* 6 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#031B4E]">
                6. Acceptable Website Use &amp; IT Act, 2000 Compliance
              </h2>
              <p>
                In accordance with the <strong>Information Technology Act, 2000</strong> and the{' '}
                <strong>IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021</strong>,
                you agree not to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>Submit false, impersonated, abusive, defamatory, or unlawful information via any form;</li>
                <li>Attempt unauthorized access, scraping, automated probing, denial-of-service, or disruption of website infrastructure;</li>
                <li>Misrepresent clinic affiliation, medical credentials, or patient reviews.</li>
              </ul>
            </section>

            {/* 7 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#031B4E]">
                7. Intellectual Property Rights
              </h2>
              <p>
                All original content, text, layout, educational diagrams, branding, and interactive
                components on this website are protected under the{' '}
                <strong>Copyright Act, 1957</strong> and applicable Indian intellectual property
                laws. You may view or print patient education pages strictly for personal,
                non-commercial health reference; reproduction, commercial redistribution, or
                modification without prior written consent is prohibited.
              </p>
            </section>

            {/* 8 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#031B4E]">
                8. Third-Party Services &amp; Limitation of Liability
              </h2>
              <p>
                External links (Eka Care, WhatsApp, Google Maps, Facebook) are provided solely for
                user convenience. We are not responsible for uptime, content, or privacy practices of
                third-party platforms. To the maximum extent permitted under applicable Indian law,
                neither Dr. Mahendra M. Maske nor Infinity Clinics shall be liable for any indirect,
                incidental, or consequential damages arising from reliance on general informational
                content on this website or temporary website unavailability.
              </p>
            </section>

            {/* 9 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#031B4E] flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-[#00B0D0]" />
                9. Governing Law, Amendments &amp; Jurisdiction
              </h2>
              <p>
                These Terms &amp; Conditions may be updated periodically to reflect statutory or
                clinical practice updates. They are governed by and construed in accordance with the{' '}
                <strong>Laws of India</strong>. Any dispute arising out of or relating to this
                website shall be subject to the exclusive jurisdiction of the competent courts in{' '}
                <strong>Nagpur, Maharashtra</strong>.
              </p>
            </section>

            <div className="pt-3 border-t border-[#E1EBF1] flex flex-wrap gap-4 text-xs font-semibold">
              <Link to="/privacy-policy" className="inline-flex items-center gap-1.5 text-[#00B0D0] hover:underline">
                <Lock className="w-3.5 h-3.5" /> Read Privacy Policy
              </Link>
              <Link to="/disclaimer" className="inline-flex items-center gap-1.5 text-[#031B4E] hover:text-[#00B0D0]">
                <ShieldAlert className="w-3.5 h-3.5" /> Read Medical Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
