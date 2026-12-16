import { assetUrl } from '../utils/asset';

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  source: 'Google';
  comment: string;
  doctorReply?: string;
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Symptoms & Emergency' | 'Prevention & Diet' | 'Clinic & Diagnostics';
  question: string;
  answer: string[];
  bullets?: string[];
}

export interface ArticlePost {
  slug: string;
  category: 'Blog' | 'News & Events' | 'Case of the Month';
  title: string;
  date: string;
  readTime: string;
  image?: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
}

export interface GalleryItem {
  id: string;
  category: 'Clinic & Diagnostics' | 'Academic & Conferences' | 'Patient Care';
  title: string;
  caption: string;
  tag: string;
  image?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
  topic: string;
  summary: string;
  highlights: string[];
  videoUrl?: string;
}

export const PATIENT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Dr. Kamlesh Wasnik',
    rating: 5,
    date: 'Oct 2026',
    source: 'Google',
    comment:
      'I highly recommend Dr. Mahendra Maske, DM Cardiologist, for his excellent clinical expertise, compassionate approach, and commitment to patient care. Dr. Maske treated my mother, and our experience was extremely positive. He assessed her condition thoroughly, explained the diagnosis and treatment plan clearly, and guided us with patience and confidence. As a doctor myself, I have also referred several patients to Dr. Maske, and feedback has consistently been very positive. Infinity Clinic situated at Omkar Nagar has all equipment available like ECG, Echo, TMT, etc. necessary for cardiology evaluation.',
  },
  {
    id: 'rev-2',
    author: 'Lakhan Bhure',
    rating: 5,
    date: 'Oct 2026',
    source: 'Google',
    comment:
      'Infinity Clinics provides cardiology consultation, diagnostic testing and pharmacy services in one location. ECG, Echo, TMT, X-ray, BP and blood sugar testing are among the available facilities. A convenient option for patients seeking multiple healthcare services in one place.',
    doctorReply:
      'Thank you for highlighting our range of services. Our aim is to provide a convenient and coordinated healthcare experience for patients. We appreciate your encouraging words and your trust in Infinity Clinics.',
  },
  {
    id: 'rev-3',
    author: 'Shashank Mankar',
    rating: 5,
    date: 'Oct 2026',
    source: 'Google',
    comment:
      'We visited Infinity Clinics for a cardiology consultation for an elderly family member. Dr. Mahendra Maske listened to our concerns and explained the medical evaluation and recommended next steps in understandable language. The availability of diagnostic facilities such as ECG, Echo and BP measurement, along with a pharmacy, was convenient for our visit.',
  },
  {
    id: 'rev-4',
    author: 'Kirtesh Thakre',
    rating: 5,
    date: 'Oct 2026',
    source: 'Google',
    comment:
      'My family was very worried when we came to know about the heart problem. Dr. Maske explained the treatment options clearly and guided us at every step. His calm approach gave us confidence during a difficult time. Highly recommended — Dr. Mahendra Maske is an exceptional cardiologist.',
  },
  {
    id: 'rev-5',
    author: 'Priya Maske',
    rating: 5,
    date: 'Oct 2026',
    source: 'Google',
    comment:
      'From consultation to follow-up, our experience with Dr. Mahendra Maske heart specialist has been very good. He is approachable, explains medical issues clearly and gives patients the time they need. We are thankful for his guidance and care.',
  },
  {
    id: 'rev-6',
    author: 'Rushak Bawiskar',
    rating: 5,
    date: 'Oct 2026',
    source: 'Google',
    comment: 'Knowledgeable doctor with caring attitude, and the clinic staff was also very supportive.',
  },
  {
    id: 'rev-7',
    author: 'Minal Bhagwat',
    rating: 5,
    date: 'Oct 2026',
    source: 'Google',
    comment: 'Overall very good experience and best cardiac treatment.',
  },
];

