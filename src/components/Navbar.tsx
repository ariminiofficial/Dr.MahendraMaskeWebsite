import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, ChevronDown, ArrowRight, Mail } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { useSiteData } from '../context/SiteDataContext';
import { useClinicStatus } from '../utils/clinicClock';

interface NavbarProps {
  onOpenAppointment: (preselectedService?: string) => void;
}

const ABOUT_LINKS = [
  { label: 'Dr. Mahendra Maske', to: '/about-doctor' },
  { label: 'Infinity Clinics', to: '/infinity-clinics' },
  { label: 'Cardiac Care & Cath Lab', to: '/cardiac-care-center' },
  { label: 'Certificates, Awards & Research', to: '/certificates-awards' },
];

const MORE_LINKS = [
  { label: 'Articles & Guides', to: '/articles' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Photo Gallery', to: '/photo-gallery' },
  { label: 'Video Gallery', to: '/video-gallery' },
  { label: 'Blog', to: '/blog' },
  { label: 'News & Events', to: '/news-events' },
  { label: 'Case of the Month', to: '/case-of-the-month' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Website Disclaimer', to: '/disclaimer' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenAppointment }) => {
  const { siteData } = useSiteData();
  const [openDropdown, setOpenDropdown] = useState<'about' | 'more' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const clinicStatus = useClinicStatus();

  useEffect(() => {
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Info Header Bar */}
      <div className="bg-[#123B5D] text-white/85 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-1.5 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-5 min-w-0">
            <a
              href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1 hover:text-[#16A6A1] transition-colors tabular-nums whitespace-nowrap shrink-0 text-[10.5px] sm:text-xs"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#7EE2DC] shrink-0" />
              <span className="font-semibold text-white">{siteData.primaryPhone}</span>
            </a>

            {/* Map Icon + Get Directions right after Mobile Number */}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${DOCTOR_PROFILE.clinic.coordinates.lat},${DOCTOR_PROFILE.clinic.coordinates.lng}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Get directions to Infinity Clinics on Google Maps"
              title="Get directions to Infinity Clinics, Nagpur"
              className="inline-flex items-center gap-1 text-white/90 hover:text-[#7EE2DC] transition-colors shrink-0 whitespace-nowrap text-[10.5px] sm:text-xs font-medium"
            >
              <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#7EE2DC] shrink-0" />
              <span className="lg:hidden">Get Directions</span>
              <span className="hidden lg:inline">
                55, Omkar Nagar, Nagpur <span className="text-[#7EE2DC] font-semibold ml-1">• Get Directions</span>
              </span>
            </a>

            <a
              href={`mailto:${siteData.primaryEmail}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-[#16A6A1] transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-[#7EE2DC] shrink-0" />
              <span>{siteData.primaryEmail}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11.5px] shrink-0">
            <span className="hidden xl:inline text-white/70">
              MMC Reg. No: <strong className="text-white">{DOCTOR_PROFILE.mmcRegNo}</strong>
            </span>
            <span
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full font-medium whitespace-nowrap ${
                clinicStatus.isWithinHours
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-[#16A6A1]/20 text-[#7EE2DC]'
              }`}
              title={clinicStatus.sublabel}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  clinicStatus.isWithinHours ? 'bg-emerald-400 animate-pulse' : 'bg-[#16A6A1]'
                }`}
              />
              <span className="sm:hidden">{clinicStatus.isWithinHours ? 'OPD Open' : 'OPD'}</span>
              <span className="hidden sm:inline">{clinicStatus.label}</span>
              <span className="hidden md:inline text-white/60 font-normal">
                • {clinicStatus.istTime} IST
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-[#DCE6EE] shadow-md shadow-[#123B5D]/5'
            : 'bg-white border-[#DCE6EE]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2.5 sm:gap-4">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#123B5D] text-white flex items-center justify-center shadow-sm group-hover:bg-[#16A6A1] transition-colors shrink-0">
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path
                  d="M2 12h4l2.2-5.5L11.5 18l2.5-8 2 4h6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-display font-extrabold text-[15px] sm:text-xl text-[#123B5D] tracking-tight truncate">
                Dr. Mahendra Maske
              </div>
              <div className="sm:hidden text-[11px] font-semibold text-[#118783] truncate">
                Infinity Clinics • Nagpur
              </div>
              <div className="hidden sm:inline-flex items-center gap-1.5 mt-0.5 px-2 py-0.5 rounded-full bg-[#E6F7F6] border border-[#16A6A1]/25 text-[11px] font-bold text-[#118783] tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E85D75]" />
                Infinity Clinics • Cardiologist, Nagpur
              </div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1 text-[14px] font-medium text-[#123B5D]">
            <Link
              to="/"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                isActive('/')
                  ? 'text-[#16A6A1] bg-[#F4F9FC] font-semibold'
                  : 'hover:text-[#16A6A1] hover:bg-[#F4F9FC]/60'
              }`}
            >
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
                className="px-3.5 py-2 rounded-full inline-flex items-center gap-1 hover:text-[#16A6A1] hover:bg-[#F4F9FC]/60 transition-colors cursor-pointer"
              >
                About <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-2 w-64">
                  <div className="bg-white rounded-2xl shadow-xl border border-[#DCE6EE] p-2">
                    {ABOUT_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block px-3.5 py-2.5 rounded-xl text-[13px] transition-colors ${
                          isActive(item.to)
                            ? 'bg-[#F4F9FC] text-[#16A6A1] font-semibold'
                            : 'text-[#123B5D] hover:bg-[#F4F9FC] hover:text-[#16A6A1]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/services"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                isActive('/services')
                  ? 'text-[#16A6A1] bg-[#F4F9FC] font-semibold'
                  : 'hover:text-[#16A6A1] hover:bg-[#F4F9FC]/60'
              }`}
            >
              Services
            </Link>

            <Link
              to="/treatments"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                location.pathname.startsWith('/treatments')
                  ? 'text-[#16A6A1] bg-[#F4F9FC] font-semibold'
                  : 'hover:text-[#16A6A1] hover:bg-[#F4F9FC]/60'
              }`}
            >
              Treatments
            </Link>

            <Link
              to="/expertise"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                isActive('/expertise')
                  ? 'text-[#16A6A1] bg-[#F4F9FC] font-semibold'
                  : 'hover:text-[#16A6A1] hover:bg-[#F4F9FC]/60'
              }`}
            >
              Expertise
            </Link>

            <Link
              to="/patient-reviews"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                isActive('/patient-reviews')
                  ? 'text-[#16A6A1] bg-[#F4F9FC] font-semibold'
                  : 'hover:text-[#16A6A1] hover:bg-[#F4F9FC]/60'
              }`}
            >
              Testimonials
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('more')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'more' ? null : 'more')}
                className="px-3.5 py-2 rounded-full inline-flex items-center gap-1 hover:text-[#16A6A1] hover:bg-[#F4F9FC]/60 transition-colors cursor-pointer"
              >
                Resources <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              {openDropdown === 'more' && (
                <div className="absolute right-0 top-full pt-2 w-56">
                  <div className="bg-white rounded-2xl shadow-xl border border-[#DCE6EE] p-2">
                    {MORE_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block px-3.5 py-2 rounded-xl text-[13px] transition-colors ${
                          isActive(item.to)
                            ? 'bg-[#F4F9FC] text-[#16A6A1] font-semibold'
                            : 'text-[#123B5D] hover:bg-[#F4F9FC] hover:text-[#16A6A1]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                isActive('/contact')
                  ? 'text-[#16A6A1] bg-[#F4F9FC] font-semibold'
                  : 'hover:text-[#16A6A1] hover:bg-[#F4F9FC]/60'
              }`}
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {/* Blinking Appointment CTA (Desktop) */}
            <button
              type="button"
              onClick={() => onOpenAppointment()}
              className="appointment-blink hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white text-sm font-bold transition-all cursor-pointer group"
            >
              <span className="w-2 h-2 rounded-full bg-[#E85D75] animate-dot-blink shrink-0 ring-2 ring-white/80" />
              <span>Appointment</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#123B5D] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            {/* Compact Mobile Book Button */}
            <button
              type="button"
              onClick={() => onOpenAppointment()}
              className="appointment-blink sm:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#16A6A1] text-white text-xs font-bold cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E85D75] animate-dot-blink ring-1 ring-white/80 shrink-0" />
              Book
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};
