import { assetUrl } from '../utils/asset';

export interface ServicePillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  items: string[];
}

export interface ExpertiseItem {
  slug: string;
  title: string;
  metric?: string;
  summary: string;
  details: string[];
  linkedTreatmentSlug: string;
}

export type TreatmentCategory =
  | 'Interventional Procedure'
  | 'Diagnostic Test'
  | 'Cardiac Condition'
  | 'Symptom Care'
  | 'Preventive & Paediatric';

export interface TreatmentItem {
  slug: string;
  title: string;
  category: TreatmentCategory;
  shortDesc: string;
  overview: string;
  whenNeeded: string[];
  causesOrRisks: string[];
  procedureOrApproach: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'opd-diagnostics',
    title: 'Cardiology OPD & Diagnostics',
    subtitle: 'Comprehensive Outpatient Heart Evaluation',
    description:
      'Accurate, same-day cardiac screening and specialist consultations at Infinity Clinics, Omkar Nagar, Manewada Ring Road.',
    image: assetUrl('images/echo-diagnostics.jpg'),
    items: [
      'Senior Interventional Cardiologist & Physician OPD Consultation',
      '12-Lead ECG & Rhythm Screening',
      'Adult & Paediatric Echocardiography (2D Echo & Colour Doppler)',
      'Transesophageal Echo (TEE), 3D Echo & Fetal Echocardiography',
      'Treadmill Stress Test (TMT) & Dobutamine Stress Echo (DSE)',
      '24-Hour Holter Monitoring & BP Evaluation',
    ],
  },
  {
    id: 'interventional-cardiology',
    title: 'Interventional Cardiology',
    subtitle: 'Minimally Invasive Catheter-Based Procedures',
    description:
      'Over 10,000 coronary angioplasties, 300+ valvuloplasties, and 300+ permanent pacemakers performed with precision and safety.',
    image: assetUrl('images/cath-lab.jpg'),
    items: [
      'Coronary Angiography (Radial & Femoral Approach)',
      'Simple & Complex Coronary Angioplasty (Bifurcation & Left Main)',
      'Primary Angioplasty for Acute Heart Attack',
      'Permanent Pacemaker & ICD Implantation',
      'Mitral, Aortic & Pulmonary Balloon Valvuloplasty',
      'Congenital Device Closures (ASD, VSD & PDA) & Peripheral / Carotid Angioplasty',
    ],
  },
  {
    id: 'critical-emergency-care',
    title: 'Critical & Emergency Cardiac Care',
    subtitle: 'Intensivist Expertise & Acute Interventions',
    description:
      'Rapid stabilization and ICU management for acute cardiac emergencies, shock, tamponade, and life-threatening arrhythmias.',
    image: assetUrl('images/dr-mahendra-cathlab.jpg'),
    items: [
      'Acute Myocardial Infarction (Heart Attack) Emergency Stabilization',
      'Diagnostic & Therapeutic Pericardiocentesis for Cardiac Tamponade',
      'Temporary Pacemaker Insertion for Severe Heart Block',
      'Intra-Aortic Balloon Pump (IABP) Insertion & Hemodynamic Support',
      'Management of Heart Failure, Pulmonary Embolism & Pulmonary Hypertension',
      'Catheter-Directed Thrombolysis (CDT) & ICU Critical Monitoring',
    ],
  },
  {
    id: 'preventive-cardiology',
    title: 'Preventive Cardiology & Wellness',
    subtitle: 'Early Risk Detection & Metabolic Control',
    description:
      'Proactive management of blood pressure, cholesterol, diabetes, and lifestyle risks to prevent heart attacks before they occur.',
    image: assetUrl('images/tmt-stress-lab.jpg'),
    items: [
      'Comprehensive Preventive Heart Check-up Packages',
      'Hypertension (High BP) & Resistant BP Clinic',
      'Cholesterol & Lipid Disorder Management',
      'Diabetic Cardiovascular Risk Screening',
      'Personalized Cardiac Risk Stratification & Lifestyle Modification',
      'Smoking & Tobacco Cessation Support',
    ],
  },
  {
    id: 'rehabilitation-followup',
    title: 'Rehabilitation & Follow-Up Care',
    subtitle: 'Structured Recovery After Cardiac Events',
    description:
      'Long-term clinical guidance after angioplasty, stenting, valve procedures, or heart failure hospitalization.',
    image: assetUrl('images/dr-mahendra-patient.jpg'),
    items: [
      'Post-Heart Attack & Post-Angioplasty Recovery Plans',
      'Medication Optimization & Antiplatelet Monitoring',
      'Heart-Healthy Dietary & Safe Exercise Counseling',
      'Long-Term Pacemaker & Device Follow-Up Checks',
      'Family Counseling & Symptom Red-Flag Education',
    ],
  },
  {
    id: 'clinic-support',
    title: 'In-House Support Facilities',
    subtitle: 'Integrated Care Under One Roof',
    description:
      'Designed for elderly and cardiac patients with accessible, streamlined testing, reporting, and pharmacy convenience.',
    image: assetUrl('images/clinic-consultation.jpg'),
    items: [
      'In-House Pharmacy for Prescribed Cardiac Medications',
      'Blood Sugar, BP & Pathology Sample Coordination',
      'In-House X-Ray & Diagnostic Support',
      'Wheelchair-Accessible Entrance, Elevator, Seating & Restroom',
      'Digital Payments (UPI, Cards, Netbanking) & Cash Accepted',
      'Multilingual Consultation (English, Hindi, Marathi, Odia)',
    ],
  },
];