export const CARDIOLOGY_FAQS: FaqItem[] = [
  {
    id: 'what-is-cardiologist',
    category: 'General',
    question: 'What is a Cardiologist?',
    answer: [
      'A cardiologist is a medical super-specialist (DM Cardiology) trained in diagnosing, treating, and preventing diseases of the heart and blood vessels. A cardiologist evaluates symptoms like chest pain, breathlessness, palpitations, and dizziness, performs advanced heart tests (ECG, Echo, TMT, Angiography), and manages both medical and interventional procedures.',
    ],
  },
  {
    id: 'causes-chest-pain',
    category: 'Symptoms & Emergency',
    question: 'What are the causes of chest pain?',
    answer: [
      'Although chest pain is commonly associated with a heart attack, it can originate from cardiac as well as non-cardiac organs. Prompt clinical evaluation helps distinguish benign causes from life-threatening emergencies:',
    ],
    bullets: [
      'Heart diseases: Myocardial infarction (heart attack), coronary artery disease (artery blockages), pericarditis, aortic dissection, or aortic aneurysm.',
      'Digestive problems: Gastroesophageal reflux disease (GERD/acidity), stomach ulcers, gallstones, esophagitis, hiatus hernia, or gastritis.',
      'Lung problems: Pulmonary embolism (blood clot in lung artery), COPD, pneumonia, pleuritis, or pneumothorax.',
      'Musculoskeletal causes: Rib injury, costochondritis, or chest wall muscle spasm.',
      'Stress, severe anxiety, or panic attacks.',
    ],
  },
  {
    id: 'symptoms-heart-attack',
    category: 'Symptoms & Emergency',
    question: 'What are the warning symptoms of a heart attack?',
    answer: [
      'Recognizing heart attack symptoms early saves heart muscle and lives. Seek immediate emergency cardiac evaluation if you or someone near you experiences:',
    ],
    bullets: [
      'Chest pain, heaviness, pressure, squeezing, or burning in the center or left side of the chest',
      'Pain radiating to the left or both arms, shoulders, back, neck, jaw, or upper abdomen',
      'Profuse cold sweating',
      'Shortness of breath (with or without chest discomfort)',
      'Nausea, vomiting, or unexplained indigestion-like discomfort',
      'Sudden dizziness, light-headedness, or fainting',
      'Rapid or irregular heartbeat (palpitations)',
    ],
  },
  {
    id: 'cardiac-chest-pain',
    category: 'Symptoms & Emergency',
    question: 'What are the characteristics of cardiac (heart-related) chest pain?',
    answer: [
      'Typical ischemic (anginal) chest pain has distinct features compared to localized muscular or acidity pain:',
    ],
    bullets: [
      'Sensation of squeezing, heavy pressure, tightness, or burning in the central (retrosternal) chest area',
      'Radiation to the shoulder, neck, inner arm, jaw, or epigastrium (upper abdomen)',
      'Triggered by physical exertion, brisk walking, climbing stairs, or emotional stress',
      'Typically lasts a few minutes and improves with rest or prescribed sublingual nitrates',
    ],
  },
  {
    id: 'smoking-heart-disease',
    category: 'Prevention & Diet',
    question: 'What is the link between smoking and heart disease?',
    answer: [
      'Smoking is the single largest preventable cause of premature heart disease, contributing to roughly 30% of all cardiovascular deaths. Nicotine and carbon monoxide in tobacco smoke damage the cardiovascular system in multiple ways:',
    ],
    bullets: [
      'Reduces oxygen delivery to the heart muscle',
      'Raises blood pressure and resting heart rate',
      'Increases blood clotting tendency, risking sudden heart attack or stroke',
      'Damages the inner endothelial lining of coronary and peripheral arteries, accelerating plaque buildup',
    ],
  },
  {
    id: 'risk-factors-cad',
    category: 'Prevention & Diet',
    question: 'What are the risk factors for Coronary Artery Disease (CAD)?',
    answer: [
      'Coronary artery disease is driven by a mix of non-modifiable factors and controllable lifestyle/metabolic factors:',
    ],
    bullets: [
      'Non-modifiable risk factors: Increasing age, male sex, post-menopausal status in women, and a family history of premature heart attack or CAD.',
      'Controllable risk factors: High blood pressure (hypertension), diabetes, high cholesterol (dyslipidemia), smoking/tobacco use, obesity, physical inactivity, unhealthy diet, and chronic stress.',
    ],
  },
  {
    id: 'prevent-cad-steps',
    category: 'Prevention & Diet',
    question: 'What should I do if I have risk factors for heart disease?',
    answer: [
      'Even if you already have risk factors—or early arterial blockages—targeted medical management and daily habits significantly slow progression and cut heart attack risk:',
    ],
    bullets: [
      'Quit smoking and all forms of tobacco completely',
      'Keep blood pressure, blood sugar (HbA1c), and LDL cholesterol strictly within target range',
      'Stay physically active (aim for at least 150 minutes of brisk walking or moderate exercise per week)',
      'Adopt a low-salt, low-saturated-fat diet rich in vegetables, fruits, legumes, and whole grains',
      'Maintain a healthy waist circumference and manage daily stress with adequate sleep',
    ],
  },
  {
    id: 'dietary-changes',
    category: 'Prevention & Diet',
    question: 'What dietary changes keep the heart healthy?',
    answer: [
      'Evidence-based nutrition lowers LDL ("bad") cholesterol, stabilizes blood pressure, and improves insulin sensitivity:',
    ],
    bullets: [
      'Fill half your plate with fresh vegetables, salads, fruits, whole grains, and legumes',
      'Eliminate trans fats (deep-fried snacks, bakery shortening, ultra-processed fast foods) and limit saturated fats',
      'Choose lean protein sources such as pulses, fish, egg whites, or lean poultry while limiting red meat',
      'Prefer complex carbohydrates (whole wheat, millets, brown rice, oats) and cut down refined sugar and sweet beverages',
      'Reduce daily sodium/salt intake (avoiding extra table salt, pickles, and packaged salty snacks)',
    ],
  },
  {
    id: 'post-viral-heart-issues',
    category: 'General',
    question: 'Can viral infections (including COVID-19) affect the heart?',
    answer: [
      'Yes. Severe viral infections can trigger systemic inflammation that affects the heart muscle (myocarditis) and the inner lining of blood vessels, increasing clotting risk and heart rate demand. Elderly patients and those with diabetes, hypertension, or pre-existing heart/lung conditions should undergo timely cardiac evaluation if they experience persistent breathlessness, chest tightness, or palpitations after recovery.',
    ],
  },
  {
    id: 'infinity-clinics-diagnostics',
    category: 'Clinic & Diagnostics',
    question: 'Which diagnostic heart tests are available at Infinity Clinics, Omkar Nagar?',
    answer: [
      'Infinity Clinics offers comprehensive cardiac consultation and on-site diagnostics under one roof on Manewada Ring Road, Nagpur—including 12-Lead ECG, Adult & Paediatric Echocardiography, 3D Echo, Transesophageal Echo (TEE), Fetal Echo, Treadmill Stress Test (TMT), Dobutamine Stress Echo (DSE), Holter Monitoring, X-Ray, BP & Blood Sugar testing, and an in-house pharmacy.',
    ],
  },
];

