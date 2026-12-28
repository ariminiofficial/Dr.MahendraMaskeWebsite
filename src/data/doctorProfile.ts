import { assetUrl } from '../utils/asset';

export interface EducationItem {
  period: string;
  degree: string;
  field: string;
  institution: string;
  university?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  department?: string;
  organization: string;
  location: string;
  current?: boolean;
}

export interface PublicationItem {
  authors: string;
  title: string;
  journal: string;
  year: string;
  details: string;
  url: string;
  doi?: string;
  sourceLabel: string;
}

export interface PresentationItem {
  title: string;
  conference: string;
  date: string;
}

export interface SpecialisationCard {
  title: string;
  summary: string;
  metric?: string;
  slug: string;
}

export interface AchievementItem {
  title: string;
  subtitle: string;
  year: string;
  description: string;
  image?: string;
}

export const DOCTOR_PROFILE = {
  name: 'Dr. Mahendra M. Maske',
  shortName: 'Dr. Mahendra Maske',
  credentials: 'MBBS, MD (General Medicine), DM (Cardiology)',
  title: 'Physician, Intensivist & Consultant Interventional Cardiologist',
  directorTitle: 'Director — Infinity Clinics (Heart & Multispeciality Diagnostic Research Centre)',
  mmcRegNo: '2011/05/1726',
  csiMembership: 'Member, Cardiological Society of India (CSI) — Since 2018',
  experienceYears: '15+ Years',
  verifiedExperienceNote: 'Clinical practice since April 2010 • Cardiology specialist since September 2015',
  ekaExperienceYears: '15+ Years',
  languages: ['English', 'Hindi (हिंदी)', 'Marathi (मराठी)', 'Odia (ଓଡ଼ିଆ)'],
  photoPath: assetUrl('images/dr-mahendra-maske.jpg'),
  cathLabPhotoPath: assetUrl('images/dr-mahendra-cathlab.jpg'),
  intro:
    'Dr. Mahendra M. Maske is recognized as the Best Cardiologist in Nagpur—a Consultant Interventional Cardiologist, Physician, and Intensivist based in Nagpur, Maharashtra. As the Director of Infinity Clinics — Heart & Multispeciality Diagnostic Research Centre, he combines academic rigor from Government Medical College & Super Speciality Hospital, Nagpur with compassionate, evidence-based adult and paediatric cardiac care.',
  careerObjective:
    'Dedicated to delivering comprehensive adult and paediatric cardiology care—spanning preventive heart check-ups, advanced non-invasive imaging, critical care management, and complex coronary, structural, and peripheral interventions—with clarity, ethics, and patient-first precision.',
  emails: ['mahendramm22@gmail.com', 'mahen_22meanit@yahoo.com'],
  primaryPhone: '+91 88887 97624',
  secondaryPhone: '+91 98237 67986',
  whatsappNumber: '918888797624',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100084341974280',
    ekaCare: 'https://www.eka.care/doctor/dr-mahendra-maske-cardiologist-nagpur',
    researchGate: 'https://www.researchgate.net/profile/Mahendra-Maske',
  },
  clinic: {
    name: 'Infinity Clinics',
    subtitle: 'Heart & Multispeciality Diagnostic Research Centre',
    addressLine1: '55, Omkar Nagar, Besides South Point School',
    addressLine2: 'Ring Road, Manewada Layout, Nagpur – 440027',
    stateCountry: 'Maharashtra, India',
    fullAddress:
      '55, Omkar Nagar, Besides South Point School, Ring Road, Manewada Layout, Nagpur – 440027, Maharashtra',
    coordinates: { lat: 21.1050835, lng: 79.0965655 },
    googleMapsUrl: 'https://maps.app.goo.gl/af9UgPJPhsFoGipq9',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=INFINITY+CLINICS,+21.1050835,79.0965655&z=17&output=embed',
    opdHours: [
      { days: 'Monday – Friday', time: 'Morning & Evening OPD (By Appointment & Walk-in)' },
      { days: 'Saturday', time: 'OPD Consultation & Diagnostics' },
      { days: 'Emergency Cardiac Support', time: '24×7 Urgent Cardiac Guidance & Referral Coordination' },
    ],
    facilities: [
      'Cardiology & Physician OPD Consultation',
      '12-Lead ECG & Cardiac Risk Screening',
      'Adult, Paediatric, 3D, Transesophageal (TEE) & Fetal Echocardiography',
      'Treadmill Stress Testing (TMT) & Dobutamine Stress Echo (DSE)',
      'Holter Monitoring & Ambulatory BP Evaluation',
      'In-house X-Ray, BP & Blood Sugar Testing',
      'In-house Pharmacy & Pathology Coordination',
      'Wheelchair-Accessible Entrance, Elevator, Seating & Restroom',
      'UPI, Credit/Debit Cards, Netbanking & Cash Accepted',
    ],
  },
  stats: [
    {
      value: '10000+',
      label: 'Angioplasties & Angiographies',
      detail: 'Simple to complex coronary interventions performed and assisted independently',
    },
    {
      value: '300+',
      label: 'Balloon Valvuloplasties',
      detail: 'Combined mitral, aortic, and pulmonary valvular interventions',
    },
    {
      value: '300+',
      label: 'Permanent Pacemakers',
      detail: 'Permanent & temporary pacemaker implantations for rhythm disorders',
    },
    {
      value: '15+ Yrs',
      label: 'Clinical Experience',
      detail: 'Adult & paediatric cardiology, ICU critical care & academic faculty',
    },
  ],
  education: [
    {
      period: '2015 – 2018',
      degree: 'D.M. (Doctorate of Medicine)',
      field: 'Cardiology',
      institution: 'Government Medical College & Super Speciality Hospital, Nagpur',
      university: 'Maharashtra University of Health Sciences (MUHS), Nashik',
    },
    {
      period: '2012 – 2015',
      degree: 'M.D. (Doctor of Medicine)',
      field: 'General Medicine',
      institution: 'Department of Medicine, VSS Medical College, Burla, Sambalpur',
      university: 'Odisha',
    },
    {
      period: '2005 – 2011',
      degree: 'M.B.B.S.',
      field: 'Bachelor of Medicine & Bachelor of Surgery',
      institution: 'RCSM Government Medical College, Kolhapur',
      university: 'Maharashtra University of Health Sciences (MUHS), Nashik',
    },
  ] as EducationItem[],
  experience: [
    {
      period: 'Feb 2022 – Present',
      role: 'Director & Consultant Interventional Cardiologist',
      department: 'Cardiology & Multispeciality Diagnostics',
      organization: 'Infinity Clinics — Heart & Multispeciality Diagnostic Research Centre',
      location: 'Omkar Nagar, Manewada Ring Road, Nagpur',
      current: true,
    },
    {
      period: 'Dec 2019 – Mar 2021',
      role: 'Consultant Interventional Cardiologist',
      department: 'Department of Cardiology',
      organization: 'New Era Hospital & Research Institute',
      location: 'Queta Colony, Lakadganj, Nagpur',
    },
    {
      period: 'Oct 2018 – Nov 2019',
      role: 'Assistant Professor',
      department: 'Department of Cardiology',
      organization: 'Government Medical College & Super Speciality Hospital (GMC-SSH)',
      location: 'Nagpur, Maharashtra',
    },
    {
      period: 'Sep 2015 – Sep 2018',
      role: 'Senior Resident Doctor',
      department: 'Department of Cardiology',
      organization: 'Government Medical College & Super Speciality Hospital (GMC-SSH)',
      location: 'Nagpur, Maharashtra',
    },
    {
      period: 'Aug 2012 – Aug 2015',
      role: 'Junior Resident Doctor',
      department: 'Department of Medicine',
      organization: 'VSS Medical College, Burla',
      location: 'Sambalpur, Odisha',
    },
    {
      period: 'Apr 2010 – Mar 2011',
      role: 'Medical Intern',
      department: 'All Clinical Specialities',
      organization: 'RCSM Government Medical College',
      location: 'Kolhapur, Maharashtra',
    },
  ] as ExperienceItem[],
  clinicalSkills: [
    'Coronary Angiography & Angioplasty — Independently performed and assisted over 10,000 simple to complex coronary angioplasties.',
    'Balloon Valvuloplasty — Performed and assisted more than 300 mitral, aortic, and pulmonary valvuloplasties combined.',
    'Pacemaker Implantation — Performed more than 300 permanent pacemaker implantations as well as temporary pacing.',
    'Emergency Cardiac Procedures — Diagnostic & therapeutic pericardiocentesis for cardiac tamponade, temporary pacemaker, intra-aortic balloon pump (IABP) insertion, central line & arterial line insertions.',
    'Peripheral Vascular Interventions — Catheter-directed thrombolysis (CDT) and peripheral angioplasty (lower limb, upper limb, and carotid).',
    'Congenital Heart Interventions — ASD device closure, VSD device closure, and PDA device closure.',
    'Comprehensive Echocardiography — Routine Adult & Paediatric Echo, Transesophageal Echo (TEE), 3D Echo, and Fetal Echo.',
    'Non-Invasive Cardiac Testing — Treadmill Stress Testing (TMT), Dobutamine Stress Echo (DSE), and 24-hour Holter monitoring.',
    'Critical Care & ICU Management — Comprehensive care of acute coronary syndromes, heart failure, cardiogenic shock, pulmonary embolism, pulmonary arterial hypertension, and valvular heart disease.',
  ],
  publications: [
    {
      authors: 'Meher S, Patel S, Das K, Dehury S, Jit BP, Maske MM, Das P, Dash BP, Mohanty PK',
      title:
        'Association of Plasma Homocysteine level with vaso-occlusive crisis in Sickle cell anemia patients of Odisha, India',
      journal: 'Annals of Hematology',
      year: 'October 2019',
      details: 'Vol. 98, pp. 2257–2265 • PMID: 31440800',
      doi: '10.1007/s00277-019-03776-x',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31440800/',
      sourceLabel: 'PubMed',
    },
    {
      authors:
        'Mahendra Maske, Pradeep Deshmukh, Mukund Deshpande, Sunil Washimkar, Bhavesh Patel, Rohan Parikh, Amey Beedkar',
      title: 'Evaluation of Bifurcation Stenting techniques at Central India',
      journal: 'International Journal of Scientific Research',
      year: 'January 2018',
      details: 'Vol. VII, Issue I • Original Clinical Study',
      url: 'https://scholar.google.com/scholar?q=%22Evaluation+of+Bifurcation+Stenting+techniques+at+Central+India%22+Maske',
      sourceLabel: 'Google Scholar',
    },
    {
      authors:
        'Parikh R, Chaurasia S, Tiwari A, Maske M, Talaviya B, Washimkar S, Deshmukh P, Deshpande M',
      title: 'Mitral valve disease with acquired palmoplantar keratoderma: p734',
      journal: 'European Heart Journal — Cardiovascular Imaging',
      year: 'December 2017',
      details: 'Vol. 18, Issue suppl_3, p. iii174',
      doi: '10.1093/ehjci/jex266',
      url: 'https://doi.org/10.1093/ehjci/jex266',
      sourceLabel: 'Oxford Academic',
    },
    {
      authors: 'Maske M, Bhavesh T, Deshmukh PP, Deshpande MA, Washimkar S',
      title:
        'Percutaneous balloon valvuloplasty with Inoue balloon catheter technique for pulmonary valve stenosis in adolescent and adults',
      journal: 'International Journal of Scientific Research',
      year: 'June 2017',
      details: 'Clinical Valvular Study',
      url: 'https://scholar.google.com/scholar?q=%22Percutaneous+balloon+valvuloplasty+with+Inoue+balloon+catheter+technique%22+Maske',
      sourceLabel: 'Google Scholar',
    },
    {
      authors:
        'Maske M, Talaviya B, Parikh R, Beedkar A, Washimkar S, Deshmukh P, Deshpande M',
      title: 'Ebstein’s Anomaly – A Rare Finding in Congenital Rubella Syndrome (CRS)',
      journal: 'Vidarbha Journal of Internal Medicine',
      year: 'January 2017',
      details: 'Vol. 22, pp. 99–100',
      url: 'https://scholar.google.com/scholar?q=%22Ebstein%27s+Anomaly%22+%22Congenital+Rubella+Syndrome%22+Maske',
      sourceLabel: 'Google Scholar',
    },
    {
      authors:
        'Maske M, Parikh RP, Beedkar A, Talaviya B, Washimkar S, Deshmukh P, Deshpande M',
      title: 'Octopus around heart: A Case Report',
      journal: 'International Journal of Biomedical and Advance Research',
      year: 'June 2016',
      details: '7(6): 298–299',
      doi: '10.7439/ijbar.v7i6.3370',
      url: 'https://doi.org/10.7439/ijbar.v7i6.3370',
      sourceLabel: 'View DOI',
    },
    {
      authors: 'Maske M, Beedkar A, Pawar P, Pusate A, Washimkar S, Deshmukh P, Deshpande M',
      title: 'Mass here, mass there and mass everywhere',
      journal: 'Journal of Echocardiography',
      year: 'April 2016',
      details: 'Vol. 14(2), pp. 93–94',
      doi: '10.1007/s12574-016-0289-1',
      url: 'https://doi.org/10.1007/s12574-016-0289-1',
      sourceLabel: 'Springer • DOI',
    },
  ] as PublicationItem[],
  presentations: [
    {
      title: 'Case Presentation — Retrieval of broken Zogbi wire',
      conference: 'IndiaLive 2017 (National Interventional Cardiology Conference)',
      date: '2017',
    },
    {
      title: 'Case Presentation — Left Main Spasm',
      conference: 'CSI Annual Conference — Kolkata',
      date: '2017',
    },
    {
      title: 'Case Presentation — Left Main Stenting',
      conference: 'Cardiological Society of India (CSI) Meet — Vidarbha Chapter',
      date: 'November 2017',
    },
    {
      title: 'Case Presentation — Femoral Artery Stenting',
      conference: 'NEW 2017 Vascular & Endovascular Meet',
      date: 'September 2017',
    },
    {
      title: 'Case Presentation — Two Coronary Anomalies: Which to Address?',
      conference: 'Cardiological Society of India (CSI) Meet — Vidarbha Chapter',
      date: 'May 2017',
    },
  ] as PresentationItem[],
  workshops: [
    { name: 'SPEED Cardiology Workshop', location: 'Bangalore', year: '2018' },
    { name: 'Madras Medical Mission Cardiology Program', location: 'Chennai', year: 'Jan 2018' },
    { name: 'Master Teachers Training Programme in Cardiology', location: 'India', year: 'Mar 2017' },
    { name: 'Scholastics 2017 — KEM Hospital', location: 'Mumbai', year: 'Feb 2017' },
    { name: 'Face the Examiner Cardiology Workshop', location: 'Hyderabad', year: 'Feb 2017' },
    { name: 'Transesophageal Echocardiography (TEE) Workshop', location: 'Nagpur', year: 'Jan 2017' },
    { name: 'Back to Basics Cardiology Workshop', location: 'Pune', year: 'Jan 2017' },
    { name: 'Research Methodology Workshop', location: 'Nagpur', year: 'Sep 2016' },
    { name: 'Echocardiography (ECHO) Workshop', location: 'Nagpur', year: '2016' },
  ],
  specialisations: [
    {
      title: 'Coronary Angiography & Angioplasty',
      summary: 'Simple to complex coronary interventions including bifurcation stenting and primary angioplasty for acute heart attacks.',
      metric: '10000+ Cases',
      slug: 'angioplasty',
    },
    {
      title: 'Balloon Valvuloplasty',
      summary: 'Catheter-based opening of narrowed mitral, aortic, and pulmonary heart valves including Inoue balloon technique.',
      metric: '300+ Cases',
      slug: 'balloon-valvuloplasty',
    },
    {
      title: 'Pacemaker & ICD Implantation',
      summary: 'Permanent and temporary pacemaker implants plus defibrillator/resynchronization therapy for rhythm disorders.',
      metric: '300+ Implants',
      slug: 'pacemaker-implantation',
    },
    {
      title: 'Congenital Heart Device Closures',
      summary: 'Non-surgical ASD, VSD, and PDA device closures for children and adults under Echo and fluoroscopic guidance.',
      slug: 'device-closure',
    },
    {
      title: 'Peripheral Vascular & CDT',
      summary: 'Lower limb, upper limb, and carotid angioplasty alongside catheter-directed thrombolysis for acute vascular clots.',
      slug: 'peripheral-arterial-disease',
    },
    {
      title: 'Advanced Echocardiography',
      summary: 'Adult & Paediatric 2D Colour Doppler, 3D Echo, Transesophageal Echo (TEE), and prenatal Fetal Echocardiography.',
      slug: 'echocardiogram',
    },
    {
      title: 'Non-Invasive Cardiac Testing',
      summary: '12-Lead ECG, Treadmill Stress Testing (TMT), Dobutamine Stress Echo (DSE), and 24-hour Holter rhythm monitoring.',
      slug: 'stress-testing',
    },
    {
      title: 'ICU & Emergency Cardiac Care',
      summary: 'Pericardiocentesis for cardiac tamponade, IABP support, acute heart failure, pulmonary embolism, and shock management.',
      slug: 'heart-attack',
    },
  ] as SpecialisationCard[],
  memberships: [
    {
      title: 'Maharashtra Medical Council (MMC)',
      detail: 'Registered Medical Practitioner • Reg. No. 2011/05/1726',
      since: 'Verified Registration',
    },
    {
      title: 'Cardiological Society of India (CSI)',
      detail: 'Active Member • National & Vidarbha Chapter Presenter',
      since: 'Since 2018',
    },
  ],
  achievements: [
    {
      title: 'Panellist — 14th IndiaLive 2025',
      subtitle: 'Jio World Convention Centre, Mumbai',
      year: 'March 2025',
      description:
        'Invited national panellist for Session 10: "Drug Coated Balloon: Strength without Metal" at Main Arena 1, IndiaLive 2025.',
      image: assetUrl('images/indialive-2025-panel.jpg'),
    },
    {
      title: 'Central India’s First Non-Surgical Mitral Valve Transplant Team',
      subtitle: 'Featured in Navabharat Nagpur Metro Edition',
      year: 'Feb 2020',
      description:
        'Part of the interventional cardiology team at New Era Hospital, Lakadganj performing Central India’s first catheter-based artificial mitral valve replacement without open-heart surgery.',
      image: assetUrl('images/news-mitral-valve-2020.jpg'),
    },
    {
      title: 'World Heart Rhythm Week Feature Author',
      subtitle: 'MSN Public Awareness Initiative',
      year: 'June 2026',
      description:
        'Authored "Peripheral Artery Disease in the NVAF Patient" in the World Heart Rhythm Week June 2026 clinical awareness edition.',
      image: assetUrl('images/article-world-heart-rhythm-2026.jpg'),
    },
    {
      title: 'Pulmonary Hypertension Awareness Columnist',
      subtitle: 'MSN Pulmonary Hypertension Awareness Month',
      year: 'Awareness Feature',
      description:
        'Authored "Beyond Breathlessness: Understanding PH", highlighting early diagnosis and echocardiography evaluation for pulmonary hypertension.',
      image: assetUrl('images/article-pulmonary-hypertension.jpg'),
    },
    {
      title: 'Free Cardiac Check-up Camp — 300+ Residents Screened',
      subtitle: 'Dainik Jagran Coverage • Pandhurna',
      year: 'Community Outreach',
      description:
        'Led free heart screening (ECG, BP, blood sugar & specialist consultation) for 300+ patients organized by Shri Gurudev Seva Mandal, Pandhurna.',
      image: assetUrl('images/news-free-cardiac-camp-300.jpg'),
    },
    {
      title: 'Mitral Valve Replacement — Regional Press Feature',
      subtitle: 'Hindi Daily Feature Coverage, Nagpur',
      year: 'Feb 2020',
      description:
        'Additional press coverage recognizing the Nagpur interventional team for performing Central India’s first Made-in-India non-surgical mitral valve replacement.',
      image: assetUrl('images/news-mitral-valve-hindi.jpg'),
    },
  ] as AchievementItem[],
  certificates: [
    {
      title: 'World Nutrition Day — Certificate of Participation',
      issuer: 'Mumbai Diet and Health Centre & Alkem Laboratories (ACE ALTIS)',
      date: '28 May 2021',
      detail: 'Delegate participation in the webinar on "Nutrition and Immunity".',
      image: assetUrl('images/cert-world-nutrition-day-2021.jpg'),
    },
  ],
};
