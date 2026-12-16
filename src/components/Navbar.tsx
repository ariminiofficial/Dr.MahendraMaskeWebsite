import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, ChevronDown, Menu, X, ArrowRight, Mail } from 'lucide-react';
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'about' | 'more' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const clinicStatus = useClinicStatus();

  useEffect(() => {
    setMobileOpen(false);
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
      <div className="bg-[#031B4E] text-white/85 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <a
              href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-[#00B0D0] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#00B0D0]" />
              <span className="font-medium text-white">{siteData.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${siteData.primaryEmail}`}
              className="hidden sm:inline-flex items-center gap-2 hover:text-[#00B0D0] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#00B0D0]" />
              <span>{siteData.primaryEmail}</span>
            </a>
            <a
              href={DOCTOR_PROFILE.clinic.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-[#00B0D0] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#00B0D0]" />
              <span>55, Omkar Nagar, Manewada Ring Road, Nagpur</span>
            </a>
          </div>

          <div className="flex items-center gap-4 text-[11.5px]">
            <span className="hidden md:inline text-white/70">
              MMC Reg. No: <strong className="text-white">{DOCTOR_PROFILE.mmcRegNo}</strong>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-medium ${
                clinicStatus.isWithinHours
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-[#00B0D0]/20 text-[#7CE8FC]'
              }`}
              title={clinicStatus.sublabel}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  clinicStatus.isWithinHours ? 'bg-emerald-400 animate-pulse' : 'bg-[#00B0D0]'
                }`}
              />
              <span>{clinicStatus.label}</span>
              <span className="hidden sm:inline text-white/60 font-normal">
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
            ? 'bg-white/95 backdrop-blur-xl border-[#E1EBF1] shadow-md shadow-[#031B4E]/5'
            : 'bg-white border-[#E1EBF1]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-[#031B4E] text-white flex items-center justify-center shadow-sm group-hover:bg-[#00B0D0] transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path
                  d="M2 12h4l2.2-5.5L11.5 18l2.5-8 2 4h6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-base sm:text-lg text-[#031B4E]">
                Dr. Mahendra Maske
              </div>
              <div className="text-[11px] font-semibold text-[#00B0D0] tracking-wide">
                Infinity Clinics • Best Cardiologist in Nagpur
              </div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1 text-[14px] font-medium text-[#031B4E]">
            <Link
              to="/"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                isActive('/')
                  ? 'text-[#00B0D0] bg-[#ECF5FB] font-semibold'
                  : 'hover:text-[#00B0D0] hover:bg-[#ECF5FB]/60'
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
                className="px-3.5 py-2 rounded-full inline-flex items-center gap-1 hover:text-[#00B0D0] hover:bg-[#ECF5FB]/60 transition-colors cursor-pointer"
              >
                About <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-2 w-64">
                  <div className="bg-white rounded-2xl shadow-xl border border-[#E1EBF1] p-2">
                    {ABOUT_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block px-3.5 py-2.5 rounded-xl text-[13px] transition-colors ${
                          isActive(item.to)
                            ? 'bg-[#ECF5FB] text-[#00B0D0] font-semibold'
                            : 'text-[#031B4E] hover:bg-[#ECF5FB] hover:text-[#00B0D0]'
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
                  ? 'text-[#00B0D0] bg-[#ECF5FB] font-semibold'
                  : 'hover:text-[#00B0D0] hover:bg-[#ECF5FB]/60'
              }`}
            >
              Services
            </Link>

            <Link
              to="/treatments"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                location.pathname.startsWith('/treatments')
                  ? 'text-[#00B0D0] bg-[#ECF5FB] font-semibold'
                  : 'hover:text-[#00B0D0] hover:bg-[#ECF5FB]/60'
              }`}
            >
              Treatments
            </Link>

            <Link
              to="/expertise"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                isActive('/expertise')
                  ? 'text-[#00B0D0] bg-[#ECF5FB] font-semibold'
                  : 'hover:text-[#00B0D0] hover:bg-[#ECF5FB]/60'
              }`}
            >
              Expertise
            </Link>

            <Link
              to="/patient-reviews"
              className={`px-3.5 py-2 rounded-full transition-colors ${
                isActive('/patient-reviews')
                  ? 'text-[#00B0D0] bg-[#ECF5FB] font-semibold'
                  : 'hover:text-[#00B0D0] hover:bg-[#ECF5FB]/60'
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
                className="px-3.5 py-2 rounded-full inline-flex items-center gap-1 hover:text-[#00B0D0] hover:bg-[#ECF5FB]/60 transition-colors cursor-pointer"
              >
                Resources <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              {openDropdown === 'more' && (
                <div className="absolute right-0 top-full pt-2 w-56">
                  <div className="bg-white rounded-2xl shadow-xl border border-[#E1EBF1] p-2">
                    {MORE_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block px-3.5 py-2 rounded-xl text-[13px] transition-colors ${
                          isActive(item.to)
                            ? 'bg-[#ECF5FB] text-[#00B0D0] font-semibold'
                            : 'text-[#031B4E] hover:bg-[#ECF5FB] hover:text-[#00B0D0]'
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
                  ? 'text-[#00B0D0] bg-[#ECF5FB] font-semibold'
                  : 'hover:text-[#00B0D0] hover:bg-[#ECF5FB]/60'
              }`}
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            {/* ClinicMaster Signature Button with Nested White Circle Icon */}
            <button
              type="button"
              onClick={() => onOpenAppointment()}
              className="hidden sm:inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-sm font-semibold shadow-md shadow-[#00B0D0]/25 transition-all cursor-pointer group"
            >
              <span>Appointment</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#031B4E] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-xl border border-[#E1EBF1] text-[#031B4E] hover:bg-[#ECF5FB]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#E1EBF1] max-h-[80vh] overflow-y-auto px-4 py-4 space-y-3">
            <div className="grid grid-cols-1 gap-1 text-sm">
              <Link to="/" className="px-3 py-2 rounded-xl font-medium text-[#031B4E] hover:bg-[#ECF5FB]">
                Home
              </Link>
              <div className="pt-2 pb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#566593]">
                About
              </div>
              {ABOUT_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="px-4 py-2 rounded-xl text-[#031B4E] hover:bg-[#ECF5FB]"
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/services" className="px-3 py-2 rounded-xl font-medium text-[#031B4E] hover:bg-[#ECF5FB]">
                Services
              </Link>
              <Link to="/treatments" className="px-3 py-2 rounded-xl font-medium text-[#031B4E] hover:bg-[#ECF5FB]">
                Treatments & Conditions
              </Link>
              <Link to="/expertise" className="px-3 py-2 rounded-xl font-medium text-[#031B4E] hover:bg-[#ECF5FB]">
                Expertise
              </Link>
              <Link to="/patient-reviews" className="px-3 py-2 rounded-xl font-medium text-[#031B4E] hover:bg-[#ECF5FB]">
                Testimonials
              </Link>
              <div className="pt-2 pb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#566593]">
                Resources
              </div>
              {MORE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="px-4 py-2 rounded-xl text-[#031B4E] hover:bg-[#ECF5FB]"
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/contact" className="px-3 py-2 rounded-xl font-medium text-[#031B4E] hover:bg-[#ECF5FB]">
                Contact
              </Link>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAppointment();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#00B0D0] text-white text-sm font-semibold"
            >
              Book Appointment <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};