export const ARTICLES_AND_POSTS: ArticlePost[] = [
  {
    slug: 'evaluating-bifurcation-stenting-central-india',
    category: 'Case of the Month',
    title: 'Complex Bifurcation Stenting & Left Main Coronary Care in Central India',
    date: 'Clinical Highlight',
    readTime: '4 min read',
    image: assetUrl('images/coronary-stent-model.jpg'),
    excerpt:
      'Insights from Dr. Mahendra Maske’s clinical research on bifurcation coronary stenting techniques and left main interventions presented at CSI conferences.',
    content: [
      'Coronary artery blockages located at vessel bifurcations (where a major heart artery branches into two) or in the Left Main coronary artery represent some of the highest-stakes scenarios in interventional cardiology. Choosing the right stenting strategy—provisional single-stent vs. dedicated two-stent techniques—directly impacts long-term vessel patency and patient safety.',
      'Drawing from clinical experience at Government Medical College & Super Speciality Hospital, Nagpur, Dr. Mahendra Maske and colleagues evaluated bifurcation stenting outcomes in Central India (published in IJSR, Jan 2018), alongside dedicated CSI case presentations on Left Main Stenting, Left Main Spasm, and retrieval of a fractured coronary wire at IndiaLive.',
      'Today, precision imaging, careful sizing, and individualized antiplatelet protocols ensure safer, durable outcomes even for complex multivessel and bifurcation lesions.',
    ],
    keyTakeaways: [
      'Bifurcation and Left Main blockages require meticulous angiographic planning.',
      'Early recognition of coronary spasm vs. fixed atherosclerotic plaque prevents unnecessary stenting.',
      'Consistent medication adherence and cardiac follow-up protect stent longevity.',
    ],
  },
  {
    slug: 'pulmonary-valve-balloon-valvuloplasty',
    category: 'Case of the Month',
    title: 'Non-Surgical Balloon Valvuloplasty for Narrowed Heart Valves',
    date: 'Interventional Spotlight',
    readTime: '4 min read',
    image: assetUrl('images/heart-3d-render.jpg'),
    excerpt:
      'How percutaneous balloon valvuloplasty using the Inoue balloon catheter safely relieves mitral and pulmonary valve stenosis without open-heart surgery.',
    content: [
      'Valvular heart diseases—especially rheumatic mitral stenosis and congenital pulmonary valve stenosis—remain common across adolescents and adults in India. When a valve narrows, the heart must pump harder against high resistance, causing progressive breathlessness, fatigue, and swelling.',
      'Percutaneous balloon valvuloplasty is a minimally invasive catheter-based procedure in which a specialized balloon is guided across the narrowed valve via a small puncture in the groin vein or artery and gently inflated to split fused valve leaflets.',
      'Having performed and assisted over 100 mitral, aortic, and pulmonary valvuloplasties—and published clinical data on Inoue balloon pulmonary valvuloplasty—Dr. Mahendra Maske emphasizes early echocardiographic evaluation so eligible patients can benefit before heart muscle strain worsens.',
    ],
    keyTakeaways: [
      'Minimally invasive alternative to open surgery for suitable stenotic valves.',
      'Short hospital stay with rapid relief of breathlessness.',
      'Detailed 2D/3D Echo and TEE assessment guides patient selection.',
    ],
  },
  {
    slug: 'heart-attack-vs-cardiac-arrest-vs-heart-failure',
    category: 'Blog',
    title: 'Heart Attack vs. Cardiac Arrest vs. Heart Failure: Understanding the Difference',
    date: 'Patient Education',
    readTime: '5 min read',
    image: assetUrl('images/cath-lab.jpg'),
    excerpt:
      'Many people use these three terms interchangeably, yet each involves a completely different problem—plumbing, electrical rhythm, or pumping strength.',
    content: [
      'A Heart Attack is a circulation ("plumbing") emergency: a coronary artery supplying oxygen-rich blood to the heart muscle suddenly becomes blocked by plaque and a blood clot. Time is muscle—rapid ECG and primary angioplasty restore blood flow.',
      'Cardiac Arrest is an electrical emergency: the heart’s electrical system malfunctions (such as ventricular fibrillation or severe heart block), causing the heart to stop pumping effectively and the person to collapse suddenly. Immediate CPR and defibrillation are lifesaving.',
      'Heart Failure is a chronic pumping or relaxation weakness: the heart still beats, but cannot pump enough blood to meet the body’s needs, leading to breathlessness on exertion, orthopnea (difficulty lying flat), and ankle swelling. Guideline-directed medications, device therapy (pacemaker/CRT/ICD when needed), and fluid management dramatically improve quality of life.',
    ],
    keyTakeaways: [
      'Heart attack = blocked artery; Cardiac arrest = electrical shutdown; Heart failure = weak/stiff pump.',
      'Never ignore unexplained chest pressure, cold sweats, or sudden breathlessness.',
      'Regular Echo and ECG tracking catches heart failure early.',
    ],
  },
  {
    slug: 'top-warning-signs-to-see-a-cardiologist',
    category: 'Blog',
    title: '10 Warning Signs That Mean You Should Consult a Cardiologist',
    date: 'Preventive Cardiology',
    readTime: '4 min read',
    image: assetUrl('images/cardiology-consult-patient.jpg'),
    excerpt:
      'From exertional chest tightness and swollen ankles to uncontrolled blood pressure or fainting spells—know when to get a heart check-up in Nagpur.',
    content: [
      'Heart disease often develops silently over years before a dramatic event occurs. Consulting a qualified cardiologist early allows accurate risk stratification with simple, painless outpatient tests like an ECG, 2D Echo, or Treadmill Test (TMT).',
      'Key warning signs include: central chest pressure or burning on walking; shortness of breath during routine chores; unexplained sweating or jaw/arm pain; palpitations (skipping or racing beats); fainting or near-fainting spells (syncope); persistent leg or ankle swelling; uncontrolled hypertension despite medicines; diabetes with fatigue; a strong family history of early heart disease; and pain in the calves while walking (peripheral arterial disease).',
    ],
    keyTakeaways: [
      'Diabetic patients can have "silent" cardiac symptoms without classic chest pain.',
      'Fainting spells may signal serious arrhythmias or valve narrowing requiring Holter/Echo.',
      'Preventive cardiac screening after age 35–40 is strongly advised when risk factors exist.',
    ],
  },
  {
    slug: 'congenital-heart-defects-asd-vsd-pda-fetal-echo',
    category: 'Blog',
    title: 'Congenital Heart Conditions & Fetal Echocardiography: Early Detection Matters',
    date: 'Paediatric & Fetal Cardiology',
    readTime: '5 min read',
    image: assetUrl('images/echo-diagnostics.jpg'),
    excerpt:
      'How Fetal Echo, Paediatric Echo, and non-surgical ASD, VSD, and PDA device closures help children grow with healthy hearts.',
    content: [
      'Congenital heart defects (present from birth)—such as Atrial Septal Defect (ASD), Ventricular Septal Defect (VSD), and Patent Ductus Arteriosus (PDA)—can now be detected accurately both before birth via Fetal Echocardiography and in infancy/childhood via Paediatric 2D/3D Echo.',
      'Many septal holes and PDAs no longer require open-heart surgery. Through catheter-based device closure, a specialized closure device is guided through a blood vessel to seal the defect safely, allowing children to recover rapidly and live active lives.',
    ],
    keyTakeaways: [
      'Fetal Echo evaluates fetal heart structure safely during pregnancy (typically 18–24 weeks).',
      'Device closures treat selected ASD, VSD, and PDA defects without sternotomy.',
      'Recurrent chest infections, poor weight gain, or heart murmurs in children warrant a Paediatric Echo.',
    ],
  },
  {
    slug: 'infinity-clinics-comprehensive-cardiac-hub-nagpur',
    category: 'News & Events',
    title: 'Comprehensive Outpatient Heart Diagnostics & Consultation at Infinity Clinics, Manewada Ring Road',
    date: 'Clinic Update',
    readTime: '3 min read',
    image: assetUrl('images/tmt-stress-lab.jpg'),
    excerpt:
      'Bringing consultation, 12-lead ECG, Adult/Paediatric/3D/Fetal Echo, TMT, X-Ray, blood sugar testing, and pharmacy together in South Nagpur.',
    content: [
      'Patients with cardiac symptoms often face the stress of visiting multiple centers for consultation, ECG, Echocardiography, Treadmill Stress Testing, blood tests, and medicines. Under Dr. Mahendra M. Maske’s leadership, Infinity Clinics — Heart & Multispeciality Diagnostic Research Centre at Omkar Nagar, Manewada Ring Road brings integrated diagnostic evaluation and specialist consultation under one roof.',
      'Equipped with wheelchair-accessible infrastructure, digital payment convenience (UPI, cards, cash), and coordinated pharmacy support, the clinic serves families across Omkar Nagar, Manewada, Besa, Beltarodi, and wider Nagpur & Vidarbha.',
    ],
    keyTakeaways: [
      'Single-visit convenience for Consultation, ECG, Echo, TMT, X-Ray, and Pharmacy.',
      'Wheelchair-accessible facility besides South Point School, Manewada Ring Road.',
      'Seamless coordination for hospital-based angiography, angioplasty, and pacemaker procedures when needed.',
    ],
  },
];

