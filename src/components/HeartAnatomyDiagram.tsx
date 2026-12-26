import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export interface AnatomyRegion {
  id: string;
  code: string;
  title: string;
  anatomicalLabel: string;
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  summary: string;
  procedures: string[];
  treatmentSlug: string;
  statNote?: string;
}

const REGIONS: AnatomyRegion[] = [
  {
    id: 'coronary',
    code: '01',
    title: 'Coronary Arteries (LAD, LCx & RCA)',
    anatomicalLabel: 'Coronary Circulation',
    cx: 215,
    cy: 215,
    labelX: 332,
    labelY: 170,
    statNote: '10000+ Cases',
    summary:
      'Epicardial arteries supplying oxygen-rich blood to the heart muscle. Plaque narrowing causes angina or acute heart attack.',
    procedures: [
      'Radial & Femoral Coronary Angiography',
      'Simple, Bifurcation & Left Main Angioplasty (Stenting)',
      'Treadmill Stress Test (TMT) & Dobutamine Stress Echo',
    ],
    treatmentSlug: 'angiography',
  },
  {
    id: 'valves',
    code: '02',
    title: 'Mitral, Aortic & Pulmonary Valves',
    anatomicalLabel: 'Heart Valves',
    cx: 196,
    cy: 172,
    labelX: 332,
    labelY: 112,
    statNote: '300+ Cases',
    summary:
      'Four one-way valves regulating chamber blood flow. Rheumatic scarring or congenital narrowing restricts valve opening.',
    procedures: [
      'Inoue Balloon Mitral & Pulmonary Valvuloplasty',
      '2D/3D & Transesophageal Echocardiography (TEE)',
      'Long-term Valvular Disease Monitoring',
    ],
    treatmentSlug: 'balloon-valvuloplasty',
  },
  {
    id: 'conduction',
    code: '03',
    title: 'SA / AV Node & Conduction System',
    anatomicalLabel: 'Electrical Pathway',
    cx: 146,
    cy: 158,
    labelX: 36,
    labelY: 132,
    statNote: '300+ Implants',
    summary:
      'The heart’s natural pacemaker and wiring governing pulse rate and rhythm. Blocks cause dizziness, slow pulse, or syncope.',
    procedures: [
      'Permanent & Temporary Pacemaker Implantation',
      'ICD & CRT Device Therapy',
      '12-Lead ECG & 24-Hour Holter Monitoring',
    ],
    treatmentSlug: 'pacemaker-implantation',
  },
  {
    id: 'septum',
    code: '04',
    title: 'Atrial & Ventricular Septum / PDA',
    anatomicalLabel: 'Septal & Congenital',
    cx: 184,
    cy: 236,
    labelX: 332,
    labelY: 232,
    summary:
      'Muscular walls separating right and left heart chambers. Congenital openings can often be sealed without open surgery.',
    procedures: [
      'Transcatheter ASD, VSD & PDA Device Closure',
      'Paediatric & Prenatal Fetal Echocardiography',
      'Diagnostic Cardiac Catheterization',
    ],
    treatmentSlug: 'device-closure',
  },
  {
    id: 'aorta',
    code: '05',
    title: 'Aortic Arch & Peripheral Arteries',
    anatomicalLabel: 'Great Vessels',
    cx: 185,
    cy: 78,
    labelX: 36,
    labelY: 64,
    summary:
      'Main systemic arterial trunk branching to the brain (carotid), arms, and lower limbs. Affected by hypertension and atherosclerosis.',
    procedures: [
      'Carotid, Upper Limb & Lower Limb Angioplasty',
      'Catheter-Directed Thrombolysis (CDT)',
      'Hypertension & Cholesterol Risk Management',
    ],
    treatmentSlug: 'peripheral-arterial-disease',
  },
  {
    id: 'myocardium',
    code: '06',
    title: 'Ventricular Myocardium & Pericardium',
    anatomicalLabel: 'Pumping Chambers',
    cx: 170,
    cy: 274,
    labelX: 36,
    labelY: 266,
    summary:
      'Pumping muscle chambers and protective outer sac. Evaluated for heart failure (Ejection Fraction) and fluid compression.',
    procedures: [
      'Heart Failure (GDMT) & ICU Stabilization',
      'Echo-Guided Pericardiocentesis for Tamponade',
      'Intra-Aortic Balloon Pump (IABP) Support',
    ],
    treatmentSlug: 'heart-failure',
  },
];

