import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { EcgWaveform } from './EcgWaveform';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
}) => {
  return (
    <section className="bg-gradient-to-br from-[#ECF5FB] via-[#F5FAFD] to-white border-b border-[#E1EBF1] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 relative">
        <div className="inline-flex items-center gap-1.5 text-xs text-[#566593] mb-5 px-3.5 py-1.5 rounded-full bg-white border border-[#E1EBF1] shadow-xs">
          <Link to="/" className="hover:text-[#031B4E] font-medium">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#00B0D0]" />
          <span className="text-[#031B4E] font-semibold">{breadcrumbLabel}</span>
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#00B0D0] mb-2">
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#031B4E] max-w-4xl leading-tight">
          {title}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-[#566593] max-w-3xl leading-relaxed">
          {subtitle}
        </p>
        <div className="mt-6 max-w-sm opacity-80">
          <EcgWaveform className="w-full h-7" strokeColor="#00B0D0" />
        </div>
      </div>
    </section>
  );
};
