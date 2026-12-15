import React from 'react';

interface EcgWaveformProps {
  className?: string;
  strokeColor?: string;
}

export const EcgWaveform: React.FC<EcgWaveformProps> = ({
  className = 'w-full h-9',
  strokeColor = '#A61B29',
}) => {
  return (
    <svg
      viewBox="0 0 600 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle baseline */}
      <line x1="0" y1="26" x2="600" y2="26" stroke="#E2E8F0" strokeWidth="1" />
      {/* Realistic P-QRS-T medical waveform */}
      <path
        d="M0 26 L45 26 Q52 20 59 26 L72 26 L77 30 L84 5 L91 38 L96 26 L112 26 Q123 16 135 26 L195 26 Q202 20 209 26 L222 26 L227 30 L234 5 L241 38 L246 26 L262 26 Q273 16 285 26 L345 26 Q352 20 359 26 L372 26 L377 30 L384 5 L391 38 L396 26 L412 26 Q423 16 435 26 L495 26 Q502 20 509 26 L522 26 L527 30 L534 5 L541 38 L546 26 L562 26 Q573 16 585 26 L600 26"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ecg-trace-animate"
      />
    </svg>
  );
};