export const HeartAnatomyDiagram: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('coronary');
  const active = REGIONS.find((r) => r.id === activeId) || REGIONS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* Anatomical Vector Plate */}
      <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-lg p-4 sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              Interactive Clinical Reference
            </span>
            <h3 className="text-sm font-semibold text-[#12263A]">
              Anatomical Heart & Interventional Targets
            </h3>
          </div>
          <span className="text-[11px] text-slate-500">Select a point to inspect</span>
        </div>

        <svg
          viewBox="0 0 430 340"
          className="w-full h-auto max-h-[410px] select-none"
          role="img"
          aria-label="Interactive anatomical diagram of the human heart showing coronary arteries, valves, conduction system, septum, aorta, and ventricles"
        >
          <defs>
            <linearGradient id="myoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D97078" />
              <stop offset="55%" stopColor="#B83B48" />
              <stop offset="100%" stopColor="#8B2330" />
            </linearGradient>
            <linearGradient id="aortaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C84652" />
              <stop offset="100%" stopColor="#9E2A37" />
            </linearGradient>
            <linearGradient id="veinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4B79A1" />
              <stop offset="100%" stopColor="#2E5477" />
            </linearGradient>
            <linearGradient id="pulmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5E8BB5" />
              <stop offset="100%" stopColor="#3B668E" />
            </linearGradient>
          </defs>

          {/* Subtle anatomical grid lines */}
          <line x1="16" y1="322" x2="414" y2="322" stroke="#E2E8F0" strokeWidth="1" />

          {/* Superior & Inferior Vena Cava (Venous Blue) */}
          <path
            d="M126 42 L126 128 C126 140 134 152 146 164 L146 286 L124 286 L124 196 C112 180 104 162 104 136 L104 42 Z"
            fill="url(#veinGrad)"
            stroke="#1E3A5F"
            strokeWidth="1.2"
          />

          {/* Aortic Arch + Descending Aorta + Supra-aortic branches */}
          <path
            d="M164 132 C160 88 164 56 188 48 C216 40 236 68 230 108 L216 110 C216 80 206 66 190 68 C178 70 176 92 180 132 Z"
            fill="url(#aortaGrad)"
            stroke="#7F1D1D"
            strokeWidth="1.2"
          />
          {/* Aortic Arch Top Branches */}
          <path d="M174 52 L168 24 L177 22 L183 49 Z" fill="url(#aortaGrad)" stroke="#7F1D1D" strokeWidth="1" />
          <path d="M190 48 L190 20 L199 20 L199 48 Z" fill="url(#aortaGrad)" stroke="#7F1D1D" strokeWidth="1" />
          <path d="M206 51 L214 25 L222 28 L214 55 Z" fill="url(#aortaGrad)" stroke="#7F1D1D" strokeWidth="1" />

          {/* Main Heart Ventricular Silhouette */}
          <path
            d="M132 134 C104 148 94 188 106 226 C120 270 164 304 202 312 C226 316 248 296 258 264 C268 228 260 176 238 148 C222 128 192 120 164 126 Z"
            fill="url(#myoGrad)"
            stroke="#6E1924"
            strokeWidth="1.6"
          />

          {/* Left Atrium Auricle Hint */}
          <path
            d="M214 132 C234 126 250 136 252 154 C242 158 228 156 218 148 Z"
            fill="#A93441"
            stroke="#6E1924"
            strokeWidth="1.1"
          />

          {/* Pulmonary Artery Trunk */}
          <path
            d="M172 150 C172 118 188 94 222 92 L252 92 L252 108 L224 108 C202 108 194 126 194 152 Z"
            fill="url(#pulmGrad)"
            stroke="#1E3A5F"
            strokeWidth="1.2"
          />
          <path
            d="M192 106 L150 96 L154 83 L198 94 Z"
            fill="url(#pulmGrad)"
            stroke="#1E3A5F"
            strokeWidth="1.1"
          />

          {/* Internal Chamber & Septum Cutaway Guides (subtle translucent lines) */}
          <path
            d="M180 170 C182 204 188 242 198 286"
            stroke="#FCA5A5"
            strokeWidth="2.2"
            strokeDasharray="4 3"
            opacity="0.7"
          />
          <path
            d="M126 178 C150 174 172 174 234 176"
            stroke="#FECACA"
            strokeWidth="1.3"
            opacity="0.65"
          />

          {/* SA / AV Node Conduction Fibers */}
          <circle cx="136" cy="148" r="4" fill="#FDE047" stroke="#854D0E" strokeWidth="1" />
          <circle cx="156" cy="172" r="3.5" fill="#FDE047" stroke="#854D0E" strokeWidth="1" />
          <path
            d="M136 148 Q148 160 156 172 Q178 208 192 270"
            stroke="#FEF08A"
            strokeWidth="1.3"
            strokeDasharray="2.5 2.5"
            fill="none"
            opacity="0.85"
          />

          {/* Coronary Arteries (LAD, LCx & RCA) */}
          <path
            d="M188 158 C206 176 218 206 220 248 C222 268 214 286 206 298"
            stroke="#EF4444"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M188 158 C206 176 218 206 220 248 C222 268 214 286 206 298"
            stroke="#FEE2E2"
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
          />
          {/* Diagonal branch */}
          <path
            d="M210 198 C228 212 238 228 244 246"
            stroke="#FEE2E2"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Right Coronary Artery */}
          <path
            d="M168 162 C146 184 134 218 142 252 C148 272 162 288 176 296"
            stroke="#FEE2E2"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />

          {/* Interactive Anatomical Pins & Leader Lines */}
          {REGIONS.map((reg) => {
            const isActive = reg.id === active.id;
            const isRight = reg.labelX > 250;
            return (
              <g
                key={reg.id}
                className="cursor-pointer"
                onClick={() => setActiveId(reg.id)}
                onMouseEnter={() => setActiveId(reg.id)}
              >
                {/* Leader Line */}
                <polyline
                  points={`${reg.cx},${reg.cy} ${isRight ? reg.labelX - 8 : reg.labelX + 86},${reg.labelY + 11}`}
                  stroke={isActive ? '#A61B29' : '#94A3B8'}
                  strokeWidth={isActive ? '1.5' : '1'}
                  fill="none"
                />
                {/* Hotspot Dot */}
                <circle
                  cx={reg.cx}
                  cy={reg.cy}
                  r={isActive ? 7.5 : 5.5}
                  fill={isActive ? '#A61B29' : '#FFFFFF'}
                  stroke={isActive ? '#FFFFFF' : '#12263A'}
                  strokeWidth="2"
                />
                {/* Label Tag */}
                <rect
                  x={reg.labelX}
                  y={reg.labelY}
                  width="92"
                  height="22"
                  rx="4"
                  fill={isActive ? '#12263A' : '#FFFFFF'}
                  stroke={isActive ? '#12263A' : '#CBD5E1'}
                  strokeWidth="1"
                />
                <text
                  x={reg.labelX + 46}
                  y={reg.labelY + 14.5}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="600"
                  fill={isActive ? '#FFFFFF' : '#1E293B'}
                >
                  {reg.code} · {reg.anatomicalLabel.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#A61B29]" /> Oxygenated / Coronary
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3B668E]" /> Venous / Pulmonary
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EAB308]" /> Conduction Node
            </span>
          </div>
          <span>Click any numbered pin to inspect treatments</span>
        </div>
      </div>

      {/* Clinical Detail Panel */}
      <div className="lg:col-span-5 space-y-5">
        <div className="flex flex-wrap gap-1.5">
          {REGIONS.map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => setActiveId(reg.id)}
              className={`px-2.5 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer ${
                reg.id === active.id
                  ? 'bg-[#12263A] text-white border-[#12263A]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
            >
              {reg.code}. {reg.anatomicalLabel}
            </button>
          ))}
        </div>

        <div className="border border-slate-200 rounded-lg bg-white p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A61B29]">
                Region {active.code} • {active.anatomicalLabel}
              </div>
              <h3 className="text-xl font-semibold text-[#12263A] mt-1">{active.title}</h3>
            </div>
            {active.statNote && (
              <span className="px-2.5 py-1 rounded bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs font-semibold whitespace-nowrap">
                {active.statNote}
              </span>
            )}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{active.summary}</p>

          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Diagnostic & Interventional Care by Dr. Maske
            </div>
            <ul className="space-y-2">
              {active.procedures.map((proc) => (
                <li key={proc} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#1E4E79] shrink-0 mt-0.5" />
                  <span>{proc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <Link
              to={`/treatments/${active.treatmentSlug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A61B29] hover:text-[#7F1D1D]"
            >
              View clinical protocol & patient guide <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