export const PHOTO_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'Clinic & Diagnostics',
    title: 'Infinity Clinics — Consultation & Cardiac OPD',
    caption: 'Patient-first cardiology consultations at Omkar Nagar, Manewada Ring Road, Nagpur.',
    tag: 'Clinic OPD',
    image: assetUrl('images/clinic-consultation.jpg'),
  },
  {
    id: 'gal-2',
    category: 'Clinic & Diagnostics',
    title: 'Echocardiography Suite (Adult, Paediatric, 3D & Fetal Echo)',
    caption: 'High-precision ultrasound imaging for structural, valvular, and congenital heart assessment.',
    tag: 'Diagnostics',
    image: assetUrl('images/echo-diagnostics.jpg'),
  },
  {
    id: 'gal-3',
    category: 'Clinic & Diagnostics',
    title: 'ECG & Treadmill Stress Testing (TMT)',
    caption: 'Comprehensive outpatient screening for coronary artery disease and rhythm disorders.',
    tag: 'Stress Lab',
    image: assetUrl('images/tmt-stress-lab.jpg'),
  },
  {
    id: 'gal-4',
    category: 'Patient Care',
    title: 'Cardiac Catheterization Lab & Angiography',
    caption: '500+ coronary interventions performed and assisted across simple and bifurcation lesions.',
    tag: 'Interventional',
    image: assetUrl('images/cath-lab.jpg'),
  },
  {
    id: 'gal-5',
    category: 'Patient Care',
    title: 'Coronary Stenting & Valvular Care',
    caption: 'Drug-eluting stent deployment and minimally invasive valvular interventions.',
    tag: 'Stent & Valve',
    image: assetUrl('images/coronary-stent-model.jpg'),
  },
  {
    id: 'gal-6',
    category: 'Academic & Conferences',
    title: 'Patient Counseling & Follow-Up Care',
    caption: 'Clear explanation of ECG, 2D Echo reports, and personalized heart care plans.',
    tag: 'Patient Care',
    image: assetUrl('images/cardiology-consult-patient.jpg'),
  },
];

