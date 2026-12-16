import React, { useEffect, useState } from 'react';
import { Phone, Calendar, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface FloatingActionsProps {
  onOpenAppointment: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenAppointment }) => {
  const { siteData } = useSiteData();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 z-30 flex items-center gap-1.5 p-1.5 rounded-full bg-[#031B4E]/95 backdrop-blur-lg border border-white/15 shadow-2xl transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <a
        href={`https://wa.me/${siteData.whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Clinic"
        tabIndex={visible ? 0 : -1}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
      <a
        href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
        tabIndex={visible ? 0 : -1}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full hover:bg-white/10 text-white text-xs font-semibold transition-colors"
      >
        <Phone className="w-3.5 h-3.5 text-[#00B0D0]" />
        <span>Call</span>
      </a>
      <button
        type="button"
        onClick={onOpenAppointment}
        tabIndex={visible ? 0 : -1}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-xs font-semibold cursor-pointer transition-colors"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>Book Visit</span>
      </button>
    </div>
  );
};
