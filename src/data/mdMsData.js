export const mdMsQuickLinks = [
  { id: 'understanding', href: '/md-ms-admission#understanding', icon: '\u2695', label: 'MD vs MS Specialisations' },
  { id: 'md-specs', href: '/md-ms-admission#md-specs', icon: '\u{1FA7A}', label: 'MD Specialisations', filter: 'md-clinical' },
  { id: 'ms-specs', href: '/md-ms-admission#ms-specs', icon: '\u{1FA79}', label: 'MS Surgical Branches', filter: 'ms-surgical' },
  { id: 'seat-matrix', href: '/md-ms-admission#seat-matrix', icon: '\u{1F4C4}', label: 'Seat Matrix & Quotas' },
  { id: 'neet-pg-strategy', href: '/md-ms-admission#neet-pg-strategy', icon: '\u{1F4C8}', label: 'Counselling Strategy' },
  { id: 'faq-section', href: '/md-ms-admission#faq-section', icon: '\u2753', label: 'FAQs' },
];

export const mdMsHeroStats = [
  { target: 70000, suffix: '+', label: 'PG Medical Seats' },
  { target: 1000, suffix: '+', label: 'Doctors Guided' },
  { target: 200, suffix: '+', label: 'Medical Colleges' },
  { target: 96, suffix: '%', label: 'Allotment Success' },
];

export const mdMsKeyFacts = [
  { label: 'Total PG Seats in India', value: '~70,000+ (MD/MS Seats)', tone: 'gold' },
  { label: 'Conducting Examination', value: 'NBEMS / NTA' },
  { label: 'Counselling Authorities', value: 'MCC (AIQ/Deemed) + State DME' },
  { label: 'Degree Duration', value: '3 Years (MD / MS)' },
  { label: 'Eligibility Requirement', value: 'MBBS + 1 Yr Internship + NEET PG', tone: 'green' },
  { label: 'Management Quota Seats', value: 'Available Across 200+ Colleges', tone: 'gold' },
  { label: 'Stipend in PG', value: 'As Per NMC / State Norms', tone: 'green' },
];

export const mdMsDegreeComparisons = [
  {
    variant: 'card-md',
    icon: '\u{1FA7A}',
    tag: 'Non-Surgical Medical',
    title: 'MD — Doctor of Medicine',
    descriptionLead: 'MD is a 3-year postgraduate clinical qualification for ',
    descriptionStrong: 'non-surgical specialisations',
    descriptionEnd:
      '. Physicians focus on patient diagnostics, pharmacological therapies, critical medicine, and disease protocols.',
    branches:
      'General Medicine, Dermatology (DVL), Radio-Diagnosis, Paediatrics, Psychiatry, Anaesthesiology, Pathology, Community Medicine.',
    highlightLabel: 'Gateway to DM:',
    highlightText: 'Cardiology, Neurology, Gastroenterology, Nephrology super-specialties.',
  },
  {
    variant: 'card-ms',
    icon: '\u{1FA79}',
    tag: 'Surgical Specialisations',
    title: 'MS — Master of Surgery',
    descriptionLead: "MS is a 3-year master's degree focusing on ",
    descriptionStrong: 'surgical procedures, operative trauma, and procedural interventions',
    descriptionEnd:
      '. Demands high manual precision and extensive operating theater training.',
    branches:
      'General Surgery, Orthopaedics, Obstetrics & Gynaecology (OBG), Ophthalmology (Eye), ENT (Otorhinolaryngology).',
    highlightLabel: 'Gateway to MCh:',
    highlightText: 'Urology, Neurosurgery, Surgical Oncology, Plastic Surgery, CTVS.',
  },
];

export const mdMsFilterTabs = [
  { id: 'all', label: 'All Branches (13)' },
  { id: 'md-clinical', label: 'Top Clinical MD' },
  { id: 'ms-surgical', label: 'Surgical MS' },
  { id: 'high-roi', label: 'High Clinical Scope' },
  { id: 'work-life', label: 'Best Work-Life Balance' },
  { id: 'paraclinical', label: 'Diagnostic & Para-Clinical' },
];

