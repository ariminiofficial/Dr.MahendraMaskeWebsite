import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Calendar, Phone, CheckCircle2, MessageCircle } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';

interface AppointmentModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'Cardiology OPD Consultation',
  '2D / 3D / Paediatric / Fetal Echocardiography',
  'ECG & Cardiac Risk Check-Up',
  'Treadmill Stress Test (TMT) / DSE',
  'Holter Monitoring',
  'Angiography / Angioplasty Second Opinion',
  'Pacemaker / Valve / Device Closure Consultation',
  'Hypertension / Diabetes / Cholesterol Management',
];

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  initialService,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || SERVICE_OPTIONS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setService(initialService);
    setSubmitted(false);
    setConsentChecked(false);
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Infinity Clinics, I would like to book an appointment with Dr. Mahendra Maske.\nName: ${
      name || 'Patient'
    }\nPhone: ${phone || 'Not specified'}\nService: ${service}\nPreferred Date: ${
      preferredDate || 'Earliest available'
    }\nNotes: ${notes || 'None'}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#031B4E]/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-[#E1EBF1] overflow-hidden">
        <div className="bg-[#031B4E] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#00B0D0] font-semibold">
              Infinity Clinics • Nagpur
            </p>
            <h3 className="font-display text-xl font-bold mt-0.5">
              Make An Appointment
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#ECF5FB] text-[#00B0D0] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="font-display text-xl font-bold text-[#031B4E]">
                Appointment Request Ready
              </h4>
              <p className="text-sm text-[#566593] leading-relaxed">
                Confirm your slot immediately via WhatsApp or call the clinic desk at{' '}
                <a href="tel:+918888797624" className="font-semibold text-[#00B0D0]">
                  {DOCTOR_PROFILE.primaryPhone}
                </a>
                .
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://wa.me/${DOCTOR_PROFILE.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirm via WhatsApp
                </a>
                <a
                  href={`tel:${DOCTOR_PROFILE.primaryPhone.replace(/\s+/g, '')}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#E1EBF1] hover:bg-[#ECF5FB] text-[#031B4E] font-semibold text-sm"
                >
                  <Phone className="w-4 h-4" />
                  Call Clinic Now
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Patient Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/50 text-sm focus:outline-none focus:bg-white focus:border-[#00B0D0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/50 text-sm focus:outline-none focus:bg-white focus:border-[#00B0D0]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Consultation / Test
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/50 text-sm focus:outline-none focus:bg-white focus:border-[#00B0D0]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/50 text-sm focus:outline-none focus:bg-white focus:border-[#00B0D0]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#031B4E] mb-1">
                  Symptoms or Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. chest discomfort, BP review, Echo/TMT..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/50 text-sm focus:outline-none focus:bg-white focus:border-[#00B0D0]"
                />
              </div>

              <label className="flex items-start gap-2.5 text-[11px] text-[#566593] leading-relaxed cursor-pointer">
                <input
                  required
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 rounded border-[#D3E3EE] text-[#00B0D0] focus:ring-[#00B0D0]"
                />
                <span>
                  I consent to Infinity Clinics processing my details solely to schedule my
                  consultation under the{' '}
                  <Link to="/privacy-policy" onClick={onClose} className="text-[#00B0D0] underline">
                    Privacy Policy
                  </Link>{' '}
                  (DPDP Act, 2023) &amp;{' '}
                  <Link
                    to="/terms-and-conditions"
                    onClick={onClose}
                    className="text-[#00B0D0] underline"
                  >
                    Terms
                  </Link>
                  . Not for medical emergencies (call 108/112).
                </span>
              </label>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white font-semibold text-sm cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </button>
                <a
                  href={DOCTOR_PROFILE.social.ekaCare}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-[#E1EBF1] hover:bg-[#ECF5FB] text-[#031B4E] font-semibold text-sm"
                >
                  Eka Care
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
