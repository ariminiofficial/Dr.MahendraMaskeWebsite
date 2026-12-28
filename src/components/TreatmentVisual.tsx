import React from 'react';
import { TreatmentCategory } from '../data/servicesAndTreatments';

interface TreatmentVisualProps {
  slug: string;
  category: TreatmentCategory;
  className?: string;
}

const BG_TINTS: Record<TreatmentCategory, { bg: string; grid: string; accent: string }> = {
  'Interventional Procedure': { bg: '#EDF6FA', grid: '#D8E7F0', accent: '#123B5D' },
  'Diagnostic Test': { bg: '#EAF8F7', grid: '#D1ECEA', accent: '#16A6A1' },
  'Cardiac Condition': { bg: '#FDF3F5', grid: '#F4DCE1', accent: '#E85D75' },
  'Symptom Care': { bg: '#F4F7FC', grid: '#DCE4F0', accent: '#123B5D' },
  'Preventive & Paediatric': { bg: '#ECF8F6', grid: '#D2ECE7', accent: '#118783' },
};

function renderArtwork(slug: string): React.ReactNode {
  switch (slug) {
    case 'heart-attack':
      return (
        <>
          <circle cx="160" cy="90" r="60" fill="#E85D75" opacity="0.1" />
          <circle cx="160" cy="90" r="44" fill="none" stroke="#E85D75" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
          <path d="M160 128s-36-21-36-47c0-13 10-22 21-22 7 0 13 4 15 10 2-6 8-10 15-10 11 0 21 9 21 22 0 26-36 47-36 47Z" fill="#123B5D" />
          <path d="M138 88c10-6 18 4 24-4 4-5 10-12 20-10" fill="none" stroke="#E85D75" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="162" cy="84" r="6" fill="#E85D75" />
          <path d="M110 92h14l6-14 7 26 7-18 5 6h54" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'angiography':
      return (
        <>
          <circle cx="160" cy="90" r="56" fill="#123B5D" opacity="0.06" />
          <path d="M160 130s-38-22-38-49c0-14 10-24 22-24 7 0 14 4 16 11 2-7 9-11 16-11 12 0 22 10 22 24 0 27-38 49-38 49Z" fill="none" stroke="#123B5D" strokeWidth="2.5" opacity="0.35" />
          <path d="M160 56v14c0 10-18 14-24 28m24-28c0 10 18 16 24 32m-24-18v34m-18-16l-10 12m36-10l12 10" fill="none" stroke="#16A6A1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="160" cy="56" r="5" fill="#123B5D" />
          <circle cx="136" cy="98" r="4" fill="#E85D75" />
          <circle cx="184" cy="102" r="4" fill="#16A6A1" />
          <circle cx="160" cy="118" r="4" fill="#16A6A1" />
        </>
      );

    case 'angioplasty':
      return (
        <>
          <rect x="64" y="64" width="192" height="52" rx="26" fill="#E85D75" opacity="0.2" />
          <path d="M64 74h192M64 106h192" stroke="#E85D75" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
          <rect x="112" y="77" width="96" height="26" rx="13" fill="#16A6A1" opacity="0.22" stroke="#123B5D" strokeWidth="2.2" />
          <path d="M122 77l16 26m-4-26l16 26m-4-26l16 26m-4-26l16 26m-4-26l16 26M138 77l-16 26m28-26l-16 26m28-26l-16 26m28-26l-16 26m28-26l-16 26" stroke="#123B5D" strokeWidth="1.8" opacity="0.7" />
          <path d="M84 90h20m112 0h20" stroke="#16A6A1" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M228 83l9 7-9 7" fill="none" stroke="#16A6A1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'pacemaker-implantation':
      return (
        <>
          <rect x="92" y="64" width="54" height="62" rx="16" fill="#123B5D" />
          <rect x="103" y="76" width="32" height="14" rx="5" fill="#16A6A1" opacity="0.85" />
          <circle cx="119" cy="108" r="5" fill="#FFFFFF" opacity="0.85" />
          <path d="M146 84h24c14 0 18-12 30-12 12 0 22 10 22 24 0 20-26 35-26 35s-14-8-22-18" fill="none" stroke="#16A6A1" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M196 131s-26-15-26-34c0-10 7-17 15-17 5 0 9 3 11 8 2-5 6-8 11-8 8 0 15 7 15 17 0 19-26 34-26 34Z" fill="#E85D75" />
          <path d="M146 98h18c10 0 14 10 28 10" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'icd-implantation':
      return (
        <>
          <path d="M126 52l30 12v34c0 22-14 34-30 42-16-8-30-20-30-42V64l30-12Z" fill="#123B5D" />
          <path d="M126 70l-10 22h11l-4 22 14-26h-11l5-18Z" fill="#16A6A1" />
          <path d="M156 78c18 0 26 10 38 10m-38 18c18 0 28-6 42-6m-42 18c14 0 24 8 36 4" fill="none" stroke="#16A6A1" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="204" cy="88" r="22" fill="#E85D75" opacity="0.18" stroke="#E85D75" strokeWidth="2.5" />
          <path d="M192 88h7l4-10 5 20 4-10h6" fill="none" stroke="#E85D75" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'pacemaker-insertion':
      return (
        <>
          <rect x="88" y="54" width="60" height="72" rx="12" fill="#FFFFFF" stroke="#123B5D" strokeWidth="3" />
          <rect x="98" y="64" width="40" height="24" rx="5" fill="#123B5D" />
          <path d="M102 76h8l4-7 4 14 4-7h12" fill="none" stroke="#16A6A1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="107" cy="106" r="6" fill="#16A6A1" />
          <circle cx="129" cy="106" r="6" fill="#E85D75" />
          <path d="M148 90c22 0 18-16 40-16" fill="none" stroke="#16A6A1" strokeWidth="3" strokeDasharray="5 4" strokeLinecap="round" />
          <path d="M210 120s-24-14-24-31c0-9 6-15 14-15 5 0 8 3 10 7 2-4 5-7 10-7 8 0 14 6 14 15 0 17-24 31-24 31Z" fill="#E85D75" opacity="0.9" />
        </>
      );

    case 'balloon-valvuloplasty':
      return (
        <>
          <path d="M90 66c32 22 44 22 44 24s-12 2-44 24" fill="none" stroke="#123B5D" strokeWidth="5" strokeLinecap="round" />
          <path d="M230 66c-32 22-44 22-44 24s12 2 44 24" fill="none" stroke="#123B5D" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="160" cy="90" rx="28" ry="40" fill="#16A6A1" opacity="0.24" stroke="#16A6A1" strokeWidth="3" />
          <line x1="160" y1="32" x2="160" y2="148" stroke="#123B5D" strokeWidth="3" strokeLinecap="round" />
          <path d="M126 90h-16m74 0h16" stroke="#E85D75" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M115 84l-6 6 6 6m90-12l6 6-6 6" fill="none" stroke="#E85D75" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'device-closure':
      return (
        <>
          <path d="M104 42v36m0 24v36M216 42v36m0 24v36" stroke="#123B5D" strokeWidth="10" strokeLinecap="round" opacity="0.25" />
          <line x1="112" y1="68" x2="208" y2="68" stroke="#123B5D" strokeWidth="6" strokeLinecap="round" />
          <line x1="112" y1="112" x2="208" y2="112" stroke="#123B5D" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="160" cy="70" rx="34" ry="12" fill="#16A6A1" />
          <rect x="150" y="70" width="20" height="40" rx="6" fill="#118783" />
          <ellipse cx="160" cy="110" rx="34" ry="12" fill="#16A6A1" />
          <path d="M138 70h44M138 110h44" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" opacity="0.85" />
        </>
      );

    case 'cardiac-catheterization':
      return (
        <>
          <rect x="86" y="48" width="148" height="84" rx="18" fill="#FFFFFF" stroke="#123B5D" strokeWidth="2.5" />
          <path d="M102 102c16-32 24 12 40-18s24 14 40-16 20 12 36-8" fill="none" stroke="#16A6A1" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M102 114c16-14 26 8 44-8s24 10 40-6 18 6 32-4" fill="none" stroke="#E85D75" strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />
          <circle cx="142" cy="84" r="5" fill="#123B5D" />
          <circle cx="182" cy="68" r="5" fill="#16A6A1" />
          <circle cx="218" cy="60" r="5" fill="#E85D75" />
        </>
      );

    case 'peripheral-arterial-disease':
      return (
        <>
          <path d="M160 36v32m0 0c-22 10-34 32-38 76m38-76c22 10 34 32 38 76" fill="none" stroke="#123B5D" strokeWidth="6" strokeLinecap="round" />
          <path d="M160 36v32m0 0c-22 10-34 32-38 76m38-76c22 10 34 32 38 76" fill="none" stroke="#16A6A1" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M132 100l-14 14m68-14l14 14" stroke="#E85D75" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="128" cy="108" r="8" fill="#E85D75" opacity="0.25" stroke="#E85D75" strokeWidth="2" />
          <circle cx="160" cy="68" r="6" fill="#16A6A1" />
        </>
      );

    case 'pericardiocentesis-iabp':
      return (
        <>
          <path d="M160 132s-42-24-42-52c0-15 11-26 24-26 8 0 15 4 18 11 3-7 10-11 18-11 13 0 24 11 24 26 0 28-42 52-42 52Z" fill="#16A6A1" opacity="0.2" stroke="#16A6A1" strokeWidth="3" />
          <path d="M160 120s-30-17-30-38c0-11 8-19 17-19 6 0 11 3 13 9 2-6 7-9 13-9 9 0 17 8 17 19 0 21-30 38-30 38Z" fill="#123B5D" />
          <line x1="214" y1="48" x2="178" y2="90" stroke="#E85D75" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="218" cy="44" r="7" fill="#FFFFFF" stroke="#E85D75" strokeWidth="3" />
          <circle cx="144" cy="106" r="4" fill="#16A6A1" />
          <circle cx="176" cy="106" r="4" fill="#16A6A1" />
        </>
      );

    case 'echocardiogram':
      return (
        <>
          <path d="M108 118a62 62 0 0 1 104 0" fill="#16A6A1" opacity="0.16" />
          <path d="M122 110a44 44 0 0 1 76 0" fill="none" stroke="#16A6A1" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M136 102a26 26 0 0 1 48 0" fill="none" stroke="#123B5D" strokeWidth="3" strokeLinecap="round" />
          <path d="M148 56c0-8 24-8 24 0l-6 18h-12l-6-18Z" fill="#123B5D" />
          <line x1="160" y1="36" x2="160" y2="50" stroke="#123B5D" strokeWidth="4" strokeLinecap="round" />
          <path d="M160 128s-16-9-16-20c0-6 4-10 9-10 3 0 6 2 7 5 1-3 4-5 7-5 5 0 9 4 9 10 0 11-16 20-16 20Z" fill="#E85D75" />
        </>
      );

    case 'electrocardiogram-ecg':
      return (
        <>
          <rect x="68" y="48" width="184" height="84" rx="16" fill="#FFFFFF" stroke="#DCE6EE" strokeWidth="2.5" />
          <path d="M68 74h184M68 90h184M68 106h184M114 48v84M160 48v84M206 48v84" stroke="#E6F2F4" strokeWidth="1.5" />
          <path d="M80 94h28l10-14 10 28 12-44 12 60 12-30h22l10-10 10 10h34" fill="none" stroke="#16A6A1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'stress-testing':
      return (
        <>
          <path d="M90 124l120-26" stroke="#123B5D" strokeWidth="8" strokeLinecap="round" />
          <circle cx="94" cy="126" r="7" fill="#16A6A1" />
          <circle cx="206" cy="100" r="7" fill="#16A6A1" />
          <circle cx="152" cy="54" r="9" fill="#123B5D" />
          <path d="M150 66l-10 26 22 14m-18-24l24-6m-28 16l-18 16" fill="none" stroke="#123B5D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M204 54s-12-7-12-16c0-5 3-8 7-8 2 0 4 1 5 4 1-3 3-4 5-4 4 0 7 3 7 8 0 9-12 16-12 16Z" fill="#E85D75" />
          <path d="M188 68h9l4-8 4 14 4-6h9" fill="none" stroke="#16A6A1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'holter-monitoring':
      return (
        <>
          <rect x="118" y="42" width="84" height="96" rx="16" fill="#123B5D" />
          <rect x="130" y="56" width="60" height="36" rx="6" fill="#E6F7F6" />
          <path d="M134 74h10l5-10 5 18 5-12 4 4h12" fill="none" stroke="#16A6A1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="160" cy="112" r="10" fill="#16A6A1" />
          <path d="M118 68c-22-4-32 10-32 28s12 28 32 24M202 68c22-4 32 10 32 28s-12 28-32 24" fill="none" stroke="#16A6A1" strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" />
        </>
      );

    case 'high-blood-pressure':
      return (
        <>
          <circle cx="160" cy="96" r="46" fill="#FFFFFF" stroke="#123B5D" strokeWidth="4" />
          <path d="M126 106a36 36 0 0 1 72-12" fill="none" stroke="#16A6A1" strokeWidth="6" strokeLinecap="round" />
          <path d="M184 70a36 36 0 0 1 12 36" fill="none" stroke="#E85D75" strokeWidth="6" strokeLinecap="round" />
          <line x1="160" y1="96" x2="188" y2="70" stroke="#E85D75" strokeWidth="4" strokeLinecap="round" />
          <circle cx="160" cy="96" r="7" fill="#123B5D" />
          <path d="M226 54v28m-8-19l8-9 8 9" fill="none" stroke="#E85D75" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'high-blood-cholesterol':
      return (
        <>
          <circle cx="160" cy="90" r="46" fill="#E85D75" opacity="0.18" stroke="#E85D75" strokeWidth="6" />
          <path d="M118 90c14-14 32-12 46-4 14 8 28 12 42 0" fill="none" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" opacity="0.55" />
          <circle cx="136" cy="74" r="7" fill="#16A6A1" />
          <circle cx="164" cy="64" r="5" fill="#123B5D" />
          <circle cx="182" cy="80" r="6" fill="#16A6A1" />
          <circle cx="150" cy="112" r="8" fill="#E85D75" opacity="0.7" />
          <circle cx="176" cy="114" r="5" fill="#123B5D" />
        </>
      );

    case 'diabetes-heart-care':
      return (
        <>
          <path d="M126 50s-32 38-32 60c0 18 14 32 32 32s32-14 32-32c0-22-32-60-32-60Z" fill="#16A6A1" />
          <path d="M114 114a16 16 0 0 0 12 12" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <path d="M202 128s-30-18-30-38c0-11 8-19 17-19 6 0 11 3 13 9 2-6 7-9 13-9 9 0 17 8 17 19 0 20-30 38-30 38Z" fill="#E85D75" />
          <path d="M188 94h28m-14-14v28" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </>
      );

    case 'heart-failure':
      return (
        <>
          <path d="M160 132s-40-23-40-50c0-14 10-24 22-24 8 0 15 4 18 11 3-7 10-11 18-11 12 0 22 10 22 24 0 27-40 50-40 50Z" fill="#123B5D" />
          <path d="M134 94h52c-2 16-26 30-26 30s-24-14-26-30Z" fill="#16A6A1" opacity="0.7" />
          <path d="M134 94c10-6 18 4 26 0s16-6 26 0" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="96" cy="78" r="10" fill="#E85D75" opacity="0.2" stroke="#E85D75" strokeWidth="2.5" />
          <path d="M96 73v10m-5-5h10" stroke="#E85D75" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'heart-valve-disease':
      return (
        <>
          <circle cx="160" cy="90" r="46" fill="#FFFFFF" stroke="#123B5D" strokeWidth="5" />
          <path d="M160 44c12 24 12 68 0 92M114 90c24-12 68-12 92 0" fill="none" stroke="#E85D75" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          <path d="M138 66c8 14 22 24 22 24s14-10 22-24" fill="#16A6A1" opacity="0.35" stroke="#16A6A1" strokeWidth="3" strokeLinecap="round" />
          <circle cx="160" cy="90" r="8" fill="#123B5D" />
        </>
      );

    case 'arrhythmia':
      return (
        <>
          <rect x="68" y="48" width="184" height="84" rx="16" fill="#123B5D" />
          <path d="M84 96h16l7-20 8 40 9-36 9 28 7-12h14l7-26 9 50 9-24h14l8-16 8 16h24" fill="none" stroke="#16A6A1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="162" cy="70" r="5" fill="#E85D75" />
        </>
      );

    case 'coronary-artery-disease':
      return (
        <>
          <path d="M74 66h172M74 114h172" stroke="#123B5D" strokeWidth="6" strokeLinecap="round" />
          <path d="M116 66c18 18 70 18 88 0M116 114c18-18 70-18 88 0" fill="#E85D75" opacity="0.4" stroke="#E85D75" strokeWidth="3" />
          <circle cx="96" cy="90" r="5" fill="#E85D75" />
          <circle cx="122" cy="90" r="4" fill="#E85D75" />
          <circle cx="160" cy="90" r="5" fill="#16A6A1" />
          <circle cx="204" cy="90" r="4" fill="#E85D75" />
          <circle cx="226" cy="90" r="5" fill="#E85D75" />
        </>
      );

    case 'low-blood-pressure':
      return (
        <>
          <circle cx="160" cy="90" r="46" fill="#FFFFFF" stroke="#123B5D" strokeWidth="4" />
          <path d="M126 106a36 36 0 0 1 72-12" fill="none" stroke="#16A6A1" strokeWidth="6" strokeLinecap="round" />
          <line x1="160" y1="90" x2="128" y2="104" stroke="#123B5D" strokeWidth="4" strokeLinecap="round" />
          <circle cx="160" cy="90" r="7" fill="#16A6A1" />
          <path d="M226 112V84m-8 19l8 9 8-9" fill="none" stroke="#16A6A1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'fainting-spells-syncope':
      return (
        <>
          <circle cx="160" cy="84" r="36" fill="#16A6A1" opacity="0.14" />
          <path d="M160 50c20 0 34 14 34 34s-14 34-34 34" fill="none" stroke="#123B5D" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M160 62c12 0 22 10 22 22s-10 22-22 22" fill="none" stroke="#16A6A1" strokeWidth="3" strokeLinecap="round" />
          <path d="M160 118c-20 0-34-14-34-34s14-34 34-34" fill="none" stroke="#E85D75" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
          <path d="M148 84l12-10-4 14 14-4-12 16" fill="none" stroke="#123B5D" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'chest-pain':
      return (
        <>
          <path d="M128 134v-28c0-18 14-32 32-32s32 14 32 32v28" fill="#123B5D" opacity="0.12" stroke="#123B5D" strokeWidth="3" />
          <circle cx="160" cy="54" r="14" fill="#123B5D" />
          <circle cx="160" cy="96" r="24" fill="#E85D75" opacity="0.2" />
          <circle cx="160" cy="96" r="14" fill="#E85D75" />
          <path d="M124 88l12 4m60-4l-12 4m-54 18l10-6m48 6l-10-6" stroke="#E85D75" strokeWidth="3" strokeLinecap="round" />
        </>
      );

    case 'shortness-of-breath':
      return (
        <>
          <path d="M160 44v40m0 0c-12-8-38-6-42 22-3 22 14 30 30 22 8-4 10-16 12-44Zm0 0c12-8 38-6 42 22 3 22-14 30-30 22-8-4-10-16-12-44Z" fill="#16A6A1" opacity="0.22" stroke="#123B5D" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M140 94c-6 4-10 12-10 20m50-20c6 4 10 12 10 20" fill="none" stroke="#16A6A1" strokeWidth="3" strokeLinecap="round" />
          <path d="M84 82h20m112 0h20M90 96h12m116 0h12" stroke="#E85D75" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );

    case 'swollen-feet-ankles':
      return (
        <>
          <path d="M142 46v54c0 12-18 18-18 30 0 8 8 12 22 12h44c8 0 12-4 12-10 0-8-10-12-24-16-8-2-12-8-12-18V46" fill="#123B5D" opacity="0.14" stroke="#123B5D" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="154" cy="108" rx="22" ry="12" fill="#16A6A1" opacity="0.35" stroke="#16A6A1" strokeWidth="2.5" />
          <path d="M126 118c-8-4-12-12-10-20m72 16c6-4 10-10 10-18" fill="none" stroke="#E85D75" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );

    case 'arm-pain-numbness':
      return (
        <>
          <path d="M108 58c16-10 38-8 50 12l24 44c6 12-4 26-18 22l-24-8" fill="none" stroke="#123B5D" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity="0.2" />
          <path d="M108 58c16-10 38-8 50 12l24 44" fill="none" stroke="#E85D75" strokeWidth="4" strokeDasharray="6 5" strokeLinecap="round" />
          <circle cx="108" cy="58" r="10" fill="#E85D75" />
          <circle cx="158" cy="70" r="8" fill="#16A6A1" />
          <circle cx="182" cy="114" r="8" fill="#123B5D" />
          <path d="M196 98c10 4 14 14 10 24m-2-36c16 6 22 20 18 36" fill="none" stroke="#E85D75" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'preventive-cardiology':
      return (
        <>
          <path d="M160 40l46 18v38c0 28-20 44-46 54-26-10-46-26-46-54V58l46-18Z" fill="#16A6A1" opacity="0.18" stroke="#16A6A1" strokeWidth="3.5" />
          <path d="M160 116s-22-13-22-28c0-8 6-14 13-14 4 0 8 2 9 6 1-4 5-6 9-6 7 0 13 6 13 14 0 15-22 28-22 28Z" fill="#123B5D" />
          <path d="M150 92l7 7 15-15" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'pediatric-congenital-heart-disease':
      return (
        <>
          <path d="M148 128s-36-21-36-46c0-13 9-22 20-22 7 0 13 4 16 10 3-6 9-10 16-10 11 0 20 9 20 22 0 25-36 46-36 46Z" fill="#123B5D" />
          <path d="M188 118s-20-12-20-25c0-7 5-12 11-12 4 0 7 2 9 6 2-4 5-6 9-6 6 0 11 5 11 12 0 13-20 25-20 25Z" fill="#E85D75" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="136" cy="76" r="4" fill="#16A6A1" />
        </>
      );

    case 'pulmonary-hypertension-embolism':
      return (
        <>
          <path d="M160 44v40m0 0c-12-8-38-6-42 22-3 22 14 30 30 22 8-4 10-16 12-44Zm0 0c12-8 38-6 42 22 3 22-14 30-30 22-8-4-10-16-12-44Z" fill="#123B5D" opacity="0.14" stroke="#123B5D" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M160 88c-16 0-22 12-28 24m28-24c16 0 22 12 28 24" fill="none" stroke="#16A6A1" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="138" cy="100" r="8" fill="#E85D75" />
          <circle cx="182" cy="100" r="6" fill="#E85D75" opacity="0.7" />
          <path d="M126 100h24" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    default:
      return (
        <path
          d="M160 128s-36-21-36-47c0-13 10-22 21-22 7 0 13 4 15 10 2-6 8-10 15-10 11 0 21 9 21 22 0 26-36 47-36 47Z"
          fill="#16A6A1"
        />
      );
  }
}

export const TreatmentVisual: React.FC<TreatmentVisualProps> = ({
  slug,
  category,
  className = '',
}) => {
  const tint = BG_TINTS[category];
  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden flex items-center justify-center ${className}`}
      style={{ backgroundColor: tint.bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full transition-transform duration-300 group-hover:scale-105"
        role="presentation"
      >
        <defs>
          <pattern id={`grid-${slug}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill={tint.grid} />
          </pattern>
        </defs>
        <rect width="320" height="180" fill={`url(#grid-${slug})`} opacity="0.7" />
        {renderArtwork(slug)}
      </svg>
    </div>
  );
};