export const mdMsSpecialisations = [
  {
    title: 'MD — General Medicine',
    subtitle: 'The mother of all medical postgraduate degrees',
    icon: '\u{1FA7A}',
    gradient: 'linear-gradient(135deg, #1e3a5f, #2563eb)',
    categories: ['md-clinical', 'high-roi'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'Very High — Top 5%', tone: 'cutoff-high' },
      { label: 'Practice Model', value: 'Hospital Consultant & OPD' },
      { label: 'Clinical Scope', value: 'Multisystem & Critical Care' },
      { label: 'Super-Specialty', value: 'DM Cardiology, Nephro, Neuro' },
    ],
    badges: [
      { text: '\u{1F525} Highest Demand', tone: 'demand-extreme' },
      { text: 'DM Gateway', tone: 'demand-blue' },
    ],
    description:
      'The most versatile PG qualification. An MD physician can diagnose and treat comprehensive multisystem disorders. Immense clinical authority, steady patient footfall, and the essential stepping stone to DM sub-specialties.',
  },
  {
    title: 'MD — Dermatology, Venereology & Leprosy (DVL)',
    subtitle: "India's most coveted lifestyle & clinical branch",
    icon: '\u2728',
    gradient: 'linear-gradient(135deg, #7c2d12, #ea580c)',
    categories: ['md-clinical', 'high-roi', 'work-life'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'Extremely High — Top 2%', tone: 'cutoff-high' },
      { label: 'Practice Model', value: 'Daycare Clinic & Procedures' },
      { label: 'Aesthetics & Cosmetology', value: 'Lasers, Dermato-Surgery, Trichology' },
      { label: 'Work-Life Balance', value: 'Exceptional (No Night Emergencies)', tone: 'cutoff-green' },
    ],
    badges: [
      { text: '\u{1F48E} Most Coveted', tone: 'demand-extreme' },
      { text: '\u2600 10/10 Lifestyle', tone: 'demand-high' },
    ],
    description:
      'Combines clinical dermatology with the booming aesthetics sector (Lasers, Botox, Fillers, Hair Transplants). Zero emergency night calls, relaxed OPD hours, and extraordinary private clinic growth.',
  },
  {
    title: 'MD — Radio-Diagnosis (Radiology)',
    subtitle: 'High-tech diagnostic imaging & intervention',
    icon: '\u{1F52C}',
    gradient: 'linear-gradient(135deg, #111827, #374151)',
    categories: ['md-clinical', 'high-roi', 'work-life', 'paraclinical'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'Very High — Top 4%', tone: 'cutoff-high' },
      { label: 'Practice Model', value: 'Diagnostic Centers & Hospitals' },
      { label: 'Specialty Tracks', value: 'CT/MRI, Interventional Radiology' },
      { label: 'Teleradiology Flexibility', value: 'Work From Anywhere', tone: 'cutoff-green' },
    ],
    badges: [
      { text: '\u26A1 High Tech & AI', tone: 'demand-gold' },
      { text: '\u{1F30E} Remote Teleradiology', tone: 'demand-high' },
    ],
    description:
      'Radiologists interpret CT, MRI, Ultrasound, PET scans, and perform minimally invasive vascular interventions. Minimal direct patient bedside duties, high institutional demand, and strong teleradiology freelancing flexibility.',
  },
  {
    title: 'MD — Paediatrics',
    subtitle: 'Child & neonatal health specialist',
    icon: '\u{1F476}',
    gradient: 'linear-gradient(135deg, #065f46, #059669)',
    categories: ['md-clinical'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'High — Top 15%', tone: 'cutoff-med' },
      { label: 'Practice Model', value: 'Private OPD & Maternity Tie-Ups' },
      { label: 'Intensive Care', value: 'NICU / PICU Management' },
      { label: 'Super-Specialty', value: 'DM Paediatric Cardio / Neuro' },
    ],
    badges: [
      { text: '\u2764 Deeply Fulfilling', tone: 'demand-high' },
      { text: 'NICU Demand', tone: 'demand-blue' },
    ],
    description:
      'Child health specialists enjoy massive community trust and repeat patient loyalty across Tier-1, Tier-2, and Tier-3 cities in India. Expanding into Neonatology (NICU) multiplies institutional demand rapidly.',
  },
  {
    title: 'MD — Psychiatry',
    subtitle: 'Mental healthcare — the fastest-growing frontier',
    icon: '\u{1F9E0}',
    gradient: 'linear-gradient(135deg, #4a1d96, #7c3aed)',
    categories: ['md-clinical', 'work-life'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'Moderate — Top 30%', tone: 'cutoff-med' },
      { label: 'Practice Model', value: 'Clinical & Tele-Consultations' },
      { label: 'Sub-Specialties', value: 'Child Psych, Addiction, Neuro-Psych' },
      { label: 'Work-Life Balance', value: 'Excellent — High Flexibility', tone: 'cutoff-green' },
    ],
    badges: [
      { text: '\u{1F4F2} Telepsychiatry Boom', tone: 'demand-blue' },
      { text: 'Accessible Cutoff', tone: 'demand-high' },
    ],
    description:
      'The mental health revolution in India has created severe demand for psychiatrists. Excellent work-life balance, zero physical emergencies, and the unmatched ability to build large online tele-mental health practices.',
  },
  {
    title: 'MD — Anaesthesiology',
    subtitle: 'The backbone of surgical operations & critical care',
    icon: '\u{1FA78}',
    gradient: 'linear-gradient(135deg, #134e4a, #0d9488)',
    categories: ['md-clinical', 'paraclinical'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'Moderate — Top 25%', tone: 'cutoff-med' },
      { label: 'Practice Model', value: 'Hospital Retainer & OT On-Call' },
      { label: 'Critical Care', value: 'Intensivist / Pain Management' },
      { label: 'Super-Specialty', value: 'DM Critical Care, Cardiac Anaesthesia' },
    ],
    badges: [
      { text: '\u{1F691} Zero Unemployment', tone: 'demand-extreme' },
      { text: 'Per-Case Flexibility', tone: 'demand-blue' },
    ],
    description:
      'Every major surgery requires an anaesthesiologist. Beyond the OT, anaesthesiologists head ICUs, pain clinics, and trauma units. Highly respected, flexible freelance per-case models with zero clinic overhead.',
  },
  {
    title: 'MD — Pathology',
    subtitle: 'Diagnostic laboratory medicine & healthcare leadership',
    icon: '\u{1F9EA}',
    gradient: 'linear-gradient(135deg, #1e1b4b, #3730a3)',
    categories: ['paraclinical', 'high-roi', 'work-life'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'Accessible — Top 50%', tone: 'cutoff-green' },
      { label: 'Practice Model', value: 'Diagnostic Lab Head / Chain' },
      { label: 'Sub-Specialties', value: 'Histopathology, Oncopathology' },
      { label: 'Work Schedule', value: 'Predictable Daytime Hours', tone: 'cutoff-green' },
    ],
    badges: [
      { text: '\u{1F4BC} Diagnostic Entrepreneurship', tone: 'demand-gold' },
      { text: '\u23F0 No Night Shifts', tone: 'demand-high' },
    ],
    description:
      'Pathology is ideal for healthcare leadership and diagnostic entrepreneurship. Setting up a diagnostic center offers scalable scope. Zero emergency night shifts, predictable working hours, and strong institutional demand.',
  },
  {
    title: 'MD — Community Medicine (PSM)',
    subtitle: 'Public health leadership, WHO/UNICEF & academia',
    icon: '\u{1F30D}',
    gradient: 'linear-gradient(135deg, #14532d, #166534)',
    categories: ['paraclinical', 'work-life'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'Very Accessible — Top 65%', tone: 'cutoff-green' },
      { label: 'Practice Model', value: 'Govt Officer & Academic Faculty' },
      { label: 'Global Bodies', value: 'WHO, UNICEF, Health Policy' },
      { label: 'Academic Rank', value: 'Assistant / Associate Professor' },
    ],
    badges: [
      { text: '\u{1F3EB} Teaching & Govt', tone: 'demand-blue' },
      { text: 'Stress-Free', tone: 'demand-high' },
    ],
    description:
      'Ideal for doctors seeking public policy influence, research, NGO health projects, and tenure-track faculty positions in government and private medical colleges with regular government gazetted officer status.',
  },
  {
    id: 'ms-specs',
    title: 'MS — General Surgery',
    subtitle: 'The foundation of all surgical careers',
    icon: '\u{1FA79}',
    gradient: 'linear-gradient(135deg, #7f1d1d, #b91c1c)',
    categories: ['ms-surgical', 'high-roi'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'High — Top 10%', tone: 'cutoff-high' },
      { label: 'Practice Model', value: 'Operating Surgeon & Nursing Home' },
      { label: 'Super-Specialty (MCh)', value: 'Urology, Neurosurgery, Onco' },
      { label: 'National Demand', value: 'High Need in Tier-2/3 Cities', tone: 'cutoff-high' },
    ],
    badges: [
      { text: '\u{1F52A} Operating Master', tone: 'demand-extreme' },
      { text: 'MCh Route', tone: 'demand-blue' },
    ],
    description:
      'General surgeons perform abdominal, laparoscopic, endocrine, and trauma procedures. The essential foundation for MCh super-specialties like Urology, Neurosurgery, GI Surgery, and Surgical Oncology.',
  },
  {
    title: 'MS — Orthopaedics',
    subtitle: 'Bone, joint replacement & trauma surgery',
    icon: '\u{1FA84}',
    gradient: 'linear-gradient(135deg, #1c1917, #44403c)',
    categories: ['ms-surgical', 'high-roi'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'Very High — Top 8%', tone: 'cutoff-high' },
      { label: 'Practice Model', value: 'Trauma Hospital & Joint Centers' },
      { label: 'Key Procedures', value: 'Knee/Hip Replacement, Spine' },
      { label: 'Super-Specialty', value: 'Spine Surgery, Arthroscopy' },
    ],
    badges: [
      { text: '\u{1F525} Highest Surgical Demand', tone: 'demand-extreme' },
      { text: 'Procedures Booming', tone: 'demand-gold' },
    ],
    description:
      'Orthopaedic surgeons handle joint replacements (Knee, Hip), complex trauma, spine surgeries, and sports medicine. Rapidly growing elderly population ensures massive lifelong procedural growth.',
  },
  {
    title: 'MS — Obstetrics & Gynaecology (OBG)',
    subtitle: "Women's health & maternity care — perpetually in demand",
    icon: '\u{1F931}',
    gradient: 'linear-gradient(135deg, #831843, #db2777)',
    categories: ['ms-surgical'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'High — Top 14%', tone: 'cutoff-med' },
      { label: 'Practice Model', value: 'Maternity Hospital & OPD' },
      { label: 'Advanced Tracks', value: 'IVF & Laparoscopic Surgery' },
      { label: 'Patient Trust', value: 'Strong Female Doctor Preference', tone: 'cutoff-green' },
    ],
    badges: [
      { text: '\u{1F31F} Endless Demand', tone: 'demand-extreme' },
      { text: 'IVF & Laparoscopy', tone: 'demand-blue' },
    ],
    description:
      'Maternity care, high-risk deliveries, gynae-oncology, and IVF fertility clinics generate perpetual patient volume. Gynaecologists who establish private maternity nursing homes build massive community practices.',
  },
  {
    title: 'MS — Ophthalmology',
    subtitle: 'Precision eye surgery with optimal lifestyle balance',
    icon: '\u{1F441}',
    gradient: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)',
    categories: ['ms-surgical', 'high-roi', 'work-life'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'High — Top 10%', tone: 'cutoff-high' },
      { label: 'Practice Model', value: 'Daycare Eye Centers & Clinics' },
      { label: 'Key Surgeries', value: 'Phaco Cataract, LASIK, Retina' },
      { label: 'Work-Life Balance', value: 'Exceptional for a Surgeon', tone: 'cutoff-green' },
    ],
    badges: [
      { text: '\u{1F453} Daycare Surgery', tone: 'demand-high' },
      { text: 'High Micro-Precision', tone: 'demand-gold' },
    ],
    description:
      'High-volume microsurgeries (Cataract, Phaco, LASIK, Retinal injections) executed as outpatient day-care procedures. Zero night emergency pressure and phenomenal clinic sustainability.',
  },
  {
    title: 'MS — ENT (Otorhinolaryngology)',
    subtitle: 'Ear, nose, throat & head-and-neck precision surgery',
    icon: '\u{1F442}',
    gradient: 'linear-gradient(135deg, #115e59, #0f766e)',
    categories: ['ms-surgical', 'work-life'],
    rows: [
      { label: 'Duration', value: '3 Years' },
      { label: 'NEET PG Cutoff', value: 'Moderate — Top 16%', tone: 'cutoff-med' },
      { label: 'Practice Model', value: 'ENT Specialty Clinic & OT' },
      { label: 'Advanced Tracks', value: 'Endoscopic Sinus (FESS), Cochlear' },
      { label: 'Market Competition', value: 'Low Competition in Regional Hubs', tone: 'cutoff-green' },
    ],
    badges: [
      { text: '\u{1F443} Rhinology & Otology', tone: 'demand-blue' },
      { text: 'Low Saturation', tone: 'demand-high' },
    ],
    description:
      'ENT specialists enjoy steady pediatric and adult OPDs along with advanced endoscopic sinus surgery (FESS), tympanoplasty, and head-and-neck procedures. Low market saturation in regional centers.',
  },
];

