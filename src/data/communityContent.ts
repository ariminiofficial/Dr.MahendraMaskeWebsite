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
    slug: 'peripheral-artery-disease-nvaf-world-heart-rhythm-week-2026',
    category: 'News & Events',
    title: 'Peripheral Artery Disease in the NVAF Patient (World Heart Rhythm Week)',
    date: 'June 2026',
    readTime: '3 min read',
    image: assetUrl('images/article-world-heart-rhythm-2026.jpg'),
    excerpt:
      'Published in the World Heart Rhythm Week June 2026 awareness edition, Dr. Mahendra Maske explains why PAD and non-valvular atrial fibrillation (NVAF) require coordinated anticoagulation and vascular care.',
    content: [
      'Peripheral Artery Disease (PAD) develops when atherosclerotic plaque narrows arteries supplying the legs and arms. Because PAD and Non-Valvular Atrial Fibrillation (NVAF) share common risk factors—diabetes, high blood pressure, high cholesterol, and smoking—patients frequently face both conditions simultaneously.',
      'The primary clinical challenge is balancing clot prevention: NVAF requires anticoagulants to reduce stroke risk, while PAD often calls for antiplatelet therapy and vascular follow-up. Combining medications indiscriminately can increase bleeding risk.',
      'Early recognition of leg pain on walking (claudication), careful individualized blood-thinner selection, and structured cardiology follow-up help protect both limbs and brain from embolic events.',
    ],
    keyTakeaways: [
      'PAD and NVAF share major risk factors like hypertension, diabetes, and smoking.',
      'Patients with leg pain on walking and irregular pulse need individualized blood-thinner review.',
      'Featured in the MSN World Heart Rhythm Week June 2026 Public Awareness Initiative.',
    ],
  },
  {
    slug: 'beyond-breathlessness-understanding-pulmonary-hypertension',
    category: 'Blog',
    title: 'Beyond Breathlessness: Understanding Pulmonary Hypertension (PH)',
    date: 'Awareness Feature',
    readTime: '3 min read',
    image: assetUrl('images/article-pulmonary-hypertension.jpg'),
    excerpt:
      'When breathlessness persists or worsens during routine activity, Pulmonary Hypertension (PH)—high pressure in the lung arteries—needs timely echocardiography and evaluation.',
    content: [
      'Breathlessness is often dismissed as ageing, low fitness, or asthma. However, when shortness of breath is persistent, progressive, or limits previously easy activities, Pulmonary Hypertension (PH) should be ruled out.',
      'PH raises pressure inside the pulmonary arteries, forcing the right side of the heart to work harder against resistance. Over time, this right-heart strain can progress to right-heart failure if undiagnosed.',
      'Evaluation starts with a clinical exam, ECG, blood tests (BNP/NT-proBNP), pulmonary function tests, and Echocardiography—and when strongly suspected, right heart catheterization confirms the exact pressures to guide targeted treatment.',
    ],
    keyTakeaways: [
      'Persistent exertional breathlessness, ankle swelling, dizziness, or fatigue warrant evaluation.',
      'Echocardiography estimates pulmonary artery pressure and right-heart function non-invasively.',
      'Early diagnosis protects both lung circulation and heart health.',
    ],
  },
  {
    slug: 'indialive-2025-panellist-drug-coated-balloon-mumbai',
    category: 'News & Events',
    title: '14th IndiaLive 2025 — Panellist on Drug Coated Balloon (Session 10), Mumbai',
    date: '21 Mar 2025',
    readTime: '2 min read',
    image: assetUrl('images/indialive-2025-panel.jpg'),
    excerpt:
      'Dr. Mahendra Motiram Maske served as an invited panellist for Session 10 — "Drug Coated Balloon: Strength without Metal" — in Main Arena 1 at the 14th IndiaLive 2025, Mumbai.',
    content: [
      'At the 14th IndiaLive 2025 interventional cardiology conference (20–23 March 2025, Jio World Convention Centre, Mumbai), Dr. Mahendra Motiram Maske joined a national and international faculty panel for Session 10: "Drug Coated Balloon: Strength without Metal".',
      'Held on Friday, 21 March 2025 in Main Arena 1 alongside moderators Bernardo Cortese and Devkishin Pahlajani, the session examined outcomes of DCB in diffuse/calcified lesions, in-stent restenosis, and de-novo coronary lesions.',
    ],
    keyTakeaways: [
      'Invited faculty panellist at the 14th IndiaLive 2025 (ICFI), Mumbai.',
      'Session focused on stent-less drug-coated balloon angioplasty for complex coronary lesions.',
      'Featured faculty discussions on diffuse/calcified disease and in-stent restenosis.',
    ],
  },
  {
    slug: 'indialive-2025-jio-world-convention-centre-mumbai',
    category: 'News & Events',
    title: '14th IndiaLive 2025 Highlights — Representing Nagpur at Mumbai’s Flagship Cardiology Meet',
    date: 'Mar 2025',
    readTime: '2 min read',
    image: assetUrl('images/indialive-2025-jio-world.jpg'),
    excerpt:
      'Dr. Mahendra Maske represented Nagpur at the 14th IndiaLive 2025 hosted by the Interventional Cardiology Foundation of India (ICFI) in Mumbai.',
    content: [
      'Held from 20th to 23rd March 2025 at the Jio World Convention Centre in Mumbai, the 14th IndiaLive conference brought together leading interventional cardiologists from India and abroad in partnership with SCAI and APSIC.',
      'Dr. Mahendra Maske participated in live-case reviews and academic panel discussions to bring the latest evidence-based coronary and structural heart protocols back to patients in Nagpur and Central India.',
    ],
    keyTakeaways: [
      'Venue: Jio World Convention Centre, Mumbai (20–23 March 2025).',
      'Partner organisations included ICFI, SCAI, and Asian Pacific Society of Interventional Cardiology.',
    ],
  },
  {
    slug: 'pulmonary-hypertension-awareness-month-fullpage-feature',
    category: 'News & Events',
    title: 'Pulmonary Hypertension Awareness Month — Full-Page Expert Feature (Nagpur)',
    date: 'Awareness Edition',
    readTime: '3 min read',
    image: assetUrl('images/news-ph-awareness-fullpage.jpg'),
    excerpt:
      'Featured lead article by Dr. Mahendra Maske in the MSN Pulmonary Hypertension Awareness Month full-page newspaper edition alongside leading Nagpur specialists.',
    content: [
      'As part of the MSN Public Awareness Initiative for Pulmonary Hypertension Awareness Month, Dr. Mahendra Maske authored the lead feature "Beyond Breathlessness: Understanding PH", highlighting why persistent exertional breathlessness should be evaluated beyond routine asthma or ageing.',
      'The full-page awareness spread brought together cardiologists, paediatric cardiologists, and rheumatologists across Nagpur to educate the public on right heart catheterization, congenital heart disease, genetic PAH, diet/exercise, and early diagnosis.',
    ],
    keyTakeaways: [
      'Dr. Mahendra Maske authored the lead top-left column "Beyond Breathlessness: Understanding PH".',
      'Public awareness initiative covering early PH warning signs and echocardiography.',
    ],
  },
  {
    slug: 'central-india-first-non-surgical-mitral-valve-replacement',
    category: 'News & Events',
    title: 'Central India’s First Non-Surgical Mitral Valve Replacement — Navabharat Feature',
    date: 'Feb 2020',
    readTime: '3 min read',
    image: assetUrl('images/news-mitral-valve-2020.jpg'),
    excerpt:
      'Featured in Navabharat Nagpur Metro Edition (21 Feb 2020): the interventional team including Dr. Mahendra Maske replaced a failing mitral valve via catheter without open-heart surgery.',
    content: [
      'A 70-year-old patient with a prior open-heart mitral valve replacement developed valve failure, making repeat open-chest surgery high risk. Using minimally invasive angiography-guided catheter technology, the Nagpur interventional cardiology team performed Central India’s first Made-in-India transcatheter mitral valve replacement.',
      'Featured across Navabharat Nagpur Metro Edition (21 Feb 2020, Page 2), the milestone demonstrated how structural heart interventions bring safer recovery options to elderly patients across Vidarbha and Central India.',
    ],
    keyTakeaways: [
      'Covered in Navabharat Nagpur Metro Edition (21 Feb 2020, Page 2).',
      'Dr. Mahendra Maske served as part of the interventional cardiology team.',
      'Catheter-based valve replacement avoids repeat open-chest surgery in high-risk elderly patients.',
    ],
  },
  {
    slug: 'hindi-press-made-in-india-mitral-valve-transplant-nagpur',
    category: 'News & Events',
    title: 'शहर में बिना ऑपरेशन माइट्रल वॉल्व का प्रत्यारोपण — Hindi Press Coverage',
    date: 'Feb 2020',
    readTime: '2 min read',
    image: assetUrl('images/news-mitral-valve-hindi.jpg'),
    excerpt:
      'Regional Hindi newspaper coverage spotlighting Central India’s first Made-in-India non-surgical mitral valve replacement team in Nagpur, featuring Cardiologist Dr. Mahendra Maske.',
    content: [
      'Published in Nagpur’s regional Hindi press, this article details how a 70-year-old patient who had undergone open-heart valve surgery in 2012 safely received a replacement mitral valve via angiography-guided catheter procedure without repeat open-chest surgery.',
      'The report notes the use of a Made-in-India valve manufactured by Meril and names Cardiologist Dr. Mahendra Maske as part of the multidisciplinary Nagpur cardiac team.',
    ],
    keyTakeaways: [
      'Regional press coverage of the Made-in-India transcatheter mitral valve procedure.',
      'Names Cardiologist Dr. Mahendra Maske among the multidisciplinary heart team.',
    ],
  },
  {
    slug: 'transcatheter-mitral-valve-cath-lab-milestone',
    category: 'News & Events',
    title: 'Inside the Cath Lab: Non-Surgical Mitral Valve Procedure Milestone',
    date: 'Feb 2020',
    readTime: '2 min read',
    image: assetUrl('images/cathlab-valve-procedure.jpg'),
    excerpt:
      'On-site cath lab photograph documenting the Nagpur interventional team during Central India’s landmark transcatheter mitral valve implantation.',
    content: [
      'Captured inside the cardiac catheterization laboratory during the landmark Made-in-India transcatheter mitral valve implantation in Nagpur, this visual highlights the coordinated work of interventional cardiologists, heart surgeons, and cardiac support staff.',
      'Minimally invasive valve procedures allow elderly and high-risk surgical patients to avoid sternotomy and benefit from faster hemodynamic recovery.',
    ],
    keyTakeaways: [
      'Real cath-lab team documentation from Central India’s landmark procedure.',
      'Multidisciplinary coordination improves safety in complex structural interventions.',
    ],
  },
  {
    slug: 'world-nutrition-day-certificate-2021',
    category: 'News & Events',
    title: 'World Nutrition Day Delegate Certificate — “Nutrition and Immunity” (May 2021)',
    date: '28 May 2021',
    readTime: '1 min read',
    image: assetUrl('images/cert-world-nutrition-day-2021.jpg'),
    excerpt:
      'Certificate of participation awarded to Dr. Mahendra Maske for the World Nutrition Day webinar on "Nutrition and Immunity" (28 May 2021).',
    content: [
      'On 28th May 2021, Dr. Mahendra Maske participated as a delegate in the World Nutrition Day academic webinar titled "Nutrition and Immunity", organized under ACE / Alkem Laboratories.',
      'The certificate is signed by Shilpa Joshi (RD, Director, Mumbai Diet and Health Centre) and Dr. Akhilesh Sharma (President & Chief Medical Officer, Alkem Laboratories).',
    ],
    keyTakeaways: [
      'Awarded 28th May 2021 for delegate participation in "Nutrition and Immunity".',
      'Reflects ongoing focus on preventive nutrition and immunity alongside cardiac care.',
    ],
  },
  {
    slug: 'free-cardiac-screening-camp-300-patients-pandhurna',
    category: 'News & Events',
    title: 'Free Cardiac Check-Up Camp: 300+ Residents Screened in Pandhurna',
    date: 'Community Camp',
    readTime: '2 min read',
    image: assetUrl('images/news-free-cardiac-camp-300.jpg'),
    excerpt:
      'Covered by Dainik Jagran: Dr. Mahendra Maske and specialist doctors conducted free ECG, BP, sugar screening, and cardiac consultations for 300+ citizens.',
    content: [
      'In association with Shri Gurudev Seva Mandal, Pandhurna, Nagpur super-specialists led by Cardiologist Dr. Mahendra Maske conducted a one-day free heart screening camp offering ECG, blood pressure measurement, blood sugar testing, and guidance on angioplasty, pacemaker, bypass, and valve care.',
      'Over 300 residents availed free screening and preventive heart health counseling during the outreach initiative.',
    ],
    keyTakeaways: [
      '300+ citizens received free ECG, BP, sugar tests, and cardiac consultation.',
      'Preventive community outreach strengthens early heart disease detection across Vidarbha.',
    ],
  },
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
      'Having performed and assisted over 300 mitral, aortic, and pulmonary valvuloplasties—and published clinical data on Inoue balloon pulmonary valvuloplasty—Dr. Mahendra Maske emphasizes early echocardiographic evaluation so eligible patients can benefit before heart muscle strain worsens.',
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
    id: 'gal-indialive-panel',
    category: 'Academic & Conferences',
    title: 'Panellist — 14th IndiaLive 2025, Mumbai',
    caption: 'Session 10: Drug Coated Balloon — Strength without Metal, Main Arena 1, Jio World Convention Centre (21 March 2025).',
    tag: 'IndiaLive 2025',
    image: assetUrl('images/indialive-2025-panel.jpg'),
  },
  {
    id: 'gal-indialive-photo',
    category: 'Academic & Conferences',
    title: 'Dr. Mahendra Maske at 14th IndiaLive 2025',
    caption: 'Representing Nagpur at India’s premier national interventional cardiology summit.',
    tag: 'Conference',
    image: assetUrl('images/indialive-2025-dr-maske.jpg'),
  },
  {
    id: 'gal-cathlab-portrait',
    category: 'Patient Care',
    title: 'Dr. Mahendra Maske — Interventional Cath Lab',
    caption: 'Consultant Interventional Cardiologist with live coronary angiography workstation.',
    tag: 'Cath Lab',
    image: assetUrl('images/dr-mahendra-cathlab-portrait.jpg'),
  },
  {
    id: 'gal-valve-procedure',
    category: 'Patient Care',
    title: 'Transcatheter Mitral Valve Procedure in Progress',
    caption: 'Nagpur interventional team performing minimally invasive valve replacement via catheter.',
    tag: 'Valve Procedure',
    image: assetUrl('images/cathlab-valve-procedure.jpg'),
  },
  {
    id: 'gal-valve-implant',
    category: 'Patient Care',
    title: 'Artificial Mitral Valve Implant Preparation',
    caption: 'Close-up of the transcatheter valve prosthesis prior to deployment.',
    tag: 'Device Care',
    image: assetUrl('images/mitral-valve-implant.jpg'),
  },
  {
    id: 'gal-press-mitral-navabharat',
    category: 'Academic & Conferences',
    title: 'Navabharat Feature — Non-Surgical Mitral Valve Transplant',
    caption: '21 Feb 2020 Nagpur Metro Edition coverage of Central India’s first Made-in-India mitral valve replacement.',
    tag: 'Press Coverage',
    image: assetUrl('images/news-mitral-valve-2020.jpg'),
  },
  {
    id: 'gal-press-camp',
    category: 'Patient Care',
    title: 'Free Cardiac Screening Camp — 300+ Residents',
    caption: 'Dainik Jagran coverage of the Pandhurna heart camp offering ECG, BP, sugar tests & consultations.',
    tag: 'Health Camp',
    image: assetUrl('images/news-free-cardiac-camp-300.jpg'),
  },
  {
    id: 'gal-cert-nutrition',
    category: 'Academic & Conferences',
    title: 'World Nutrition Day Certificate (May 2021)',
    caption: 'Certificate of Participation — "Nutrition and Immunity" webinar delegate.',
    tag: 'Certificate',
    image: assetUrl('images/cert-world-nutrition-day-2021.jpg'),
  },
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
    caption: '10,000+ coronary interventions performed and assisted across simple and bifurcation lesions.',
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
