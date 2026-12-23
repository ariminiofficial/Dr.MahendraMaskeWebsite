import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Calendar, Phone, CheckCircle2, MessageCircle, Clock, Trash2 } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { useSiteData } from '../context/SiteDataContext';
import { submitAppointmentToSupabase } from '../lib/supabaseData';

interface AppointmentModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

interface SavedAppointment {
  id: string;
  name: string;
  service: string;
  preferredDate: string;
  timeSlot: string;
  savedAt: string;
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

const TIME_SLOTS = [
  'Morning OPD (10:30 AM – 1:30 PM)',
  'Evening OPD (5:30 PM – 8:30 PM)',
  'Morning Diagnostics (ECG / Echo / TMT)',
];

const STORAGE_KEY = 'infinity_saved_appointments_v1';

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  initialService,
  onClose,
}) => {
  const { siteData } = useSiteData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || SERVICE_OPTIONS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedToCloud, setSavedToCloud] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  const [savedAppointments, setSavedAppointments] = useState<SavedAppointment[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (initialService) setService(initialService);
    setSubmitted(false);
    setSavedToCloud(false);
    setConsentChecked(false);
    setShowSaved(false);
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const persistAppointments = (items: SavedAppointment[]) => {
    setSavedAppointments(items);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const entry: SavedAppointment = {
      id: `${Date.now()}`,
      name: name.trim() || 'Patient',
      service,
      preferredDate: preferredDate || 'Earliest available',
      timeSlot,
      savedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    persistAppointments([entry, ...savedAppointments].slice(0, 5));

    try {
      const ok = await submitAppointmentToSupabase({
        patient_name: name.trim() || 'Patient',
        phone: phone.trim(),
        service,
        preferred_date: preferredDate || 'Earliest available',
        time_slot: timeSlot,
        notes: notes.trim(),
      });
      setSavedToCloud(ok);
    } catch {
      setSavedToCloud(false);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Infinity Clinics, I would like to book an appointment with Dr. Mahendra Maske.\nName: ${
      name || 'Patient'
    }\nPhone: ${phone || 'Not specified'}\nService: ${service}\nPreferred Date: ${
      preferredDate || 'Earliest available'
    }\nPreferred Slot: ${timeSlot}\nNotes: ${notes || 'None'}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#031B4E]/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E1EBF1]">
        <div className="bg-[#031B4E] text-white px-6 py-5 flex items-start justify-between gap-4 sticky top-0 z-10">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#00B0D0] font-semibold">
              Infinity Clinics • Nagpur
            </p>
            <h3 className="font-display text-xl font-bold mt-0.5">Make An Appointment</h3>
          </div>
          <div className="flex items-center gap-2">
            {savedAppointments.length > 0 && (
              <button
                type="button"
                onClick={() => setShowSaved((prev) => !prev)}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-[#7CE8FC] cursor-pointer"
              >
                {showSaved ? 'Booking Form' : `Saved (${savedAppointments.length})`}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {showSaved ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-display text-base font-bold text-[#031B4E]">
                    Saved Requests on This Device
                  </h4>
                  <p className="text-[11px] text-[#566593]">
                    Saved privately on your device only.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    persistAppointments([]);
                    setShowSaved(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear All
                </button>
              </div>
              <div className="space-y-2.5">
                {savedAppointments.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-[#ECF5FB]/70 border border-[#E1EBF1] text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-bold text-[#031B4E]">
                      <span>{item.service}</span>
                      <span className="text-[10px] font-normal text-[#566593]">{item.savedAt}</span>
                    </div>
                    <div className="text-[#566593]">
                      {item.name} • {item.preferredDate} • {item.timeSlot}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : submitted ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#ECF5FB] text-[#00B0D0] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="font-display text-xl font-bold text-[#031B4E]">
                Appointment Request Ready
              </h4>
              <p className="text-sm text-[#566593] leading-relaxed">
                Confirm your <strong>{timeSlot}</strong> slot via WhatsApp or call the clinic desk
                at{' '}
                <a
                  href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
                  className="font-semibold text-[#00B0D0]"
                >
                  {siteData.primaryPhone}
                </a>
                .{' '}
                {savedToCloud
                  ? 'Your request has also been saved securely for the clinic desk.'
                  : '(Summary saved locally on your device.)'}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://wa.me/${siteData.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirm via WhatsApp
                </a>
                <a
                  href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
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
                    min={new Date().toISOString().split('T')[0]}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1EBF1] bg-[#ECF5FB]/50 text-sm focus:outline-none focus:bg-white focus:border-[#00B0D0]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#031B4E] mb-1.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#00B0D0]" /> Preferred OPD / Diagnostic Slot
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`px-3 py-2 rounded-xl text-[11px] font-semibold border text-left transition-all cursor-pointer ${
                        timeSlot === slot
                          ? 'bg-[#031B4E] text-white border-[#031B4E]'
                          : 'bg-[#ECF5FB]/50 text-[#031B4E] border-[#E1EBF1] hover:border-[#00B0D0]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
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
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] disabled:opacity-60 text-white font-semibold text-sm cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  {submitting ? 'Submitting...' : 'Book Appointment'}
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
