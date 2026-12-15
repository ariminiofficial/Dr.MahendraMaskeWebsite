import React from 'react';

interface ProcedureDiagramProps {
  variant: 'coronary' | 'valve' | 'pacemaker' | 'echo';
}

export const CardiacProcedureDiagram: React.FC<ProcedureDiagramProps> = ({ variant }) => {
  if (variant === 'coronary') {
    return (
      <div className="card-modern rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="px-2.5 py-1 rounded-full bg-[#ECF5FB] text-[#0097B3] font-semibold">
            Procedural Visual
          </span>
          <span className="text-slate-500 font-medium">Coronary Artery & Stent Restoration</span>
        </div>
        <svg viewBox="0 0 520 150" className="w-full h-auto" role="img" aria-label="Coronary angioplasty and stent expansion diagram">
          <text x="16" y="20" fontSize="11" fontWeight="600" fill="#0F172A">1. Arterial Plaque Narrowing</text>
          <rect x="16" y="34" width="215" height="62" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
          <path d="M26 50 L221 50" stroke="#E11D48" strokeWidth="3" />
          <path d="M26 80 L221 80" stroke="#E11D48" strokeWidth="3" />
          <path d="M82 51 Q122 65 162 51 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1" />
          <path d="M82 79 Q122 67 162 79 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1" />
          <path d="M34 65 L212 65" stroke="#FB7185" strokeWidth="2" strokeDasharray="4 3" />
          <text x="122" y="118" textAnchor="middle" fontSize="10" fill="#64748B">Restricted Blood Flow</text>

          <path d="M244 65 L276 65 M270 59 L276 65 L270 71" stroke="#2563EB" strokeWidth="2" fill="none" />

          <text x="290" y="20" fontSize="11" fontWeight="600" fill="#0F172A">2. Drug-Eluting Stent Deployment</text>
          <rect x="290" y="34" width="214" height="62" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
          <path d="M300 48 L494 48" stroke="#E11D48" strokeWidth="3" />
          <path d="M300 82 L494 82" stroke="#E11D48" strokeWidth="3" />
          <rect x="355" y="50" width="84" height="30" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M358 50 L372 80 M372 50 L386 80 M386 50 L400 80 M400 50 L414 80 M414 50 L428 80 M428 50 L438 80" stroke="#64748B" strokeWidth="1" opacity="0.7" />
          <path d="M308 65 L486 65" stroke="#F43F5E" strokeWidth="4" opacity="0.7" />
          <text x="397" y="118" textAnchor="middle" fontSize="10" fill="#2563EB" fontWeight="600">Normal Coronary Perfusion Restored</text>
        </svg>
      </div>
    );
  }

  if (variant === 'valve') {
    return (
      <div className="card-modern rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="px-2.5 py-1 rounded-full bg-[#ECF5FB] text-[#0097B3] font-semibold">
            Valvular Visual
          </span>
          <span className="text-slate-500 font-medium">Percutaneous Balloon Valvuloplasty</span>
        </div>
        <svg viewBox="0 0 520 140" className="w-full h-auto" role="img" aria-label="Balloon valvuloplasty opening narrowed valve leaflets">
          <rect x="16" y="20" width="215" height="90" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="123" y="40" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F172A">Stenotic (Fused) Valve</text>
          <path d="M88 52 L118 68 M158 52 L128 68" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
          <path d="M123 48 L123 94" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="3 3" />
          <text x="123" y="102" textAnchor="middle" fontSize="9.5" fill="#64748B">Narrowed Orifice</text>

          <path d="M244 65 L276 65 M270 59 L276 65 L270 71" stroke="#2563EB" strokeWidth="2" fill="none" />

          <rect x="290" y="20" width="214" height="90" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="397" y="40" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F172A">Inoue Balloon Dilation</text>
          <path d="M352 52 L366 74 M442 52 L428 74" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="397" cy="68" rx="26" ry="13" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" />
          <line x1="340" y1="68" x2="454" y2="68" stroke="#2563EB" strokeWidth="1.4" />
          <text x="397" y="102" textAnchor="middle" fontSize="9.5" fill="#2563EB" fontWeight="600">Leaflet Separation • Improved Flow</text>
        </svg>
      </div>
    );
  }

  if (variant === 'pacemaker') {
    return (
      <div className="card-modern rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="px-2.5 py-1 rounded-full bg-[#ECF5FB] text-[#0097B3] font-semibold">
            Rhythm Visual
          </span>
          <span className="text-slate-500 font-medium">Cardiac Conduction & Pacemaker Lead</span>
        </div>
        <svg viewBox="0 0 520 140" className="w-full h-auto" role="img" aria-label="Pacemaker generator and transvenous lead pacing heart">
          <rect x="16" y="16" width="488" height="108" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="48" y="38" width="46" height="36" rx="10" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.5" />
          <text x="71" y="59" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F172A">PM</text>
          <text x="71" y="92" textAnchor="middle" fontSize="9" fill="#64748B">Subclavicular</text>
          <text x="71" y="103" textAnchor="middle" fontSize="9" fill="#64748B">Generator</text>
          <path d="M94 52 C148 48 182 54 198 76 C210 92 216 96 228 96" stroke="#2563EB" strokeWidth="2.2" fill="none" />
          <path d="M188 44 C172 52 168 74 176 92 C184 108 206 114 222 112 C238 110 248 90 244 70 C240 52 222 42 188 44 Z" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.5" />
          <circle cx="226" cy="96" r="4" fill="#E11D48" />
          <path d="M276 72 L302 72 L308 77 L314 44 L320 88 L325 72 L344 72 Q354 62 364 72 L392 72 L398 77 L404 44 L410 88 L415 72 L434 72 Q444 62 454 72 L482 72" stroke="#E11D48" strokeWidth="1.8" fill="none" />
          <text x="380" y="106" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F172A">Steady Physiological Pacing & Rhythm Control</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="card-modern rounded-2xl p-6 space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-semibold">
          Diagnostic Imaging
        </span>
        <span className="text-slate-500 font-medium">Adult, Paediatric, 3D, TEE & Fetal Echo</span>
      </div>
      <svg viewBox="0 0 520 130" className="w-full h-auto" role="img" aria-label="Echocardiography ultrasound sector imaging heart chambers">
        <rect x="16" y="14" width="488" height="102" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        <path d="M120 26 L56 102 A96 96 0 0 0 184 102 Z" fill="#0A0F1C" />
        <ellipse cx="120" cy="74" rx="22" ry="18" fill="none" stroke="#60A5FA" strokeWidth="1.6" />
        <line x1="120" y1="56" x2="120" y2="92" stroke="#FB7185" strokeWidth="1.3" />
        <line x1="98" y1="74" x2="142" y2="74" stroke="#FB7185" strokeWidth="1.3" />
        <text x="220" y="45" fontSize="12" fontWeight="600" fill="#0F172A">Radiation-Free Ultrasound Assessment</text>
        <text x="220" y="66" fontSize="10.5" fill="#475569">• Chamber dimensions & Ejection Fraction (EF%)</text>
        <text x="220" y="83" fontSize="10.5" fill="#475569">• Valve gradients, septal shunts (ASD/VSD) & clots</text>
        <text x="220" y="100" fontSize="10.5" fill="#475569">• Prenatal Fetal Echo (18–24 weeks) & Paediatric Echo</text>
      </svg>
    </div>
  );
};