export const mdMsSeatMatrixRows = [
  {
    branch: 'MD Dermatology (DVL)',
    demand: 'Extremely High',
    demandTone: 'demand-extreme',
    pathways: 'State Quota, Deemed Universities & Management',
  },
  {
    branch: 'MD Radio-Diagnosis (Radiology)',
    demand: 'Extremely High',
    demandTone: 'demand-extreme',
    pathways: 'AIQ, State Quota & Deemed Universities',
  },
  {
    branch: 'MS Orthopaedics',
    demand: 'Very High',
    demandTone: 'demand-extreme',
    pathways: 'State Merit, Deemed & Management Quota',
  },
  {
    branch: 'MD General Medicine',
    demand: 'Very High',
    demandTone: 'demand-extreme',
    pathways: 'AIQ Government, State Quota & Deemed',
  },
  {
    branch: 'MS General Surgery',
    demand: 'High',
    demandTone: 'demand-gold',
    pathways: 'State Merit, Deemed & Management Quota',
  },
  {
    branch: 'MS Obstetrics & Gynaecology (OBG)',
    demand: 'High',
    demandTone: 'demand-gold',
    pathways: 'AIQ, State Merit & Deemed Universities',
  },
  {
    branch: 'MS Ophthalmology (Eye)',
    demand: 'High',
    demandTone: 'demand-gold',
    pathways: 'State Quota, Deemed & Management Quota',
  },
  {
    branch: 'MD Paediatrics',
    demand: 'Moderate to High',
    demandTone: 'demand-blue',
    pathways: 'State Merit, Deemed & Management Quota',
  },
  {
    branch: 'MD Psychiatry',
    demand: 'Moderate',
    demandTone: 'demand-blue',
    pathways: 'State Quota, Deemed & Management Quota',
  },
  {
    branch: 'MD Anaesthesiology',
    demand: 'Moderate',
    demandTone: 'demand-blue',
    pathways: 'State Merit, Deemed Universities & Management',
  },
  {
    branch: 'MD Pathology',
    demand: 'Accessible',
    demandTone: 'demand-high',
    pathways: 'State Quota, Deemed & Management',
  },
  {
    branch: 'MD Community Medicine (PSM)',
    demand: 'Accessible',
    demandTone: 'demand-high',
    pathways: 'Government Medical Colleges & Deemed',
  },
];

