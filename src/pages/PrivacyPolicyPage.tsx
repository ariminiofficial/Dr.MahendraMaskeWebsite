import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, FileText, Mail, Phone, MapPin, AlertTriangle } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { PageHeader } from '../components/PageHeader';

export const PrivacyPolicyPage: React.FC = () => {
  const effectiveDate = '15 December 2026';

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="DPDP Act 2023 & IT (SPDI) Rules 2011"
        title="Privacy Policy"
        subtitle="How Dr. Mahendra M. Maske and Infinity Clinics (Nagpur) collect, protect, and respect your personal and health-related information under Government of India data protection and medical confidentiality laws."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Regulatory Summary Banner */}
          <div className="rounded-2xl bg-[#F4F9FC]/80 border border-[#CBD8E2] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#118783]">
                <ShieldCheck className="w-4 h-4" />
                Indian Statutory Compliance
              </div>
              <p className="text-xs sm:text-sm text-[#123B5D]/85">
                Framed in accordance with the{' '}
                <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>,{' '}
                <strong>Information Technology Act, 2000</strong>,{' '}
                <strong>IT (SPDI) Rules, 2011</strong>, and{' '}
                <strong>NMC / IMC Medical Confidentiality Norms</strong>.
              </p>
            </div>
            <div className="text-xs font-semibold text-[#123B5D] bg-white px-3.5 py-2 rounded-xl border border-[#DCE6EE] shrink-0">
              Last Updated: {effectiveDate}
            </div>
          </div>

          <div className="card-modern rounded-2xl p-7 sm:p-10 space-y-8 text-[#123B5D]/85 leading-relaxed text-sm sm:text-base">
            {/* 1 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#123B5D]">
                1. Data Fiduciary &amp; Clinical Practice Identity
              </h2>
              <p>
                This website is operated for <strong>{DOCTOR_PROFILE.name}</strong> (
                {DOCTOR_PROFILE.credentials}; MMC Reg. No. <strong>{DOCTOR_PROFILE.mmcRegNo}</strong>)
                and <strong>{DOCTOR_PROFILE.clinic.name}</strong> ({DOCTOR_PROFILE.clinic.subtitle}),
                located at {DOCTOR_PROFILE.clinic.fullAddress} (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
                or &ldquo;Clinic&rdquo;). In terms of the Digital Personal Data Protection Act, 2023,
                Infinity Clinics acts as the <strong>Data Fiduciary</strong> for personal data
                voluntarily submitted through our website inquiry channels or during clinical
                registration.
              </p>
            </section>

            {/* 2 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#123B5D]">
                2. Personal Data &amp; Sensitive Personal Data (SPDI) We Collect
              </h2>
              <p>
                Under the Information Technology (Reasonable Security Practices and Procedures and
                Sensitive Personal Data or Information) Rules, 2011 (&ldquo;SPDI Rules&rdquo;),
                information relating to physical, physiological, or mental health conditions and
                medical records constitutes <strong>Sensitive Personal Data or Information (SPDI)</strong>.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>
                  <strong>Website Appointment &amp; Contact Forms:</strong> When you fill out the
                  appointment booking or contact inquiry form on this website, you may voluntarily
                  provide your name, mobile number, optional email address, preferred date, selected
                  service (e.g., Cardiology OPD, Echo, TMT), and brief symptom or consultation notes.
                </li>
                <li>
                  <strong>Direct Client-Side Handling:</strong> This website does not maintain a
                  background marketing database or sell/monetize visitor profiles. Form inputs are
                  used locally in your browser to compose a WhatsApp message or inquiry summary that
                  you choose to transmit to the Clinic desk.
                </li>
                <li>
                  <strong>In-Clinic &amp; Teleconsultation Records:</strong> Clinical history,
                  diagnostic reports (ECG, Echocardiography, TMT, Angiography), and prescriptions
                  collected during physical visits or verified teleconsultations are maintained
                  strictly as confidential patient medical records.
                </li>
                <li>
                  <strong>Technical &amp; Server Logs:</strong> Standard web hosting logs (such as IP
                  address, browser user-agent, and request timestamps) and Google Fonts requests may
                  be processed automatically by infrastructure providers for security and page
                  rendering. We do not deploy third-party advertising trackers or behavioral
                  ad-retargeting cookies.
                </li>
              </ul>
            </section>

            {/* 3 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#123B5D]">
                3. Purpose Limitation &amp; Lawful Basis (DPDP Act, 2023)
              </h2>
              <p>
                Pursuant to Sections 5 and 6 of the DPDP Act, 2023, we process your personal data
                only on the basis of your <strong>free, specific, informed, unconditional, and
                unambiguous consent</strong> (indicated via form consent before submission) or for
                permitted legitimate/medical uses under Indian law, strictly for:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>Scheduling, confirming, or rescheduling OPD consultations and diagnostic tests;</li>
                <li>Responding to patient queries, second-opinion requests, or follow-up calls;</li>
                <li>Maintaining mandatory clinical records and statutory registers under applicable Indian healthcare regulations;</li>
                <li>Coordinating urgent hospital/cath-lab referrals when expressly requested by the patient or attendant.</li>
              </ul>
            </section>

            {/* 4 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#123B5D]">
                4. Medical Confidentiality &amp; Non-Disclosure
              </h2>
              <p>
                All patient health information is protected by professional medical secrecy under
                the <strong>Indian Medical Council (Professional Conduct, Etiquette and Ethics)
                Regulations, 2002</strong> and <strong>National Medical Commission (NMC)</strong>{' '}
                standards. We do <strong>not</strong> sell, rent, or trade your personal or health
                data. Information may be disclosed only:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>With your explicit consent (e.g., coordinating cath-lab admission or pathology/imaging referrals);</li>
                <li>Where required by a court order, statutory authority, public health notification mandate, or law enforcement under applicable Indian law;</li>
                <li>To protect life or provide immediate emergency medical intervention where consent cannot reasonably be obtained in time.</li>
              </ul>
            </section>

            {/* 5 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#123B5D]">
                5. Children&apos;s &amp; Minor Patient Data (Section 9, DPDP Act, 2023)
              </h2>
              <p>
                Because Infinity Clinics provides Paediatric and Fetal Cardiology services, any
                personal data or appointment request pertaining to a child (under 18 years of age)
                must be submitted strictly by a <strong>parent or lawful guardian</strong> with
                verifiable consent. We do not undertake tracking, behavioral monitoring, or targeted
                advertising directed at children.
              </p>
            </section>

            {/* 6 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#123B5D]">
                6. Third-Party Platforms &amp; External Links
              </h2>
              <p>
                For patient convenience, this website links to third-party platforms including{' '}
                <strong>WhatsApp</strong>, <strong>Eka Care</strong>, <strong>Google Maps</strong>,
                and <strong>Facebook</strong>. Once you navigate to or transmit messages via these
                platforms, their respective privacy policies and security terms apply. Please avoid
                sending sensitive full medical files over unverified public channels unless
                instructed by the Clinic desk.
              </p>
            </section>

            {/* 7 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#123B5D]">
                7. Data Security &amp; Retention Period
              </h2>
              <p>
                We implement reasonable administrative, technical, and physical safeguards aligned
                with Section 43A of the IT Act, 2000 and Rule 8 of the SPDI Rules, 2011 to prevent
                unauthorized access, alteration, or disclosure. Personal inquiry data is retained
                only as long as necessary to fulfill your consultation request, while formal medical
                records are retained in accordance with statutory medical record retention norms in
                India (including minimum 3-year clinical record preservation guidelines where
                applicable).
              </p>
            </section>

            {/* 8 */}
            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-[#123B5D]">
                8. Your Rights as a Data Principal (DPDP Act, 2023)
              </h2>
              <p>Subject to applicable Indian law, you have the right to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>
                  <strong>Right to Access Information:</strong> Request confirmation and a summary
                  of personal data processed by us and the identities of any authorized clinical
                  entities with whom it was shared.
                </li>
                <li>
                  <strong>Right to Correction &amp; Updating:</strong> Request correction of
                  inaccurate or incomplete contact or demographic details.
                </li>
                <li>
                  <strong>Right to Erasure:</strong> Request deletion of personal contact/inquiry
                  data no longer required for the purpose collected (except clinical records required
                  to be retained by Indian medical law).
                </li>
                <li>
                  <strong>Right to Withdraw Consent:</strong> Withdraw previously granted consent for
                  appointment reminders or non-statutory communications at any time.
                </li>
                <li>
                  <strong>Right of Grievance Redressal &amp; Nomination:</strong> Register a
                  complaint with our Grievance Officer or nominate an individual to exercise rights
                  on your behalf in the event of incapacity or death.
                </li>
              </ul>
            </section>

            {/* 9 */}
            <section className="space-y-3 rounded-2xl bg-[#F4F9FC]/70 border border-[#CBD8E2] p-6">
              <h2 className="font-display text-xl font-bold text-[#123B5D] flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#16A6A1]" />
                9. Grievance Officer &amp; Data Protection Contact
              </h2>
              <p className="text-sm">
                In compliance with Rule 5(9) of the IT (SPDI) Rules, 2011 and the DPDP Act, 2023,
                any questions, consent withdrawal requests, data correction/erasure requests, or
                privacy grievances may be addressed to:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-1">
                <div className="space-y-1">
                  <div className="font-bold text-[#123B5D]">
                    Grievance Officer: {DOCTOR_PROFILE.name}
                  </div>
                  <div className="text-xs text-[#4E6274]">
                    Director, {DOCTOR_PROFILE.clinic.name} (MMC Reg. No. {DOCTOR_PROFILE.mmcRegNo})
                  </div>
                  <div className="flex items-start gap-2 text-xs text-[#4E6274] pt-1">
                    <MapPin className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                    <span>{DOCTOR_PROFILE.clinic.fullAddress}</span>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <a
                    href={`mailto:${DOCTOR_PROFILE.emails[0]}?subject=Privacy%20%2F%20DPDP%20Grievance`}
                    className="flex items-center gap-2 font-semibold text-[#123B5D] hover:text-[#16A6A1]"
                  >
                    <Mail className="w-4 h-4 text-[#16A6A1]" />
                    {DOCTOR_PROFILE.emails[0]}
                  </a>
                  <a
                    href={`tel:${DOCTOR_PROFILE.primaryPhone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 font-semibold text-[#123B5D] hover:text-[#16A6A1] tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#16A6A1]" />
                    {DOCTOR_PROFILE.primaryPhone}
                  </a>
                  <div className="text-[#4E6274]">
                    Grievances are acknowledged promptly and resolved within the statutory timeline
                    (within 30 days).
                  </div>
                </div>
              </div>
            </section>

            {/* Emergency Reminder + Cross Links */}
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-rose-900">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <strong>Medical Emergency Notice:</strong> Do not use website forms or email for
                cardiac emergencies. In case of chest pain, breathlessness, or collapse, call{' '}
                <strong>108 / 112</strong> or visit the nearest hospital emergency room immediately.
              </div>
            </div>

            <div className="pt-2 border-t border-[#DCE6EE] flex flex-wrap gap-4 text-xs font-semibold">
              <Link to="/terms-and-conditions" className="inline-flex items-center gap-1.5 text-[#16A6A1] hover:underline">
                <FileText className="w-3.5 h-3.5" /> View Terms &amp; Conditions
              </Link>
              <Link to="/disclaimer" className="inline-flex items-center gap-1.5 text-[#123B5D] hover:text-[#16A6A1]">
                <ShieldCheck className="w-3.5 h-3.5" /> View Medical &amp; Website Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