export const VIDEO_GALLERY_ITEMS: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'Recognizing Early Heart Attack Symptoms & Golden Hour Action',
    duration: '04:30',
    topic: 'Emergency Cardiology',
    summary:
      'Dr. Mahendra Maske explains how to differentiate cardiac chest pain from acidity, critical red-flag signs, and why reaching an ECG-equipped center immediately saves heart muscle.',
    highlights: [
      'Central squeezing chest pressure vs. localized sharp pain',
      'Why diabetic and elderly patients may have atypical breathlessness or sweating',
      'What to do in the first 60 minutes',
    ],
  },
  {
    id: 'vid-2',
    title: 'Understanding 2D Echo, TEE, 3D Echo & Fetal Echocardiography',
    duration: '05:15',
    topic: 'Cardiac Diagnostics',
    summary:
      'A clear walkthrough of when doctors recommend routine 2D Echo, advanced 3D/Transesophageal Echo (TEE), and Fetal Echo during pregnancy.',
    highlights: [
      'Non-invasive, radiation-free ultrasound imaging of heart chambers and valves',
      'Role of Fetal Echo in early congenital defect screening',
      'How Echo guides treatment for valve disease and heart failure',
    ],
  },
  {
    id: 'vid-3',
    title: 'Angiography vs. Angioplasty: What Patients Should Expect',
    duration: '06:00',
    topic: 'Interventional Cardiology',
    summary:
      'Step-by-step patient guide to coronary angiography, radial vs. femoral access, stent placement, and life after angioplasty.',
    highlights: [
      'Diagnostic angiography takes 15–20 minutes under local anesthesia',
      'When stents are recommended vs. medical management alone',
      'Diet, walking, and medication adherence after stenting',
    ],
  },
  {
    id: 'vid-4',
    title: 'Managing Blood Pressure, Cholesterol & Diabetes for a Strong Heart',
    duration: '04:50',
    topic: 'Preventive Cardiology',
    summary:
      'Practical daily strategies for controlling the three silent drivers of coronary artery disease in Indian households.',
    highlights: [
      'Target BP, LDL cholesterol, and HbA1c goals',
      'Salt reduction and healthy cooking oil habits',
      'Why stopping medicines without medical advice is risky',
    ],
  },
];
