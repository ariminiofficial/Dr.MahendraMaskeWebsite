import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  HeartPulse,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

interface HeartCheckupPlannerProps {
  onOpenAppointment: (preselectedService?: string) => void;
}

type AgeGroup = 'under-40' | '40-60' | '60-plus' | 'child-fetal';
type ConcernType =
  | 'preventive'
  | 'chest-exertion'
  | 'bp-diabetes'
  | 'palpitations'
  | 'paediatric-fetal';

const RISK_FACTORS = [
  { id: 'diabetes', label: 'Diabetes' },
  { id: 'hypertension', label: 'High BP' },
  { id: 'family', label: 'Family Heart History' },
  { id: 'cholesterol', label: 'High Cholesterol / Stress' },
  { id: 'emergency-now', label: 'Severe Chest Pain / Fainting Right Now' },
] as const;

const PREP_ITEMS = [
  {
    id: 'reports',
    label: 'Previous ECG, 2D Echo, or Angiography reports / CDs',
    tip: 'Helps Dr. Maske compare baseline heart function and prior findings.',
  },
  {
    id: 'meds',
    label: 'Current list or strip photo of all BP, Diabetes & Heart tablets',
    tip: 'Avoids duplicate prescriptions and identifies drug interactions.',
  },
  {
    id: 'labs',
    label: 'Recent blood sugar, HbA1c, lipid profile & kidney (creatinine) tests',
    tip: 'Essential for comprehensive cardiac risk assessment.',
  },
  {
    id: 'tmt-attire',
    label: 'Comfortable walking shoes & light attire (if TMT stress test is planned)',
    tip: 'Avoid heavy meals or caffeine 2–3 hours prior to a Treadmill Test.',
  },
  {
    id: 'id-records',
    label: 'Prior hospital discharge summary (for post-stent or valve follow-up)',
    tip: 'Ensures accurate review of stent size, valve status, or pacemaker settings.',
  },
];

const PREP_STORAGE_KEY = 'infinity_visit_prep_v1';

