import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, Clock } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { useSiteData } from '../context/SiteDataContext';

export const Footer: React.FC = () => {
  const { siteData } = useSiteData();
  return (
    <footer className="bg-[#F4F9FC] text-[#123B5D] border-t border-[#DCE6EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#123B5D] text-[#16A6A1] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path
                  d="M2 12h4l2.2-5.5L11.5 18l2.5-8 2 4h6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-display font-bold text-[#123B5D] text-base">
                {siteData.doctorName}
              </h3>
              <p className="text-xs text-[#118783] font-semibold">{siteData.credentials}</p>
            </div>
          </div>
          <p className="text-sm text-[#4E6274] leading-relaxed">
            Best Cardiologist in Nagpur — Physician, Intensivist & Consultant Interventional Cardiologist. Director,
            Infinity Clinics — Heart & Multispeciality Diagnostic Research Centre.
          </p>
          <div className="text-xs space-y-1 text-[#4E6274] border-t border-[#CBD8E2] pt-3">
            <div>MMC Reg. No.: {DOCTOR_PROFILE.mmcRegNo}</div>
            <div>{DOCTOR_PROFILE.csiMembership}</div>
            <div>Languages: {DOCTOR_PROFILE.languages.join(', ')}</div>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <a
              href={DOCTOR_PROFILE.social.ekaCare}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full bg-white border border-[#CBD8E2] hover:bg-[#123B5D] hover:text-white text-[#123B5D] font-medium transition-colors"
            >
              Eka Care <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={DOCTOR_PROFILE.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full bg-white border border-[#CBD8E2] hover:bg-[#123B5D] hover:text-white text-[#123B5D] font-medium transition-colors"
            >
              Facebook <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm text-[#123B5D] mb-4">Quick Links</h4>
          <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 text-sm text-[#4E6274]">
            {[
              { label: 'Home', to: '/' },
              { label: 'Dr. Mahendra Maske', to: '/about-doctor' },
              { label: 'Infinity Clinics', to: '/infinity-clinics' },
              { label: 'Cardiac Care & Cath Lab', to: '/cardiac-care-center' },
              { label: 'Certificates & Research', to: '/certificates-awards' },
              { label: 'Services', to: '/services' },
              { label: 'Treatments & Conditions', to: '/treatments' },
              { label: 'Expertise', to: '/expertise' },
              { label: 'Patient Testimonials', to: '/patient-reviews' },
              { label: 'FAQ', to: '/faq' },
              { label: 'Photo & Video Gallery', to: '/photo-gallery' },
              { label: 'Articles, Blog & Cases', to: '/articles' },
              { label: 'Contact Us', to: '/contact' },
              { label: 'Privacy Policy', to: '/privacy-policy' },
              { label: 'Terms & Conditions', to: '/terms-and-conditions' },
              { label: 'Website Disclaimer', to: '/disclaimer' },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-[#16A6A1] transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-display font-bold text-sm text-[#123B5D]">
            Infinity Clinics — Nagpur
          </h4>
          <div className="space-y-3 text-sm text-[#4E6274]">
            <a
              href={DOCTOR_PROFILE.clinic.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2.5 hover:text-[#16A6A1] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#16A6A1] shrink-0 mt-1" />
              <span>{siteData.clinicAddress}</span>
            </a>
            <div className="flex items-center gap-2.5 tabular-nums">
              <Phone className="w-4 h-4 text-[#16A6A1] shrink-0" />
              <div className="flex flex-wrap gap-x-2">
                <a
                  href={`tel:${siteData.primaryPhone.replace(/\s+/g, '')}`}
                  className="hover:text-[#16A6A1] font-medium text-[#123B5D]"
                >
                  {siteData.primaryPhone}
                </a>
                <span>/</span>
                <a
                  href={`tel:${siteData.secondaryPhone.replace(/\s+/g, '')}`}
                  className="hover:text-[#16A6A1] font-medium text-[#123B5D]"
                >
                  {siteData.secondaryPhone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#16A6A1] shrink-0 mt-1" />
              <div className="space-y-0.5 text-xs">
                <a href={`mailto:${siteData.primaryEmail}`} className="block hover:text-[#16A6A1]">
                  {siteData.primaryEmail}
                </a>
                <a href={`mailto:${DOCTOR_PROFILE.emails[1]}`} className="block hover:text-[#16A6A1]">
                  {DOCTOR_PROFILE.emails[1]}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#16A6A1] shrink-0 mt-1" />
              <div className="text-xs space-y-1">
                <div>Mon – Sat: OPD Consultation & Diagnostics</div>
                <div>24×7 Urgent Cardiac Guidance & Referral</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm text-[#123B5D] mb-4">
            Cardiac Procedures
          </h4>
          <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 text-sm text-[#4E6274]">
            {[
              { label: 'Coronary Angiography', to: '/treatments/angiography' },
              { label: 'Coronary Angioplasty & Stenting', to: '/treatments/angioplasty' },
              { label: 'Heart Attack Emergency Care', to: '/treatments/heart-attack' },
              { label: 'Pacemaker & ICD Implantation', to: '/treatments/pacemaker-implantation' },
              { label: 'Balloon Valvuloplasty', to: '/treatments/balloon-valvuloplasty' },
              { label: 'ASD, VSD & PDA Device Closure', to: '/treatments/device-closure' },
              { label: '2D, 3D, TEE & Fetal Echo', to: '/treatments/echocardiogram' },
              { label: 'TMT Stress Test & DSE', to: '/treatments/stress-testing' },
              { label: 'Hypertension & Cholesterol', to: '/treatments/high-blood-pressure' },
              { label: 'Paediatric Congenital Care', to: '/treatments/pediatric-congenital-heart-disease' },
            ].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-[#16A6A1] transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#CBD8E2] bg-[#123B5D] text-white/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-20 lg:pb-16 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div>
            Copyright © {new Date().getFullYear()} Dr. Mahendra M. Maske • Infinity Clinics, Nagpur.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link to="/privacy-policy" className="hover:text-[#16A6A1]">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms-and-conditions" className="hover:text-[#16A6A1]">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <Link to="/disclaimer" className="hover:text-[#16A6A1]">
              Medical Disclaimer
            </Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-[#16A6A1]">
              Contact &amp; Location
            </Link>
            <span>•</span>
            <Link to="/admin" className="hover:text-[#16A6A1]">
              Clinic Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