export const CORE_EXPERTISE: ExpertiseItem[] = [
  {
    slug: 'coronary-angiography',
    title: 'Coronary Angiography',
    metric: '10000+ Cases',
    summary:
      'High-definition contrast imaging via wrist (radial) or groin (femoral) access to map coronary artery blockages accurately.',
    details: [
      'Identifies exact location, severity, and anatomy of heart artery narrowings',
      'Minimally invasive 15–20 minute diagnostic procedure',
      'Guides medical therapy, angioplasty, or bypass decisions objectively',
    ],
    linkedTreatmentSlug: 'angiography',
  },
  {
    slug: 'coronary-angioplasty',
    title: 'Simple & Complex Coronary Angioplasty',
    metric: '10000+ Procedures',
    summary:
      'Balloon dilation and drug-eluting stent placement—including bifurcation lesions, multivessel disease, and left main interventions.',
    details: [
      'Primary emergency angioplasty during acute heart attacks',
      'Specialized experience in Central India bifurcation stenting techniques',
      'Rapid restoration of myocardial blood flow and faster recovery',
    ],
    linkedTreatmentSlug: 'angioplasty',
  },
  {
    slug: 'pacemaker-icd',
    title: 'Permanent Pacemaker & ICD Implantation',
    metric: '300+ Implants',
    summary:
      'Single-chamber, dual-chamber, and temporary pacemakers plus ICDs to protect patients from slow heart rates and sudden arrhythmias.',
    details: [
      'Treats complete heart block, sick sinus syndrome, and syncope',
      'Emergency temporary pacing for unstable bradycardia',
      'Long-term device programming and follow-up surveillance',
    ],
    linkedTreatmentSlug: 'pacemaker-implantation',
  },
  {
    slug: 'balloon-valvuloplasty',
    title: 'Balloon Valvuloplasty (Mitral, Aortic & Pulmonary)',
    metric: '300+ Procedures',
    summary:
      'Non-surgical catheter-based opening of narrowed heart valves—including Inoue balloon technique for mitral and pulmonary stenosis.',
    details: [
      'Relieves breathlessness without open-heart surgery',
      'Pre-procedure 2D/3D and TEE sizing for optimal safety',
      'Published clinical experience in adolescent and adult pulmonary valvuloplasty',
    ],
    linkedTreatmentSlug: 'balloon-valvuloplasty',
  },
  {
    slug: 'device-closures',
    title: 'Congenital Heart Disease Device Closures (ASD / VSD / PDA)',
    summary:
      'Transcatheter closure of congenital holes and shunts in children and adults without open-chest incisions.',
    details: [
      'Atrial Septal Defect (ASD), Ventricular Septal Defect (VSD), and Patent Ductus Arteriosus (PDA) closures',
      'Guided by Paediatric Echo and Transesophageal Echo (TEE)',
      'Minimal hospital stay and rapid return to normal activity',
    ],
    linkedTreatmentSlug: 'device-closure',
  },
  {
    slug: 'peripheral-interventions',
    title: 'Peripheral Vascular Interventions & CDT',
    summary:
      'Endovascular treatment for limb ischemia, carotid narrowing, and acute clot dissolution via catheter-directed thrombolysis.',
    details: [
      'Lower limb, upper limb, and carotid artery angioplasty & stenting',
      'Catheter-Directed Thrombolysis (CDT) for acute arterial or venous clots',
      'Relieves claudication pain and prevents limb-threatening ischemia',
    ],
    linkedTreatmentSlug: 'peripheral-arterial-disease',
  },
  {
    slug: 'emergency-cardiac-procedures',
    title: 'Critical Care & Emergency Cardiac Interventions',
    summary:
      'Life-saving bedside and cath-lab procedures for cardiac tamponade, cardiogenic shock, and acute heart failure.',
    details: [
      'Diagnostic and therapeutic pericardiocentesis for cardiac tamponade',
      'Intra-Aortic Balloon Pump (IABP) insertion in cardiogenic shock',
      'Central venous and arterial line hemodynamic monitoring in ICU',
    ],
    linkedTreatmentSlug: 'heart-attack',
  },
  {
    slug: 'advanced-echocardiography',
    title: 'Adult, Paediatric, 3D, TEE & Fetal Echocardiography',
    summary:
      'Complete spectrum of ultrasound heart imaging—from routine 2D Echo to prenatal Fetal Echo and stress testing.',
    details: [
      'Adult & Paediatric 2D Colour Doppler Echocardiography',
      'Transesophageal Echo (TEE) & 3D Echo for valve and clot precision',
      'Fetal Echo, Treadmill Stress Test (TMT), Dobutamine Stress Echo (DSE) & Holter',
    ],
    linkedTreatmentSlug: 'echocardiogram',
  },
];

function createTreatment(
  slug: string,
  title: string,
  category: TreatmentCategory,
  shortDesc: string,
  overview: string,
  whenNeeded: string[],
  causesOrRisks: string[],
  procedureOrApproach: string[],
  faqs: { q: string; a: string }[]
): TreatmentItem {
  return {
    slug,
    title,
    category,
    shortDesc,
    overview,
    whenNeeded,
    causesOrRisks,
    procedureOrApproach,
    faqs,
  };
}

