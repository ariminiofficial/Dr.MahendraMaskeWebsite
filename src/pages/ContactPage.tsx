import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { useSiteData } from '../context/SiteDataContext';
import { submitAppointmentToSupabase } from '../lib/supabaseData';
import { PageHeader } from '../components/PageHeader';

export const ContactPage: React.FC = () => {
  const { siteData } = useSiteData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savedToCloud, setSavedToCloud] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const ok = await submitAppointmentToSupabase({
        patient_name: name.trim() || 'Patient',
        phone: phone.trim(),
        service: 'General Inquiry / Callback Request',
        notes: `${email.trim() ? `Email: ${email.trim()}\n` : ''}${message.trim()}`,
      });
      setSavedToCloud(ok);
    } catch {
      setSavedToCloud(false);
    } finally {
      setSubmitting(false);
      setSent(true);
    }
  };

  const whatsappQuery = encodeURIComponent(
    `Hello Infinity Clinics, I am contacting regarding a consultation with Dr. Mahendra Maske.\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`
  );

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Visit or Reach Out"
        title="Contact Infinity Clinics & Dr. Mahendra Maske"
        subtitle="Book your cardiology consultation, Echocardiography, ECG, or TMT appointment at 55, Omkar Nagar, Manewada Ring Road, Nagpur."
        breadcrumbLabel="Contact"
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <div className="bg-[#123B5D] text-white p-7 rounded-2xl space-y-5 shadow-xl">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#16A6A1]">
                    Primary Cardiology Centre
                  </p>
                  <h2 className="font-display text-2xl font-bold mt-1">
                    {DOCTOR_PROFILE.clinic.name}
                  </h2>
                  <p className="text-xs text-[#4E6274]/80">{DOCTOR_PROFILE.clinic.subtitle}</p>
                </div>

                <div className="space-y-4 text-sm text-slate-200 border-t border-white/10 pt-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#16A6A1] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-white">Clinic Address</div>
                      <p className="text-slate-300 mt-0.5 text-xs leading-relaxed">
                        {siteData.clinicAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 tabular-nums">
                    <Phone className="w-4 h-4 text-[#16A6A1] shrink-0 mt-1" />
                    <div className="text-xs space-y-1">
                      <div className="font-semibold text-white text-sm">Appointment Desk</div>
                      <p>
                        <a
                          href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
                          className="hover:underline font-medium"
                        >
                          {siteData.primaryPhone}
                        </a>{' '}
                        (Clinic)
                      </p>
                      <p>
                        <a
                          href={`tel:${siteData.secondaryPhone.replace(/\s+/g, '')}`}
                          className="hover:underline font-medium"
                        >
                          {siteData.secondaryPhone}
                        </a>{' '}
                        (Direct)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#16A6A1] shrink-0 mt-1" />
                    <div className="text-xs space-y-0.5">
                      <div className="font-semibold text-white text-sm">Email</div>
                      <a
                        href={`mailto:${siteData.primaryEmail}`}
                        className="block text-slate-300 hover:text-white"
                      >
                        {siteData.primaryEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#16A6A1] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-white text-sm">Timings</div>
                      {DOCTOR_PROFILE.clinic.opdHours.map((slot) => (
                        <div key={slot.days} className="text-xs text-slate-300 mt-1">
                          <strong className="text-white">{slot.days}:</strong> {slot.time}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={DOCTOR_PROFILE.clinic.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-xs font-semibold"
                  >
                    Open Google Maps <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={DOCTOR_PROFILE.social.ekaCare}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold"
                  >
                    Eka Care Profile <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 card-modern rounded-2xl p-7">
              <h2 className="font-display text-2xl font-bold text-[#123B5D]">
                Send an Inquiry or Request Callback
              </h2>
              <p className="text-sm text-[#4E6274] mt-1">
                Questions about cardiac diagnostics, second opinions, or OPD timings? Send us a
                message below.
              </p>

              {sent ? (
                <div className="mt-6 p-6 rounded-2xl bg-[#F4F9FC]/60 border border-[#DCE6EE] text-center space-y-4">
                  <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" />
                  <h3 className="font-display text-xl font-bold text-[#123B5D]">
                    {savedToCloud ? `Inquiry Received, ${name || 'Patient'}` : `Almost Done, ${name || 'Patient'}`}
                  </h3>
                  <p className="text-sm text-[#4E6274]">
                    {savedToCloud
                      ? `Your inquiry has been saved securely for the clinic desk. For faster response, you can also send it via WhatsApp or call ${siteData.primaryPhone}.`
                      : `Please click below to send your inquiry directly to Infinity Clinics on WhatsApp, or call ${siteData.primaryPhone} so our desk doesn't miss your message.`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={`https://wa.me/${siteData.whatsappNumber}?text=${whatsappQuery}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
                    >
                      <WhatsAppIcon className="w-4 h-4" /> Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="px-5 py-2.5 rounded-full border border-slate-300 bg-white text-sm font-medium text-[#123B5D]/85 cursor-pointer"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#123B5D]/85 mb-1">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm focus:outline-none focus:bg-white focus:border-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#123B5D]/85 mb-1">
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm focus:outline-none focus:bg-white focus:border-slate-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#123B5D]/85 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm focus:outline-none focus:bg-white focus:border-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#123B5D]/85 mb-1">
                      Message / Consultation Reason *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe symptoms, test requirements (ECG, Echo, TMT), or preferred date..."
                      className="w-full px-4 py-2.5 rounded-xl border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm focus:outline-none focus:bg-white focus:border-slate-900"
                    />
                  </div>
                  <label className="flex items-start gap-2.5 text-xs text-[#4E6274] leading-relaxed cursor-pointer">
                    <input
                      required
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-1 rounded border-[#CBD8E2] text-[#16A6A1] focus:ring-[#16A6A1]"
                    />
                    <span>
                      I consent to Infinity Clinics processing my inquiry details for appointment
                      coordination in accordance with the{' '}
                      <Link to="/privacy-policy" className="text-[#16A6A1] font-semibold underline">
                        Privacy Policy
                      </Link>{' '}
                      (DPDP Act, 2023) and{' '}
                      <Link
                        to="/terms-and-conditions"
                        className="text-[#16A6A1] font-semibold underline"
                      >
                        Terms &amp; Conditions
                      </Link>
                      . I understand this form is not for medical emergencies (call 108/112).
                    </span>
                  </label>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16A6A1] hover:bg-[#118783] disabled:opacity-60 text-white font-semibold text-sm cursor-pointer"
                  >
                    <Send className="w-4 h-4" /> {submitting ? 'Sending...' : 'Submit Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="card-modern rounded-2xl overflow-hidden p-2">
            <iframe
              title="Infinity Clinics Nagpur Map"
              src="https://maps.google.com/maps?q=21.1050899,79.0963607&z=16&output=embed"
              className="w-full h-80 rounded-xl border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