export const mdMsStrategySteps = [
  {
    step: 1,
    title: 'NEET PG Results Day — Instant Rank & Score Audit',
    description:
      'The moment NBEMS announces NEET PG scores, connect with Aspire Education Solution immediately. We analyze your All India Rank, category rank, domicile eligibility, and opening/closing trends to generate an instant feasibility report across 50+ colleges.',
  },
  {
    step: 2,
    title: 'Branch Selection & Career Roadmap — Within 48 Hours',
    description:
      'We conduct a 1-on-1 personalized doctor consultation to evaluate your long-term career ambition (Clinical practice, Surgical super-specialties, Academics, or Lifestyle branches) and pair it realistically with your score and preferences.',
  },
  {
    step: 3,
    highlight: true,
    title: 'Parallel Track: MCC AIQ Counselling + State Management Quota',
    description:
      'We execute parallel counselling strategies. We manage your MCC centralized choice-filling for 50% AIQ and 100% Deemed universities while simultaneously processing direct management quota registrations across top states like Karnataka, Maharashtra, UP, and West Bengal.',
  },
  {
    step: 4,
    title: 'College Selection & Seat Mapping — Optimizing Feasibility',
    description:
      'We map institutional preferences, clinical bed capacity, OPD patient loads, and past cutoff trends across government, deemed, and private medical colleges to ensure the highest quality postgraduate training.',
  },
  {
    step: 5,
    title: 'Document Verification, Bond Verification & On-Campus Joining',
    description:
      'We review college bank guarantees, bond terms (service bond penalty clauses), stipend assurances, and accompany you through the physical reporting and allotment verification at your assigned medical institution.',
  },
];

