import React from 'react';
import { Phone, Calendar } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { useSiteData } from '../context/SiteDataContext';

interface FloatingActionsProps {
  onOpenAppointment: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenAppointment }) => {
  const { siteData } = useSiteData();

  return (
    <div
      aria-label="Quick Contact Actions"
      className="hidden md:flex fixed right-5 bottom-8 z-30 flex-col items-stretch gap-2 p-2 rounded-2xl bg-[#123B5D]/95 backdrop-blur-lg border border-white/15 shadow-2xl"
    >
      <button
        type="button"
        onClick={onOpenAppointment}
        className="appointment-blink inline-flex flex-col items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-[#16A6A1] hover:bg-[#118783] text-white text-[11px] font-bold cursor-pointer transition-colors"
      >
        <span className="relative flex items-center justify-center">
          <Calendar className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-[#E85D75] animate-dot-blink absolute -top-1 -right-1.5 ring-2 ring-[#16A6A1]" />
        </span>
        <span className="leading-tight text-center">Book</span>
      </button>

      <a
        href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
        aria-label="Call Infinity Clinics"
        className="inline-flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold transition-colors"
      >
        <Phone className="w-4 h-4 text-[#7EE2DC]" />
        <span className="leading-tight">Call</span>
      </a>

      <a
        href={`https://wa.me/${siteData.whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Clinic"
        className="inline-flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold transition-colors"
      >
        <WhatsAppIcon className="w-4 h-4" />
        <span className="leading-tight">Chat</span>
      </a>
    </div>
  );
};