export const HeartCheckupPlanner: React.FC<HeartCheckupPlannerProps> = ({ onOpenAppointment }) => {
  const [activeTab, setActiveTab] = useState<'planner' | 'checklist'>('planner');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('40-60');
  const [concern, setConcern] = useState<ConcernType>('preventive');
  const [selectedRisks, setSelectedRisks] = useState<string[]>(['hypertension']);

  const [checkedPrep, setCheckedPrep] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(PREP_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(PREP_STORAGE_KEY, JSON.stringify(checkedPrep));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedPrep]);

  const toggleRisk = (id: string) => {
    setSelectedRisks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const hasEmergencyFlag = selectedRisks.includes('emergency-now');

  const recommendation = useMemo(() => {
    if (ageGroup === 'child-fetal' || concern === 'paediatric-fetal') {
      return {
        title: 'Paediatric & Fetal Echocardiography Evaluation',
        serviceValue: '2D / 3D / Paediatric / Fetal Echocardiography',
        summary:
          'Dedicated non-invasive structural heart imaging for infants, children, or expectant mothers (18–24 weeks fetal echo) with specialist consultation.',
        tests: [
          { name: 'Paediatric / Fetal 2D Echo', slug: 'echocardiogram' },
          { name: 'Congenital Heart Screening (ASD/VSD/PDA)', slug: 'pediatric-congenital-heart-disease' },
          { name: 'Device Closure Assessment', slug: 'device-closure' },
        ],
      };
    }

    if (concern === 'chest-exertion') {
      return {
        title: 'Coronary Ischemia & Stress Evaluation Workup',
        serviceValue: 'Treadmill Stress Test (TMT) / DSE',
        summary:
          'Comprehensive outpatient evaluation for exertional chest tightness or breathlessness combining resting ECG, 2D Echo, and stress testing as advised.',
        tests: [
          { name: '12-Lead ECG', slug: 'electrocardiogram-ecg' },
          { name: '2D / 3D Echocardiography', slug: 'echocardiogram' },
          { name: 'Treadmill Stress Test (TMT) / DSE', slug: 'stress-testing' },
        ],
      };
    }

    if (concern === 'palpitations') {
      return {
        title: 'Heart Rhythm & Syncope Diagnostic Workup',
        serviceValue: 'Holter Monitoring',
        summary:
          'Evaluates skipping beats, fast pulse, or fainting episodes using ECG, structural 2D Echo, and continuous 24-hour Holter rhythm recording.',
        tests: [
          { name: '12-Lead ECG', slug: 'electrocardiogram-ecg' },
          { name: '24-Hour Holter Monitoring', slug: 'holter-monitoring' },
          { name: '2D Echo & Valve Check', slug: 'echocardiogram' },
        ],
      };
    }

    if (concern === 'bp-diabetes' || selectedRisks.includes('diabetes') || selectedRisks.includes('hypertension')) {
      return {
        title: 'Cardio-Metabolic & Hypertension Heart Screening',
        serviceValue: 'Hypertension / Diabetes / Cholesterol Management',
        summary:
          'Tailored dual Physician + Cardiologist evaluation integrating blood pressure control, diabetic silent-ischemia screening, and lipid protection.',
        tests: [
          { name: 'Cardiology + Physician OPD', slug: 'high-blood-pressure' },
          { name: '12-Lead ECG & 2D Echo', slug: 'echocardiogram' },
          { name: 'Diabetic Heart Risk Screening', slug: 'diabetes-heart-care' },
        ],
      };
    }

    return {
      title:
        ageGroup === '60-plus'
          ? 'Senior Comprehensive Cardiac Screening'
          : 'Preventive Adult Heart Check-Up',
      serviceValue: 'ECG & Cardiac Risk Check-Up',
      summary:
        'Baseline cardiovascular risk stratification including blood pressure, ECG, Echocardiography, and lifestyle/medication guidance at Infinity Clinics.',
      tests: [
        { name: '12-Lead ECG Screening', slug: 'electrocardiogram-ecg' },
        { name: '2D Echocardiography', slug: 'echocardiogram' },
        { name: 'Preventive Cardiac Consultation', slug: 'preventive-cardiology' },
      ],
    };
  }, [ageGroup, concern, selectedRisks]);

  const completedPrepCount = PREP_ITEMS.filter((item) => checkedPrep[item.id]).length;

  return (
    <section className="py-16 lg:py-22 bg-[#F4F9FC]/65 border-y border-[#DCE6EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#118783] text-xs font-bold uppercase tracking-wider border border-[#CBD8E2]">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Patient Tool
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#123B5D] mt-2.5">
              Interactive Heart Check-Up &amp; Visit Planner
            </h2>
            <p className="text-sm text-[#4E6274] mt-1.5 max-w-2xl">
              Explore which outpatient diagnostic tests may fit your consultation needs, or prepare
              your pre-visit checklist—all processed privately in your browser.
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-[#DCE6EE] self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('planner')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'planner'
                  ? 'bg-[#123B5D] text-white shadow-xs'
                  : 'text-[#4E6274] hover:text-[#123B5D]'
              }`}
            >
              <HeartPulse className="w-4 h-4" /> Check-Up Finder
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('checklist')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'checklist'
                  ? 'bg-[#123B5D] text-white shadow-xs'
                  : 'text-[#4E6274] hover:text-[#123B5D]'
              }`}
            >
              <ClipboardCheck className="w-4 h-4" /> Visit Checklist ({completedPrepCount}/
              {PREP_ITEMS.length})
            </button>
          </div>
        </div>

        {activeTab === 'planner' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Interactive Controls */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#DCE6EE] p-6 sm:p-8 space-y-6 shadow-sm">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#118783] mb-2.5">
                  1. Select Patient Age Group
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'under-40', label: 'Adult < 40 yrs' },
                    { id: '40-60', label: 'Adult 40–60 yrs' },
                    { id: '60-plus', label: 'Senior 60+ yrs' },
                    { id: 'child-fetal', label: 'Child / Pregnancy' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAgeGroup(item.id as AgeGroup)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        ageGroup === item.id
                          ? 'bg-[#123B5D] text-white border-[#123B5D]'
                          : 'bg-[#F4F9FC]/50 text-[#123B5D] border-[#DCE6EE] hover:border-[#16A6A1]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#118783] mb-2.5">
                  2. Primary Consultation Purpose
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { id: 'preventive', label: 'Routine Preventive Heart Check' },
                    { id: 'chest-exertion', label: 'Chest Tightness / Breathlessness' },
                    { id: 'bp-diabetes', label: 'High BP, Diabetes or Cholesterol' },
                    { id: 'palpitations', label: 'Palpitations or Fainting Spells' },
                    { id: 'paediatric-fetal', label: 'Paediatric or Fetal Heart Echo' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setConcern(item.id as ConcernType)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer ${
                        concern === item.id
                          ? 'bg-[#16A6A1] text-white border-[#16A6A1]'
                          : 'bg-[#F4F9FC]/50 text-[#123B5D] border-[#DCE6EE] hover:border-[#16A6A1]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#118783] mb-2.5">
                  3. Additional Risk Factors or Current Symptoms
                </div>
                <div className="flex flex-wrap gap-2">
                  {RISK_FACTORS.map((rf) => {
                    const active = selectedRisks.includes(rf.id);
                    const isEmergency = rf.id === 'emergency-now';
                    return (
                      <button
                        key={rf.id}
                        type="button"
                        onClick={() => toggleRisk(rf.id)}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? isEmergency
                              ? 'bg-rose-600 text-white border-rose-600'
                              : 'bg-[#123B5D] text-white border-[#123B5D]'
                            : isEmergency
                              ? 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
                              : 'bg-white text-[#4E6274] border-[#DCE6EE] hover:border-[#16A6A1]'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {rf.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Output Panel */}
            <div className="lg:col-span-5 flex">
              {hasEmergencyFlag ? (
                <div className="w-full rounded-3xl bg-rose-950 text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl border border-rose-700">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold uppercase tracking-wider">
                      <AlertTriangle className="w-4 h-4" /> Immediate Emergency Action
                    </div>
                    <h3 className="font-display text-2xl font-bold">
                      Seek Emergency Hospital Care Immediately
                    </h3>
                    <p className="text-sm text-rose-100 leading-relaxed">
                      Severe ongoing chest pain, radiating arm/jaw discomfort, profuse sweating, or
                      sudden fainting can indicate an acute cardiac emergency. Do not wait for a
                      routine OPD slot or online form.
                    </p>
                  </div>
                  <div className="space-y-3 pt-6">
                    <a
                      href="tel:108"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm"
                    >
                      Call National Ambulance (108)
                    </a>
                    <button
                      type="button"
                      onClick={() => toggleRisk('emergency-now')}
                      className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
                    >
                      Clear Emergency Flag
                    </button>
                  </div>
                </div>
              ) : (
                <div className="w-full rounded-3xl bg-[#123B5D] text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#16A6A1]">
                      <Activity className="w-4 h-4" /> Suggested Outpatient Plan
                    </div>
                    <h3 className="font-display text-2xl font-bold leading-snug">
                      {recommendation.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                      {recommendation.summary}
                    </p>

                    <div className="space-y-2 pt-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#7EE2DC]">
                        Commonly Advised Tests &amp; Guides
                      </div>
                      {recommendation.tests.map((test) => (
                        <Link
                          key={test.name}
                          to={`/treatments/${test.slug}`}
                          className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A6A1]" />
                            {test.name}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#7EE2DC]" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 space-y-3">
                    <button
                      type="button"
                      onClick={() => onOpenAppointment(recommendation.serviceValue)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#16A6A1] hover:bg-[#118783] text-white font-semibold text-sm cursor-pointer shadow-lg shadow-[#16A6A1]/25"
                    >
                      <Calendar className="w-4 h-4" /> Book This Evaluation
                    </button>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      Educational guidance only—exact diagnostic tests are decided after Dr. Maske’s
                      clinical examination.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#DCE6EE] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[#123B5D]">
                  Pre-Visit Preparation Checklist (Saved on Your Device)
                </h3>
                <p className="text-xs text-[#4E6274] mt-1">
                  Tick off items as you pack for Infinity Clinics, Omkar Nagar, Manewada Ring Road.
                  Saved privately on your device.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-xs font-bold text-[#123B5D] bg-[#F4F9FC] px-3.5 py-2 rounded-full tabular-nums">
                  {completedPrepCount} of {PREP_ITEMS.length} Ready
                </div>
                {completedPrepCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedPrep({})}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4E6274] hover:text-[#123B5D] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                )}
              </div>
            </div>

            <div className="w-full h-2 rounded-full bg-[#F4F9FC] overflow-hidden">
              <div
                className="h-full bg-[#16A6A1] transition-all duration-300"
                style={{ width: `${(completedPrepCount / PREP_ITEMS.length) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {PREP_ITEMS.map((item) => {
                const isChecked = !!checkedPrep[item.id];
                return (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-[#F4F9FC]/80 border-[#16A6A1]/50'
                        : 'bg-white border-[#DCE6EE] hover:border-[#16A6A1]/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() =>
                        setCheckedPrep((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="mt-1 rounded border-[#CBD8E2] text-[#16A6A1] focus:ring-[#16A6A1]"
                    />
                    <div>
                      <div
                        className={`text-sm font-semibold ${
                          isChecked ? 'text-[#123B5D] line-through opacity-75' : 'text-[#123B5D]'
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="text-xs text-[#4E6274] mt-0.5">{item.tip}</div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