export const mdMsMockPills = [
  '\u2714 200 Questions Exam Format',
  '\u2714 210 Minutes Time Limit',
  '\u2714 +4 Correct / \u22121 Negative Marking',
  '\u2714 Subject-Wise Strengths Analysis',
];

export const mdMsFaqs = [
  {
    question: 'Which MD branch should I choose for the best work-life balance?',
    answer:
      'MD Dermatology, MD Radio-Diagnosis, and MD Psychiatry consistently offer the best work-life balance among clinical branches. Dermatologists and radiologists rarely receive night emergency calls, and psychiatrists have predictable outpatient schedules. Among surgical branches, MS Ophthalmology provides relatively relaxed working hours compared to General Surgery or Orthopaedics.',
  },
  {
    question: 'What is the clinical scope of MD Dermatology & Aesthetic Medicine?',
    answer:
      'Dermatology offers exceptional clinical practice opportunities in outpatient medical dermatology, dermato-surgery, and procedural aesthetics (lasers, cosmetology, trichology). It provides high professional autonomy, predictable clinic hours, and strong independent practice growth across all major metropolitan and Tier-2 cities in India.',
  },
  {
    question: 'Can I secure an MD/MS clinical seat with an average or moderate NEET PG score?',
    answer:
      'Yes. In private medical colleges and deemed universities across states like Karnataka, Maharashtra, Uttar Pradesh, and Bihar, management quota and NRI sponsored seats are accessible to qualified candidates through strategic choice-filling and round-wise counselling management.',
  },
  {
    question: 'What is the difference between MCC AIQ counselling and State DME counselling?',
    answer:
      'MCC (Medical Counselling Committee) conducts centralized online counselling for 50% All India Quota (AIQ) in government medical colleges and 100% seats in Deemed Universities. Respective State DME authorities conduct counselling for 50% State Quota government seats and 100% private medical college management quota seats within that state. Aspire Education Solution guides you concurrently through both systems.',
  },
  {
    question: 'What are the top states in India for private MD/MS admissions?',
    answer:
      'The most popular destination states for private PG medical seats are Karnataka (Bangalore/Mangalore) for world-class infrastructure and high patient load, Maharashtra (Mumbai/Pune) for premier medical institutions, Tamil Nadu (Chennai), Uttar Pradesh, West Bengal (Kolkata), and Bihar. Aspire Education Solution provides direct admission assistance across all these states.',
  },
  {
    question: 'What documents are required for NEET PG MD/MS counselling and admission?',
    answer:
      'Essential documents include: MBBS Degree / Provisional Certificate, MBBS Mark Sheets (1st, 2nd, 3rd Part 1 & Part 2), 1-Year Compulsory Rotatory Internship Completion Certificate, Permanent / Provisional Registration Certificate issued by NMC / State Medical Council, NEET PG Admit Card & Score Card, Valid Photo ID Proof, Birth Certificate / 10th Certificate, and Category/Sponsorship Certificate (if applicable).',
  },
  {
    question: 'What is the service bond condition in MD/MS medical colleges?',
    answer:
      'Service bond terms and penalty clauses vary between government and private institutions across different states. Some states mandate 1 to 2 years of compulsory rural or government service post-MD/MS, while private medical colleges and deemed universities generally have zero or minimal bond obligations. Aspire Education Solution reviews the complete bond terms before choice locking.',
  },
  {
    question: 'How does Aspire Education Solution help doctors during NEET PG counselling?',
    answer:
      'We provide end-to-end guidance including rank feasibility analysis, 1-on-1 specialisation roadmap counselling, state vs central choice-filling strategy, management quota verification, document audit, on-campus reporting assistance, and college coordination.',
  },
];