export const TREATMENTS_LIST: TreatmentItem[] = [
  createTreatment(
    'heart-attack',
    'Heart Attack (Myocardial Infarction)',
    'Cardiac Condition',
    'Emergency diagnosis, primary angioplasty coordination, ICU stabilization, and post-infarction recovery care.',
    'A heart attack (acute myocardial infarction) occurs when blood flow to a portion of the heart muscle is suddenly blocked—most often by a blood clot forming over a ruptured cholesterol plaque. Immediate recognition, rapid ECG diagnosis, and timely restoration of coronary blood flow save heart muscle and life.',
    [
      'Crushing, squeezing, or heavy central chest pain lasting more than a few minutes',
      'Pain spreading to the left arm, both arms, jaw, neck, back, or upper stomach',
      'Cold sweating, sudden breathlessness, nausea, dizziness, or collapse',
      'Unexplained sudden weakness or breathlessness in diabetic or elderly individuals',
    ],
    [
      'High blood pressure, uncontrolled diabetes, and elevated LDL cholesterol',
      'Smoking or tobacco chewing',
      'Family history of premature heart disease',
      'Sedentary lifestyle, obesity, and severe chronic stress',
    ],
    [
      'Immediate 12-lead ECG, cardiac troponin testing, and bedside 2D Echocardiography',
      'Urgent antiplatelet and clot-stabilizing medical therapy',
      'Primary coronary angiography & angioplasty (stent placement) to reopen the blocked artery',
      'ICU monitoring, IABP support if cardiogenic shock occurs, and structured cardiac rehabilitation',
    ],
    [
      {
        q: 'What is the Golden Hour in a heart attack?',
        a: 'The first 60–90 minutes after symptom onset are critical. Restoring blood flow quickly minimizes permanent damage to the heart muscle.',
      },
      {
        q: 'Can a heart attack happen without severe chest pain?',
        a: 'Yes. Diabetic patients, women, and elderly adults may experience only breathlessness, cold sweats, jaw ache, or upper abdominal uneasiness.',
      },
    ]
  ),
  createTreatment(
    'angiography',
    'Coronary Angiography',
    'Interventional Procedure',
    'Precision X-ray contrast imaging of coronary arteries to detect heart blockages accurately.',
    'Coronary angiography is the gold-standard diagnostic procedure used to visualize the inside of the heart’s blood vessels (coronary arteries). Performed through a tiny puncture in the wrist (radial) or groin (femoral) under local anesthesia, it pinpoints exact blockages or narrowings so your cardiologist can recommend the safest treatment plan.',
    [
      'Suspected coronary artery disease or positive Treadmill Stress Test (TMT) / Dobutamine Stress Echo',
      'Recurrent angina (chest pain on walking or exertion)',
      'Acute heart attack or unstable angina',
      'Pre-operative cardiac evaluation before major valve or non-cardiac surgery',
    ],
    [
      'Atherosclerotic plaque buildup inside coronary arteries',
      'Coronary artery spasm or anomalous coronary anatomy',
      'Microvascular or multivessel narrowing in long-standing diabetes or hypertension',
    ],
    [
      'Performed awake under local anesthesia in a modern digital Cath Lab (typically 15–20 minutes)',
      'Thin flexible catheter guided smoothly via radial artery (wrist) or femoral artery',
      'Special contrast dye highlights blood flow across all coronary branches in real time',
      'Immediate, clear counseling with the patient and family on medical therapy vs. stenting vs. surgery',
    ],
    [
      {
        q: 'Is coronary angiography painful or risky?',
        a: 'It is minimally invasive and performed under local anesthesia; most patients feel only a mild pinprick at the wrist or groin and can walk within hours after radial angiography.',
      },
      {
        q: 'How many procedures has Dr. Maske performed?',
        a: 'Dr. Mahendra Maske has independently performed and assisted over 10,000 coronary angiographies and angioplasties.',
      },
    ]
  ),
  createTreatment(
    'angioplasty',
    'Coronary Angioplasty & Stenting',
    'Interventional Procedure',
    'Minimally invasive balloon & drug-eluting stent procedures—including complex bifurcation and left main cases.',
    'Coronary angioplasty (PCI) restores normal blood flow through narrowed or blocked coronary arteries without open-heart surgery. Using micro-catheters, guidewires, and modern drug-eluting stents, Dr. Mahendra Maske treats both routine single-vessel lesions and complex bifurcation or left main blockages.',
    [
      'Significant coronary artery blockage causing angina or reduced heart pumping',
      'Emergency primary angioplasty during an acute heart attack',
      'Complex bifurcation or multivessel blockages suitable for percutaneous stenting',
    ],
    [
      'Cholesterol and calcium plaque narrowing coronary blood flow',
      'Thrombus (clot) formation causing acute vessel occlusion',
      'In-stent restenosis or progressive atherosclerosis',
    ],
    [
      'Vascular access via radial (wrist) or femoral artery under local anesthesia',
      'Fine guidewire crosses the blockage; specialized balloon inflates to widen the artery',
      'Drug-eluting stent (DES) is deployed to keep the artery permanently open',
      'Post-procedure antiplatelet protocol, lifestyle coaching, and structured follow-up at Infinity Clinics',
    ],
    [
      {
        q: 'How long is recovery after angioplasty?',
        a: 'Most elective angioplasty patients return home within 24–48 hours and resume light daily activities within a week under medical supervision.',
      },
      {
        q: 'Do I need to continue medicines after a stent?',
        a: 'Yes. Dual antiplatelet medicines and cholesterol/BP medications are essential to keep the stent open and prevent future blockages.',
      },
    ]
  ),
  createTreatment(
    'pacemaker-implantation',
    'Pacemaker Implantation',
    'Interventional Procedure',
    'Permanent and temporary pacemaker implantation for slow heart rate, heart block, and fainting spells.',
    'A permanent pacemaker is a small electronic device implanted beneath the skin near the collarbone to monitor the heart’s rhythm and deliver gentle electrical impulses whenever the heart beats too slowly or pauses. Dr. Mahendra Maske has performed over 300 permanent pacemaker implantations as well as emergency temporary pacing.',
    [
      'Complete Heart Block or high-degree AV block',
      'Sick Sinus Syndrome causing symptomatic bradycardia (slow pulse)',
      'Recurrent dizziness, near-fainting, or syncope due to pauses in heartbeat',
      'Emergency temporary pacemaker support during acute heart attack or severe bradycardia',
    ],
    [
      'Age-related degeneration of the heart’s electrical conduction system',
      'Ischemic damage to conduction pathways following a heart attack',
      'Drug-induced or metabolic conduction blocks',
    ],
    [
      'Pre-implant ECG, 24-hour Holter monitoring, and 2D Echo assessment',
      'Implantation performed under local anesthesia using fluoroscopic guidance',
      'Selection of single-chamber or dual-chamber pacemaker tailored to patient rhythm needs',
      'Regular pacemaker interrogation and battery/lead monitoring during OPD follow-ups',
    ],
    [
      {
        q: 'Can patients live a normal life with a pacemaker?',
        a: 'Yes. Once healed, patients resume normal walking, travel, and daily routines while following simple precautions around strong magnetic fields.',
      },
    ]
  ),
  createTreatment(
    'icd-implantation',
    'ICD & CRT Device Therapy',
    'Interventional Procedure',
    'Implantable Cardioverter Defibrillator (ICD) and resynchronization therapy for high-risk arrhythmias and heart failure.',
    'An Implantable Cardioverter Defibrillator (ICD) continuously watches heart rhythm and delivers lifesaving pacing or shock therapy if dangerous rapid rhythms (ventricular tachycardia or fibrillation) occur. Cardiac Resynchronization Therapy (CRT) helps weakened hearts pump in coordinated timing.',
    [
      'Survivors of sudden cardiac arrest or sustained ventricular arrhythmias',
      'Severe left ventricular dysfunction (low ejection fraction) at risk of sudden cardiac death',
      'Heart failure patients with electrical dyssynchrony needing CRT optimization',
    ],
    [
      'Prior myocardial infarction scar tissue triggering ventricular arrhythmias',
      'Dilated or ischemic cardiomyopathy with low pumping function',
      'Inherited arrhythmia syndromes',
    ],
    [
      'Comprehensive Echo, ECG, Holter, and ischemic workup',
      'Targeted device selection (Single/Dual ICD or CRT-D/CRT-P)',
      'Post-implant telemetry optimization and ongoing heart failure guideline therapy',
    ],
    [
      {
        q: 'How is an ICD different from a pacemaker?',
        a: 'A standard pacemaker treats slow heartbeats, whereas an ICD can treat both slow rhythms and life-threatening fast ventricular rhythms.',
      },
    ]
  ),
  createTreatment(
    'pacemaker-insertion',
    'Temporary Pacemaker Insertion',
    'Interventional Procedure',
    'Rapid bedside emergency pacing for unstable bradycardia, heart block, or post-infarction conduction blocks.',
    'Temporary transvenous pacing provides immediate electrical stabilization for patients experiencing dangerously slow heart rates, reversible heart blocks, or conduction disturbances during acute heart attacks or peri-operative care.',
    [
      'Sudden complete heart block with low blood pressure or fainting',
      'Acute inferior or anterior wall heart attack complicated by bradyarrhythmia',
      'Drug toxicity or electrolyte imbalance causing transient conduction arrest',
    ],
    [
      'Acute myocardial ischemia affecting the AV node or His-Purkinje system',
      'Reversible metabolic or medication-induced conduction suppression',
    ],
    [
      'Prompt central venous access and pacing lead placement into the right ventricle',
      'Continuous ICU ECG and hemodynamic monitoring until rhythm recovers or permanent pacing is placed',
    ],
    [
      {
        q: 'Is temporary pacing always followed by a permanent pacemaker?',
        a: 'Not always. If the slow rhythm was caused by a reversible factor like medicine effects or temporary ischemia, normal rhythm may recover.',
      },
    ]
  ),
  createTreatment(
    'balloon-valvuloplasty',
    'Balloon Valvuloplasty (Mitral, Aortic & Pulmonary)',
    'Interventional Procedure',
    '300+ valvular interventions performed—non-surgical Inoue balloon dilation for narrowed heart valves.',
    'Balloon valvuloplasty is a catheter-based procedure that opens narrowed (stenotic) mitral, aortic, or pulmonary heart valves without open-heart surgery. Using a specialized Inoue or valvuloplasty balloon catheter, fused valve leaflets are gently separated to restore smooth blood flow.',
    [
      'Rheumatic Mitral Stenosis causing progressive breathlessness or pulmonary hypertension',
      'Congenital Pulmonary Valve Stenosis in adolescents and adults',
      'Selected cases of Aortic Stenosis requiring bridge or palliative relief',
    ],
    [
      'Rheumatic heart disease scarring and fusing valve leaflets',
      'Congenital valve leaflet fusion present since birth',
    ],
    [
      'Detailed pre-procedure 2D/3D Echo and Transesophageal Echo (TEE) to confirm suitability',
      'Percutaneous venous/arterial catheter access under local anesthesia',
      'Controlled stepwise balloon inflation across the narrowed valve',
      'Immediate hemodynamic pressure drop verification and rapid discharge',
    ],
    [
      {
        q: 'What is the Inoue balloon technique?',
        a: 'It is a specialized self-positioning balloon catheter widely used for safe, controlled mitral and pulmonary valvuloplasty—a technique on which Dr. Maske has published clinical research.',
      },
    ]
  ),
  createTreatment(
    'device-closure',
    'Congenital Device Closure (ASD, VSD & PDA)',
    'Interventional Procedure',
    'Non-surgical catheter closure for Atrial Septal Defect, Ventricular Septal Defect, and Patent Ductus Arteriosus.',
    'Many structural heart holes present from birth—such as ASD, VSD, and PDA—can now be sealed without open-heart surgery using transcatheter occluder devices delivered through a leg blood vessel under Echo and fluoroscopic guidance.',
    [
      'Secundum Atrial Septal Defect (ASD) with right-heart volume overload',
      'Selected Ventricular Septal Defects (VSD) causing shunt or heart enlargement',
      'Patent Ductus Arteriosus (PDA) in infants, children, or adults',
    ],
    [
      'Congenital developmental openings in heart septa or fetal arterial duct persistence',
    ],
    [
      'Paediatric/Adult 2D Echo, 3D Echo, and TEE sizing of defect rims',
      'Catheter delivery of biocompatible nitinol mesh closure device',
      'Short recovery with no chest-wall scar',
    ],
    [
      {
        q: 'Can adults also undergo ASD or PDA device closure?',
        a: 'Yes. Previously undiagnosed ASDs and PDAs in adults can often be closed safely via catheter if pulmonary pressures are suitable.',
      },
    ]
  ),
  createTreatment(
    'cardiac-catheterization',
    'Cardiac Catheterization & Hemodynamic Study',
    'Interventional Procedure',
    'Comprehensive pressure, oxygen saturation, and shunt assessment for complex structural and valvular disease.',
    'Diagnostic cardiac catheterization measures blood pressures and oxygen levels directly inside the heart chambers and great vessels. It is essential for evaluating congenital heart defects, pulmonary hypertension, constrictive pericarditis, and complex valvular conditions.',
    [
      'Pre-closure evaluation of ASD, VSD, or PDA shunts',
      'Pulmonary arterial hypertension severity & reversibility testing',
      'Unexplained heart failure or complex multi-valve disease',
    ],
    [
      'Congenital intracardiac shunts, chronic lung/pulmonary vascular disease, or pericardial restriction',
    ],
    [
      'Right and/or left heart catheterization under local anesthesia',
      'Direct oximetry and pressure-gradient recording to guide definitive care',
    ],
    [
      {
        q: 'How is cardiac catheterization different from routine angiography?',
        a: 'While angiography focuses on imaging the coronary arteries, cardiac catheterization also measures chamber pressures and oxygen levels for valve and congenital assessment.',
      },
    ]
  ),
  createTreatment(
    'peripheral-arterial-disease',
    'Peripheral Vascular Interventions & CDT',
    'Interventional Procedure',
    'Lower limb, upper limb & carotid angioplasty plus Catheter-Directed Thrombolysis (CDT) for vascular blockages.',
    'Peripheral arterial disease (PAD) occurs when arteries supplying the legs, arms, kidneys, or brain (carotid arteries) become narrowed or blocked by plaque or blood clots. Dr. Mahendra Maske performs peripheral angiography, limb/carotid angioplasty, and catheter-directed thrombolysis (CDT).',
    [
      'Calf, thigh, or arm pain triggered by walking or exertion (claudication)',
      'Non-healing foot ulcers, cold extremities, or critical limb ischemia',
      'Significant carotid artery stenosis posing stroke risk',
      'Acute limb ischemia or massive DVT/pulmonary embolism needing CDT',
    ],
    [
      'Smoking, diabetes, hypertension, and hyperlipidemia',
      'Systemic atherosclerosis or acute arterial thrombosis/embolism',
    ],
    [
      'Vascular Doppler screening and peripheral angiography',
      'Balloon angioplasty, stenting (femoral, iliac, upper limb, or carotid), or Catheter-Directed Thrombolysis (CDT)',
      'Aggressive risk-factor and antiplatelet management to preserve limb function',
    ],
    [
      {
        q: 'What is Catheter-Directed Thrombolysis (CDT)?',
        a: 'CDT delivers clot-dissolving medication directly inside an occluded artery or deep vein via a fine catheter, restoring circulation rapidly with lower systemic bleeding risk.',
      },
    ]
  ),
  createTreatment(
    'pericardiocentesis-iabp',
    'Pericardiocentesis & IABP Critical Care',
    'Interventional Procedure',
    'Emergency drainage for cardiac tamponade and intra-aortic balloon pump (IABP) hemodynamic support.',
    'In life-threatening emergencies such as fluid compression around the heart (cardiac tamponade) or severe pumping failure (cardiogenic shock), rapid bedside interventions—diagnostic/therapeutic pericardiocentesis, IABP insertion, and central/arterial line monitoring—stabilize circulation immediately.',
    [
      'Cardiac tamponade with low blood pressure and muffled heart sounds',
      'Large pericardial effusion requiring diagnostic fluid analysis or drainage',
      'Cardiogenic shock or high-risk acute myocardial infarction needing IABP support',
    ],
    [
      'Infections (including tuberculosis), malignancy, post-infarction inflammation, or severe heart failure',
    ],
    [
      'Echo-guided needle/pigtail drainage of pericardial fluid (pericardiocentesis)',
      'Bedside or cath-lab Intra-Aortic Balloon Pump (IABP) placement to boost coronary perfusion',
      'Continuous ICU arterial & central venous hemodynamic care',
    ],
    [
      {
        q: 'Is pericardiocentesis performed under imaging guidance?',
        a: 'Yes, bedside 2D Echocardiography guides accurate, safe fluid drainage.',
      },
    ]
  ),
  createTreatment(
    'echocardiogram',
    'Echocardiography (Adult, Paediatric, 3D, TEE & Fetal)',
    'Diagnostic Test',
    'Complete ultrasound heart imaging at Infinity Clinics—2D Echo, Paediatric Echo, TEE, 3D Echo & Fetal Echo.',
    'Echocardiography uses safe, painless ultrasound waves (with zero radiation) to visualize heart chambers, pumping efficiency (ejection fraction), heart valves, and congenital defects in real time. Infinity Clinics offers the full spectrum of Adult, Paediatric, 3D, Transesophageal (TEE), and Fetal Echocardiography.',
    [
      'Evaluation of chest pain, breathlessness, heart murmurs, or swollen ankles',
      'Monitoring heart pumping strength (EF%) in hypertension, diabetes, or heart failure',
      'Detailed valve assessment via 3D Echo or Transesophageal Echo (TEE)',
      'Prenatal Fetal Echo during pregnancy (18–24 weeks) for congenital heart screening',
    ],
    [
      'Valvular narrowing/leakage, cardiomyopathy, congenital septal defects, or pericardial fluid',
    ],
    [
      'Painless 15–25 minute non-invasive ultrasound test performed on-site',
      'Immediate interpretation and clinical counseling by Dr. Mahendra Maske',
      'Specialized TEE and Fetal Echo protocols available when detailed internal or prenatal views are required',
    ],
    [
      {
        q: 'Does an Echo test require fasting or special preparation?',
        a: 'Routine Adult, Paediatric, and Fetal 2D Echo require no fasting. Only Transesophageal Echo (TEE) requires 4–6 hours of fasting prior to the test.',
      },
    ]
  ),
  createTreatment(
    'electrocardiogram-ecg',
    'Electrocardiogram (ECG / EKG)',
    'Diagnostic Test',
    'Rapid, painless 12-lead ECG testing at Infinity Clinics for heart rhythm, ischemia, and heart attack detection.',
    'An Electrocardiogram (ECG) records the electrical signals of your heart in just a few minutes. It is the essential first-line test for evaluating chest pain, palpitations, dizziness, and baseline cardiovascular health.',
    [
      'Any episode of chest discomfort, tightness, or upper abdominal uneasiness',
      'Irregular, racing, or very slow heartbeat',
      'Pre-operative medical fitness or routine preventive heart check-ups',
    ],
    [
      'Coronary ischemia, prior silent heart attack, atrial fibrillation, or conduction blocks',
    ],
    [
      'Quick 5-minute 12-lead recording available immediately at Infinity Clinics',
      'Instant cardiologist interpretation alongside clinical correlation',
    ],
    [
      {
        q: 'Can a normal ECG completely rule out blocked arteries?',
        a: 'A resting ECG can sometimes appear normal between angina episodes; therefore, your cardiologist may also advise 2D Echo, TMT, or Holter monitoring based on symptoms.',
      },
    ]
  ),
  createTreatment(
    'stress-testing',
    'Treadmill Stress Test (TMT) & Dobutamine Stress Echo (DSE)',
    'Diagnostic Test',
    'In-house TMT and Dobutamine Stress Echo to uncover exercise-induced heart blockages safely.',
    'Stress testing evaluates how your heart performs when its workload increases. At Infinity Clinics, Treadmill Stress Testing (TMT) monitors ECG and blood pressure during graded walking, while Dobutamine Stress Echo (DSE) uses safe medication for patients unable to walk on a treadmill.',
    [
      'Exertional chest tightness or breathlessness with a normal resting ECG',
      'Screening high-risk diabetic or hypertensive individuals before exercise programs',
      'Assessing functional capacity after angioplasty or cardiac events',
    ],
    [
      'Flow-limiting coronary artery blockages that manifest only under physical stress',
    ],
    [
      'Continuous 12-lead ECG and BP supervision throughout graded treadmill stages',
      'Alternative Dobutamine Stress Echo (DSE) with real-time ultrasound wall-motion imaging',
      'Immediate recovery monitoring and report discussion',
    ],
    [
      {
        q: 'What should I wear or avoid before a TMT?',
        a: 'Wear comfortable walking shoes and loose clothing, avoid a heavy meal or caffeine 2–3 hours prior, and ask your doctor whether any BP/heart-rate tablets should be paused on the test morning.',
      },
    ]
  ),
  createTreatment(
    'holter-monitoring',
    'Holter Monitoring (24–48 Hour ECG)',
    'Diagnostic Test',
    'Continuous portable ECG recording to capture intermittent palpitations, skipped beats, and hidden arrhythmias.',
    'Because intermittent arrhythmias or fainting spells may not occur during a 1-minute clinic ECG, a lightweight wearable Holter monitor records every single heartbeat continuously for 24 to 48 hours during your normal daily routine.',
    [
      'Intermittent fluttering, racing heartbeats, or skipped beats',
      'Unexplained dizziness or fainting spells (syncope)',
      'Evaluating pacemaker function or arrhythmia medication efficacy',
    ],
    [
      'Paroxysmal atrial fibrillation, SVT, PVCs, sinus pauses, or intermittent heart block',
    ],
    [
      'Small sticker electrodes connected to a pocket-sized recorder at Infinity Clinics',
      'Patient keeps a simple symptom diary while continuing routine daily activities',
      'Detailed beat-by-beat rhythm analysis by Dr. Mahendra Maske',
    ],
    [
      {
        q: 'Is Holter monitoring painful?',
        a: 'No, it is completely painless and non-invasive; you simply wear the lightweight recorder under your clothes for 24 hours.',
      },
    ]
  ),
  createTreatment(
    'high-blood-pressure',
    'Hypertension (High Blood Pressure)',
    'Cardiac Condition',
    'Comprehensive evaluation, secondary cause screening, and individualized BP control to protect heart, brain & kidneys.',
    'High blood pressure (hypertension) is known as the "silent killer" because it rarely causes symptoms until it damages the heart muscle, coronary arteries, brain, or kidneys. Proper diagnosis, ambulatory/clinic tracking, and tailored medical therapy keep blood pressure safely controlled.',
    [
      'Consistently elevated readings ≥ 140/90 mmHg (or ≥ 130/80 mmHg in high-risk patients)',
      'Morning headaches, vision blurring, nosebleeds, or exertional breathlessness',
      'Uncontrolled BP despite taking multiple medications (resistant hypertension)',
    ],
    [
      'Excess dietary salt, obesity, stress, sedentary habits, and genetic predisposition',
      'Secondary causes such as kidney disease, thyroid imbalance, sleep apnea, or renal artery stenosis',
    ],
    [
      'Accurate clinic BP profiling plus ECG and 2D Echo to check for left ventricular hypertrophy',
      'Targeted screening for kidney, lipid, and sugar status',
      'Rational antihypertensive combinations plus DASH-style low-salt nutrition counseling',
    ],
    [
      {
        q: 'Can I stop BP medicines once my readings become normal?',
        a: 'No. Readings are normal because the medication is working. Stopping abruptly can trigger dangerous rebound blood pressure spikes.',
      },
    ]
  ),
  createTreatment(
    'high-blood-cholesterol',
    'High Blood Cholesterol & Dyslipidemia',
    'Cardiac Condition',
    'Evidence-based lipid optimization (LDL, Triglycerides, Lipoprotein(a)) to halt arterial plaque buildup.',
    'Elevated LDL ("bad") cholesterol and triglycerides deposit silently within arterial walls, gradually forming atherosclerotic plaques that trigger heart attacks and strokes. Personalized lipid management combines nutrition, exercise, and safe statin or non-statin therapy tailored to your overall cardiac risk.',
    [
      'Elevated LDL cholesterol, high triglycerides, or low HDL cholesterol',
      'Diabetic patients or individuals with prior stenting/heart attack requiring strict LDL targets',
      'Family history of premature coronary disease',
    ],
    [
      'Trans fats, refined carbs, genetics, diabetes, hypothyroidism, and physical inactivity',
    ],
    [
      'Fasting lipid profile and overall 10-year cardiovascular risk scoring',
      'Targeted dietary fat modification and regular aerobic activity plan',
      'Guideline-directed lipid-lowering therapy with periodic safety monitoring',
    ],
    [
      {
        q: 'What is a healthy LDL cholesterol target?',
        a: 'Targets depend on risk: healthy adults typically aim below 100 mg/dL, whereas patients with diabetes or prior heart blockages/stents require much stricter targets (<70 or <55 mg/dL).',
      },
    ]
  ),
  createTreatment(
    'diabetes-heart-care',
    'Diabetes & Cardiovascular Risk Care',
    'Cardiac Condition',
    'Specialized cardiac screening and risk-reduction plans for diabetic patients prone to silent heart disease.',
    'Diabetes accelerates coronary and peripheral artery atherosclerosis and can blunt nerve pain signals—meaning heart blockages may progress silently without classic chest pain. As both an MD Physician and DM Cardiologist, Dr. Mahendra Maske integrates metabolic and cardiac protection seamlessly.',
    [
      'Annual cardiac screening (ECG, 2D Echo, TMT as indicated) for adults with Type 2 diabetes',
      'Unexplained fatigue, breathlessness on stairs, or mild chest uneasiness in diabetic patients',
      'Co-existing hypertension, diabetic kidney stress, or foot circulation pain',
    ],
    [
      'Chronic high blood glucose causing endothelial inflammation and microvascular damage',
    ],
    [
      'Coordinated HbA1c, blood sugar, kidney, lipid, and BP management',
      'Cardioprotective diabetes therapies and early ischemia screening',
    ],
    [
      {
        q: 'Why should diabetics see a cardiologist even without chest pain?',
        a: 'Diabetic neuropathy can mask typical angina pain, making silent ischemia more common. Periodic ECG and Echo screening detects trouble early.',
      },
    ]
  ),
  createTreatment(
    'heart-failure',
    'Heart Failure & CHF Management',
    'Cardiac Condition',
    'Guideline-directed medical therapy, fluid balance, and CRT/ICD coordination for weak or stiff heart muscles.',
    'Heart failure (including Congestive Heart Failure — CHF) means the heart cannot pump or relax efficiently enough to meet the body’s needs, causing fluid backup in the lungs and legs. With modern four-pillar medical therapy and close specialist follow-up, symptoms and hospitalizations can be dramatically reduced.',
    [
      'Shortness of breath during walking or when lying flat at night (orthopnea)',
      'Swelling in both feet, ankles, or abdomen with rapid weight gain',
      'Persistent fatigue and reduced exercise tolerance',
    ],
    [
      'Prior heart attack, long-standing uncontrolled hypertension, valvular heart disease, or cardiomyopathy',
    ],
    [
      '2D/3D Echocardiography to measure Ejection Fraction (EF%) and valve status',
      'Modern guideline-directed heart failure medications (GDMT) titrated safely',
      'Salt/fluid guidance, ICU stabilization when decompensated, and CRT/ICD evaluation when indicated',
    ],
    [
      {
        q: 'Does heart failure mean the heart has stopped?',
        a: 'No. It means the heart is pumping weaker or stiffer than normal and needs medical support to work efficiently.',
      },
    ]
  ),
  createTreatment(
    'heart-valve-disease',
    'Heart Valve Disease',
    'Cardiac Condition',
    'Expert Echo/TEE diagnosis and medical or balloon valvuloplasty care for mitral, aortic, tricuspid & pulmonary valves.',
    'The heart’s four valves ensure one-way blood flow. Valves can become narrowed (stenosis) or leaky (regurgitation) due to rheumatic fever, aging, infection, or congenital issues. Accurate 2D/3D Echo and TEE guide timely medication, balloon valvuloplasty, or surgical referral.',
    [
      'Heart murmur detected on physical exam',
      'Progressive breathlessness, fatigue, palpitations, or chest tightness',
      'History of rheumatic fever or congenital valve anomaly',
    ],
    [
      'Rheumatic heart disease, calcific age-related valve thickening, bicuspid aortic valve, or infective endocarditis',
    ],
    [
      'Transthoracic 2D/3D Echo and Transesophageal Echo (TEE) grading of valve severity',
      'Medical symptom control and infective endocarditis prevention counseling',
      'Balloon valvuloplasty (300+ cases performed/assisted) for eligible mitral/pulmonary/aortic stenosis',
    ],
    [
      {
        q: 'Can all valve problems be treated without surgery?',
        a: 'Mild-to-moderate valve issues are managed medically with monitoring; suitable mitral or pulmonary stenosis responds well to balloon valvuloplasty, while severe valve leaks may need surgical repair or replacement.',
      },
    ]
  ),
  createTreatment(
    'arrhythmia',
    'Arrhythmia & Irregular Heartbeat',
    'Cardiac Condition',
    'Diagnosis and rhythm management for atrial fibrillation, SVT, bradycardia, and palpitations.',
    'An arrhythmia is an abnormal heart rhythm—too fast (tachycardia), too slow (bradycardia), or irregular (such as atrial fibrillation). Accurate ECG and 24-hour Holter diagnosis ensure targeted medication, stroke-preventing anticoagulation, or pacemaker/ICD therapy.',
    [
      'Feeling of heart racing, pounding, fluttering, or skipping beats',
      'Unexplained light-headedness, near-fainting, or sudden fatigue',
      'Slow resting pulse below 50 bpm with dizziness',
    ],
    [
      'Coronary ischemia, hypertension, thyroid disorders, electrolyte imbalance, or conduction pathway degeneration',
    ],
    [
      '12-lead ECG, 24-hour Holter monitoring, 2D Echo, and thyroid/electrolyte labs',
      'Rate or rhythm control medications and stroke prevention in atrial fibrillation',
      'Pacemaker or ICD implantation for high-risk conduction blocks or dangerous arrhythmias',
    ],
    [
      {
        q: 'Are skipped heartbeats always dangerous?',
        a: 'Occasional premature beats can be benign (triggered by stress, caffeine, or lack of sleep), but frequent palpitations or fainting require Holter and Echo evaluation.',
      },
    ]
  ),
  createTreatment(
    'coronary-artery-disease',
    'Coronary Artery Disease (CAD)',
    'Cardiac Condition',
    'Comprehensive prevention, non-invasive testing, medical management, and stenting for narrowed heart arteries.',
    'Coronary Artery Disease develops when cholesterol plaque builds up inside the coronary arteries, restricting oxygen-rich blood flow to the heart muscle. Early detection through TMT, DSE, Echo, and angiography prevents heart attacks and preserves long-term heart strength.',
    [
      'Exertional chest heaviness, jaw/arm discomfort, or unexplained breathlessness',
      'Multiple risk factors (diabetes, hypertension, smoking, high cholesterol, family history)',
    ],
    [
      'Atherosclerosis driven by cholesterol, blood pressure, diabetes, tobacco, and genetics',
    ],
    [
      'Risk profiling, ECG, 2D Echo, and TMT / Dobutamine Stress Echo',
      'Coronary angiography when indicated, followed by optimal medical therapy or angioplasty/stenting',
    ],
    [
      {
        q: 'Can early coronary artery disease be stabilized without stents?',
        a: 'Yes. Mild-to-moderate non-critical plaques are frequently stabilized effectively with strict cholesterol, BP, sugar, antiplatelet medicines, and lifestyle changes.',
      },
    ]
  ),
  createTreatment(
    'low-blood-pressure',
    'Low Blood Pressure (Hypotension)',
    'Symptom Care',
    'Clinical workup to identify cardiac, autonomic, medication, or hydration causes of low BP and dizziness.',
    'While mildly low blood pressure without symptoms may be harmless, sudden or symptomatic hypotension (dizziness, blurred vision, fainting, cold skin) requires prompt evaluation to rule out arrhythmia, valve narrowing, dehydration, or medication over-dosing.',
    [
      'Dizziness or blacking out on standing up (orthostatic hypotension)',
      'BP below 90/60 mmHg accompanied by weakness, nausea, or confusion',
    ],
    [
      'Dehydration, excessive BP medication dosing, slow heart rate/heart block, valve stenosis, or endocrine issues',
    ],
    [
      'Lying vs. standing BP assessment, ECG, 2D Echo, and blood work',
      'Careful adjustment of existing medications and targeted treatment of underlying causes',
    ],
    [
      {
        q: 'When is low BP an emergency?',
        a: 'If low BP occurs alongside chest pain, severe breathlessness, confusion, cold clammy skin, or fainting, seek urgent medical care immediately.',
      },
    ]
  ),
  createTreatment(
    'fainting-spells-syncope',
    'Fainting Spells (Syncope)',
    'Symptom Care',
    'Thorough cardiac rhythm and structural evaluation to uncover the root cause of blackouts or near-fainting.',
    'Syncope is a temporary loss of consciousness caused by a brief drop in blood flow to the brain. While some spells are benign vasovagal faints, others warn of serious heart blocks, arrhythmias, or aortic valve narrowing—making prompt cardiac evaluation essential.',
    [
      'Sudden blackout during exertion, standing, or without warning',
      'Fainting accompanied by palpitations, chest pain, or family history of sudden cardiac death',
    ],
    [
      'Complete heart block, sick sinus syndrome, ventricular arrhythmias, aortic stenosis, or vasovagal reflex',
    ],
    [
      '12-lead ECG, 2D Echocardiography, 24-hour Holter monitor, and orthostatic BP testing',
      'Pacemaker, medication adjustment, or lifestyle/hydration guidance based on root diagnosis',
    ],
    [
      {
        q: 'Why does a cardiologist check fainting spells?',
        a: 'Cardiac syncope caused by sudden slow or fast heart rhythms can be life-threatening if missed, and is often highly treatable once diagnosed.',
      },
    ]
  ),
  createTreatment(
    'chest-pain',
    'Chest Pain & Chest Discomfort Evaluation',
    'Symptom Care',
    'Rapid triage and diagnostic clarity to distinguish cardiac angina from acidity, lung, or muscular pain.',
    'Chest pain or discomfort—whether pressure, squeezing, burning, or tightness—should never be dismissed lightly as "just gas" without proper evaluation, especially in adults over 35 or those with diabetes, BP, or smoking history.',
    [
      'Central chest heaviness, squeezing, or burning lasting over 5–10 minutes',
      'Discomfort triggered by walking or exertion and relieved by rest',
      'Chest uneasiness paired with sweating, nausea, arm/jaw ache, or breathlessness',
    ],
    [
      'Coronary artery disease, acute heart attack, pericarditis, GERD/acidity, pulmonary embolism, or musculoskeletal strain',
    ],
    [
      'Immediate ECG, vital signs, cardiac risk assessment, and 2D Echo',
      'Further evaluation with TMT, DSE, or coronary angiography if cardiac ischemia is suspected',
    ],
    [
      {
        q: 'How can I tell acidity apart from cardiac chest pain?',
        a: 'Only an ECG and clinical check can reliably distinguish them—many heart attacks initially mimic severe acidity or epigastric gas.',
      },
    ]
  ),
  createTreatment(
    'shortness-of-breath',
    'Shortness of Breath (Dyspnea)',
    'Symptom Care',
    'Focused cardiac and pulmonary diagnostic workup for exertional breathlessness or difficulty lying flat.',
    'Unexplained shortness of breath—especially when climbing stairs, walking short distances, or lying flat in bed—can be an early sign of heart failure, coronary artery disease ("angina equivalent"), heart valve disease, or pulmonary hypertension.',
    [
      'Breathlessness out of proportion to routine activity',
      'Waking up gasping at night or needing extra pillows to sleep comfortably',
      'Breathlessness accompanied by ankle swelling or fatigue',
    ],
    [
      'Reduced heart pumping (heart failure), mitral/aortic valve narrowing, pulmonary embolism, pulmonary hypertension, or COPD/anemia',
    ],
    [
      'ECG, 2D Echocardiography, chest X-ray, and blood biomarkers',
      'Tailored therapy for cardiac pumping, valve status, or pulmonary vascular pressure',
    ],
    [
      {
        q: 'Can breathlessness without chest pain be a heart problem?',
        a: 'Yes. Particularly in older adults and diabetic patients, breathlessness on exertion is frequently the primary sign of heart artery narrowing or pumping weakness.',
      },
    ]
  ),
  createTreatment(
    'swollen-feet-ankles',
    'Swollen Feet or Ankles (Edema)',
    'Symptom Care',
    'Evaluating leg and ankle swelling for heart failure, venous clots, kidney, or medication causes.',
    'Fluid retention causing puffiness around the feet, ankles, or lower legs can indicate weakened heart pumping, right-sided heart strain, pulmonary hypertension, deep vein thrombosis (DVT), kidney/liver issues, or certain blood pressure medicines.',
    [
      'Pitting swelling in both ankles worsening toward evening or paired with breathlessness',
      'Sudden painful swelling in a single leg (requires urgent DVT check)',
    ],
    [
      'Congestive heart failure, pulmonary arterial hypertension, venous insufficiency/DVT, kidney dysfunction, or calcium-channel blocker side effects',
    ],
    [
      'Clinical examination, 2D Echo, venous Doppler (if unilateral), and renal/liver blood tests',
      'Targeted diuretic, heart failure, or CDT vascular therapy where needed',
    ],
    [
      {
        q: 'What if only one leg suddenly swells and hurts?',
        a: 'Sudden one-sided leg swelling can signal a deep vein clot (DVT) and requires prompt Doppler ultrasound evaluation.',
      },
    ]
  ),
  createTreatment(
    'arm-pain-numbness',
    'Pain or Numbness in Arms & Upper Body',
    'Symptom Care',
    'Investigating exertional arm ache, heaviness, or numbness for cardiac ischemia or upper-limb arterial narrowing.',
    'Discomfort, heaviness, or tingling radiating into the left arm, both arms, shoulders, or jaw during exertion is a classic symptom of cardiac angina. Isolated arm pain or coldness can also result from upper-limb peripheral arterial narrowing.',
    [
      'Arm heaviness or numbness occurring during walking/stress and easing with rest',
      'Arm pain accompanied by chest tightness, sweating, or breathlessness',
      'Marked blood pressure difference between the two arms',
    ],
    [
      'Myocardial ischemia (angina), subclavian/upper-limb arterial stenosis, or cervical nerve compression',
    ],
    [
      'Bilateral arm BP check, ECG, 2D Echo, TMT, and vascular Doppler if needed',
    ],
    [
      {
        q: 'Why does heart pain radiate to the arm or jaw?',
        a: 'Heart and upper-body sensory nerves share common spinal pathways, so reduced heart blood flow is often felt in the shoulder, inner arm, neck, or jaw.',
      },
    ]
  ),
  createTreatment(
    'preventive-cardiology',
    'Preventive Cardiology & Heart Check-Ups',
    'Preventive & Paediatric',
    'Proactive risk screening, lifestyle prescriptions, and metabolic control to keep your heart healthy long-term.',
    'Preventive cardiology focuses on identifying silent cardiovascular risks decades before a heart attack occurs. At Infinity Clinics, Dr. Mahendra Maske designs personalized prevention plans integrating diagnostic screening, diet, exercise, and targeted medication when necessary.',
    [
      'Adults aged 35+ seeking baseline cardiac check-up',
      'Family history of early heart attack, stroke, or high cholesterol',
      'Managing smoking cessation, work stress, obesity, BP, or borderline sugars',
    ],
    [
      'Modifiable lifestyle and metabolic risk factors accumulating silently over years',
    ],
    [
      'Structured check-ups combining ECG, 2D Echo, TMT, lipid profile, HbA1c, and kidney function',
      'Actionable nutrition, 150-min/week walking, and stress-reduction plans',
    ],
    [
      {
        q: 'How often should a healthy adult get a preventive heart check-up?',
        a: 'Every 1–2 years after age 35–40, or annually if you have diabetes, hypertension, high cholesterol, smoking history, or family heart disease.',
      },
    ]
  ),
  createTreatment(
    'pediatric-congenital-heart-disease',
    'Paediatric & Congenital Heart Disease',
    'Preventive & Paediatric',
    'Paediatric & Fetal Echocardiography plus non-surgical ASD, VSD & PDA device closures for children and adults.',
    'Dr. Mahendra Maske’s core mission encompasses both adult and paediatric cardiology—offering compassionate evaluation of childhood murmurs, cyanosis, and congenital structural defects through Paediatric Echo, Fetal Echo, and catheter-based device closures.',
    [
      'Heart murmur detected in an infant, child, or adolescent',
      'Poor feeding, slow weight gain, recurrent chest infections, or bluish lips/nails in a child',
      'Routine Fetal Echocardiography during pregnancy for high-risk or screening indications',
    ],
    [
      'Congenital structural defects such as ASD, VSD, PDA, pulmonary stenosis, or Ebstein’s anomaly',
    ],
    [
      'Gentle Paediatric 2D/3D Echo and Fetal Echo with zero radiation',
      'Serial growth monitoring or transcatheter device closure / balloon valvuloplasty when indicated',
    ],
    [
      {
        q: 'When is Fetal Echocardiography typically performed?',
        a: 'Usually between 18 and 24 weeks of pregnancy to examine the baby’s heart chambers, valves, and rhythm in detail.',
      },
    ]
  ),
  createTreatment(
    'pulmonary-hypertension-embolism',
    'Pulmonary Embolism & Pulmonary Arterial Hypertension',
    'Cardiac Condition',
    'Specialized diagnosis and ICU/interventional care for lung clots and elevated pulmonary artery pressures.',
    'Pulmonary embolism (a blood clot travelling to the lung arteries) and pulmonary arterial hypertension (high blood pressure in the lungs’ vessels) strain the right side of the heart and cause severe breathlessness. Prompt Echo, CT/catheter assessment, anticoagulation, or CDT can be lifesaving.',
    [
      'Sudden unexplained breathlessness, rapid heartbeat, or chest pain after travel, surgery, or prolonged bed rest',
      'Progressive exertional fatigue, dizziness, and leg swelling',
    ],
    [
      'Deep vein thrombosis (DVT), congenital heart shunts, chronic lung disease, or valvular heart disease',
    ],
    [
      'Urgent 2D Echocardiography to check right-ventricular pressure and strain',
      'Anticoagulation, pulmonary vasodilators, or Catheter-Directed Thrombolysis (CDT) in massive embolism',
    ],
    [
      {
        q: 'How is pulmonary hypertension detected?',
        a: 'A detailed 2D Echocardiogram non-invasively estimates pulmonary artery pressures and right-heart function.',
      },
    ]
  ),
];
