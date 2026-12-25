export type ProjectCategory =
  | 'All'
  | 'Web App'
  | 'Operations'
  | 'Data & Research';

export interface ProjectScreenshot {
  code: string;
  title: string;
  caption: string;
  url: string;
  alt: string;
}

export interface PortfolioProject {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  role: string;
  duration: string;
  domain: string;
  image: string;
  alt: string;
  featured?: boolean;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  accentNote: string;
  liveUrl?: string;
  gallery?: ProjectScreenshot[];
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  type: string;
  period: string;
  bullets: string[];
}

export const PROFILE_CONTACT = {
  name: 'Amanda Yuliana',
  headline: 'Administrative & Operations Professional',
  location: 'Kota Tangerang Selatan, Banten, Indonesia',
  contactLocation: 'Kota Tangerang Selatan, Banten, ID',
  shortLocation: 'Tangerang Selatan, ID',
  phone: '(+62) 882017490761',
  displayPhone: '(+62)882017490761',
  phoneHref: 'tel:+62882017490761',
  whatsappUrl: 'https://wa.me/62882017490761',
  email: 'amandaa.yuliana@gmail.com',
  linkedinLabel: 'linkedin.com/in/aamandaa',
  linkedinUrl: 'https://www.linkedin.com/in/aamandaa',
  cvUrl: '/assets/aistudio/Amanda_Yuliana_-_Tangerang_Selatan_d30e106a.pdf',
  summary:
    "Administrative and Operations professional with a Bachelor's degree in Islamic Financial Management (GPA: 3.64/4.00) and experience in administrative operations, data processing, quality control, and operational coordination. Experienced in handling 2,000+ student registrations, processing statistical and socio-economic datasets, and conducting quality inspections of 7,500–10,000 products daily. Developed a web-based Operations & Administration Management System (OAMS) using Google Apps Script and Google Sheets to support workflow management, data centralization, and operational monitoring.",
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_portfolio_studio_1798130977740.jpg',
  alt: 'Minimalist dark workspace in black, faded charcoal, cobalt blue, and luminous light blue representing precision operations and digital systems',
};

export const PROFILE_PHOTOS = {
  fullShot: {
    label: 'Professional Studio Portrait',
    url: '/assets/aistudio/Professional_Shot_f7764199.jpeg',
    alt: 'Full-length studio portrait of Amanda Yuliana wearing a navy blue blazer and trousers against a clean gray studio backdrop',
  },
  upperShot: {
    label: 'Formal Headshot',
    url: '/assets/aistudio/Upper_Shot_8aa968b5.jpeg',
    alt: 'Upper-body formal headshot of Amanda Yuliana wearing a navy blue blazer, white shirt, and black hijab',
  },
};

export const HERO_METRICS = [
  { label: 'Student Registrations Handled', value: '2,000+' },
  { label: 'Daily Quality Inspections', value: '7.5K–10K' },
  { label: 'On-Time Shooting Start Rate', value: '100%' },
  { label: "Bachelor's Degree GPA", value: '3.64' },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    company: 'FM Media Communication',
    location: 'Malaysia',
    role: 'Production Assistant',
    type: 'Seasonal',
    period: 'Jun 2026 – Aug 2026',
    bullets: [
      'Coordinated daily call sheets and production schedules for 10+ talents and crew members per shoot, maintaining a 100% on-time shooting start rate throughout production activities.',
      'Managed pre- and post-production equipment inspections covering 30+ camera, lighting, and audio units, maintaining a 0% equipment loss and damage rate.',
      'Optimized production readiness by preparing pre-production checklists and coordinating multi-location shooting logistics across Malaysia, helping reduce setup delays by 20%.',
    ],
  },
  {
    company: 'Brilliant English Course',
    location: 'East Java',
    role: 'English Tutor',
    type: 'Full Time',
    period: 'Sep 2025 – Feb 2026',
    bullets: [
      'Delivered structured English instruction covering five core areas: grammar, speaking, vocabulary, pronunciation, and public speaking, following the Competency Book curriculum.',
      'Evaluated student performance through practical exercises, error correction, and constructive feedback to support learning objectives and English proficiency development.',
      'Managed classes of 25+ students per session and delivered 4+ teaching sessions daily, maintaining structured lesson delivery and active student participation.',
    ],
  },
  {
    company: 'Brilliant English Course',
    location: 'East Java',
    role: 'Camp Coordinator',
    type: 'Full Time',
    period: 'May 2025 – Feb 2026',
    bullets: [
      'Enforced dormitory operational regulations, including the 24-hour English Area policy, curfew requirements, and daily activity schedules.',
      "Monitored students' vocabulary memorization and learning progress while coordinating residents to maintain an active English-learning environment.",
      'Managed camp facilities, operational supplies, and inventory while preparing periodic reports on activities, resident movements, and program evaluations.',
    ],
  },
  {
    company: 'Brilliant English Course',
    location: 'East Java',
    role: 'Front Office Staff',
    type: 'Freelance',
    period: 'Jun 2025 – Jul 2025',
    bullets: [
      "Processed 2,000+ student registrations within two months, averaging 1,000+ registrations per month during the institution's peak enrollment season.",
      'Advised prospective and enrolled students on English courses, program durations, schedules, activities, and facilities to support enrollment decisions.',
      'Coordinated front office operations by handling student inquiries, communicating schedule changes, and managing student service requests to support smooth enrollment processes.',
    ],
  },
  {
    company: 'PT So Good Food RTE',
    location: 'Central Java',
    role: 'Quality Control',
    type: 'Contract',
    period: 'Jan 2025 – Apr 2025',
    bullets: [
      'Conducted daily quality inspections covering 7,500–10,000 products, ensuring product condition and packaging compliance with established quality standards.',
      'Inspected individual cartons during jar and carton packing processes to verify product quantities against established packing requirements.',
      'Documented inspection results and reported product defects, packaging issues, and quantity discrepancies to relevant teams for corrective follow-up in accordance with company SOPs.',
    ],
  },
  {
    company: 'Badan Pusat Statistik (BPS) Kabupaten Bengkalis',
    location: 'Riau',
    role: 'Administration',
    type: 'Internship',
    period: 'Oct 2023 – Dec 2023',
    bullets: [
      'Processed large-scale statistical datasets by collecting, entering, cleaning, and cross-checking field survey responses to maintain data accuracy in monthly statistical surveys.',
      'Analyzed demographic and economic survey data using statistical tools to identify key trends and support senior statisticians in preparing administrative reports for publication.',
      'Developed data visualizations and statistical summaries to support internal reviews, reporting, and documentation.',
    ],
  },
  {
    company: 'Badan Pusat Statistik (BPS) Kabupaten Bengkalis',
    location: 'Riau',
    role: 'Data Processing Partner',
    type: 'Contract',
    period: 'Nov 2022 – Feb 2023',
    bullets: [
      'Organized socio-economic registration documents for the 2022 Regsosek program conducted by Statistics Indonesia (BPS) Bengkalis Regency, ensuring structured document classification and processing.',
      'Validated questionnaire responses for completeness and consistency before entering field survey data into the Regsosek application.',
      'Processed up to 1,000 documents per month while conducting quality checks to maintain data accuracy, completeness, and consistency throughout the processing workflow.',
    ],
  },
];

export const OAMS_SCREENSHOTS: ProjectScreenshot[] = [
  {
    code: '01',
    title: 'Dashboard & Overview',
    caption:
      'Operational KPI summary, division budget allocation vs. realization chart, status distribution donut chart, upcoming deadlines, and recent mail activity.',
    url: '/assets/aistudio/Screenshot_2026-12-24_162347_6fe817b7.png',
    alt: 'OAMS Dashboard and Overview screen showing KPI cards, budget charts, operational status chart, and recent administration logs',
  },
  {
    code: '02',
    title: 'Operations Management',
    caption:
      'Project and task tracker with status and priority filters, progress bars, action controls, and an interactive daily SOP checklist.',
    url: '/assets/aistudio/Screenshot_2026-12-24_162406_3af68c6b.png',
    alt: 'OAMS Operations Management screen displaying project table, progress indicators, status filters, and daily SOP checklist',
  },
  {
    code: '03',
    title: 'Administration',
    caption:
      'Incoming and outgoing mail archive, official document numbering, disposition status tracking, and meeting room or vehicle reservations.',
    url: '/assets/aistudio/Screenshot_2026-12-24_162425_4ef594da.png',
    alt: 'OAMS Administration screen showing incoming and outgoing mail archive and room and vehicle reservation schedule',
  },
  {
    code: '04',
    title: 'Human Resources',
    caption:
      'Employee directory with active, remote, and on-leave status alongside a leave and permission approval queue.',
    url: '/assets/aistudio/Screenshot_2026-12-24_162433_01731592.png',
    alt: 'OAMS Human Resources screen showing employee directory cards and leave approval workflow panel',
  },
  {
    code: '05',
    title: 'Asset & Inventory',
    caption:
      'Company asset and office supply register with locations, inline stock quantity adjustments, asset valuation, and low-stock indicators.',
    url: '/assets/aistudio/Screenshot_2026-12-24_162446_ef4fd732.png',
    alt: 'OAMS Asset and Inventory screen listing equipment and stationery stock levels with low-stock condition flags',
  },
  {
    code: '06',
    title: 'Finance & Budget',
    caption:
      'Total budget allocation, actual expenditure, remaining balance, departmental absorption bars, and income/expense transaction log.',
    url: '/assets/aistudio/Screenshot_2026-12-24_162455_46fc7efb.png',
    alt: 'OAMS Finance and Budget screen showing total budget KPIs, division utilization bars, and transaction log',
  },
  {
    code: '07',
    title: 'Reports & Analytics',
    caption:
      'Executive summary report with 6-month operational SLA vs. administrative compliance trend chart and CSV/PDF export actions.',
    url: '/assets/aistudio/Screenshot_2026-12-24_162506_e7514780.png',
    alt: 'OAMS Reports and Analytics screen presenting executive KPIs, monthly trend chart, and CSV export controls',
  },
  {
    code: '08',
    title: 'Workspace',
    caption:
      'Collaborative team sticky notes board, Google Sheets/Drive/Calendar quick links, and daily Kanban to-do board.',
    url: '/assets/aistudio/Screenshot_2026-12-24_162515_82f5de2e.png',
    alt: 'OAMS Workspace screen featuring team sticky notes, Google Workspace quick links, and Kanban to-do columns',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'oams-web-app',
    code: '01',
    title: 'Operations & Administration Management System (OAMS)',
    subtitle:
      'Web-based management platform integrating administrative workflows, operations, HR, asset & inventory, finance, and reporting.',
    category: 'Web App',
    year: '2026',
    client: 'Personal Project (On-Progress)',
    role: 'Web Application Developer',
    duration: 'On-Progress',
    domain: 'oams.apps-script.local',
    image: '/assets/aistudio/Screenshot_2026-12-24_162347_6fe817b7.png',
    alt: 'OAMS Dashboard and Overview screen showing KPI cards, budget charts, operational status chart, and recent administration logs',
    featured: true,
    summary:
      'Designed and developed a web-based Operations & Administration Management System integrating administrative workflows, operational activities, human resources, asset and inventory management, finance, and reporting.',
    challenge:
      'Fragmented operational spreadsheets slow down workflow coordination, limit real-time data accessibility, and increase friction across administrative tracking and reporting.',
    solution:
      'Implemented Google Sheets as a centralized database powered by Google Apps Script, HTML, and JavaScript to structure, store, monitor, and manage integrated application data.',
    metrics: [
      { label: 'App Modules', value: '8' },
      { label: 'Database', value: 'Sheets' },
      { label: 'Status', value: 'Active' },
    ],
    deliverables: [
      'Google Apps Script',
      'Google Sheets Database',
      'HTML & JavaScript',
      'Operational Monitoring & Reporting',
    ],
    accentNote: '8 integrated modules built with Google Apps Script & Google Sheets',
    liveUrl:
      'https://script.google.com/macros/s/AKfycbw3ZJuGWGNtg4OokUdr9HIftX9CGpxih5v1qxryqyX1K3e5nIDputPMRmf76bcauyVZog/exec',
    gallery: OAMS_SCREENSHOTS,
  },
  {
    id: 'bps-regsosek-data',
    code: '02',
    title: 'Statistical & Regsosek 2022 Data Processing',
    subtitle:
      'Large-scale survey cleaning, cross-checking, validation, and visualization for Statistics Indonesia (BPS) Bengkalis Regency.',
    category: 'Data & Research',
    year: '2023',
    client: 'BPS Kabupaten Bengkalis · Riau',
    role: 'Admin Intern & Data Processing Partner',
    duration: '7 Months',
    domain: 'bengkaliskab.bps.go.id',
    image: '/src/assets/images/work_brand_architecture_1798130977961.jpg',
    alt: 'Structured monochrome documentation representing organized Regsosek 2022 registration records',
    summary:
      'Organized socio-economic registration documents for the 2022 Regsosek program and processed large-scale monthly statistical survey datasets across collection, entry, cleaning, and visualization.',
    challenge:
      'High monthly document volumes required strict completeness and consistency verification before entering responses into official statistical applications and publication reports.',
    solution:
      'Applied structured document classification, pre-entry questionnaire validation, cross-checking workflows, and clear statistical summaries to support senior statisticians.',
    metrics: [
      { label: 'Docs / Month', value: '1,000' },
      { label: 'Program', value: 'Regsosek' },
      { label: 'Data Focus', value: 'Accuracy' },
    ],
    deliverables: [
      'Document Classification',
      'Survey Data Cleaning',
      'Cross-Checking & Validation',
      'Data Visualizations & Summaries',
    ],
    accentNote: 'Up to 1,000 socio-economic documents validated and processed per month',
  },
  {
    id: 'brilliant-operations',
    code: '03',
    title: 'Registration, Camp & Classroom Operations',
    subtitle:
      'Handled 2,000+ student registrations in peak season while coordinating dormitory operations and 4+ daily classes.',
    category: 'Operations',
    year: '2025',
    client: 'Brilliant English Course · East Java',
    role: 'Tutor, Camp Coordinator & Front Office',
    duration: '10 Months',
    domain: 'brilliantenglishcourse.id',
    image: '/src/assets/images/work_mobile_mobility_1798130978511.jpg',
    alt: 'Minimalist dark blue mobile showcase representing streamlined student registration and schedule coordination',
    summary:
      'Combined front office enrollment execution, 24-hour English Area dormitory supervision, operational inventory reporting, and structured English teaching across five core language areas.',
    challenge:
      'Managing an average of 1,000+ monthly registrations during peak enrollment alongside daily camp regulations, resident movement logs, and 25+ student classrooms.',
    solution:
      'Streamlined student advisory communication, schedule change updates, periodic inventory/evaluation reporting, and competency-based lesson delivery.',
    metrics: [
      { label: 'Registrations', value: '2,000+' },
      { label: 'Students / Class', value: '25+' },
      { label: 'Sessions / Day', value: '4+' },
    ],
    deliverables: [
      'Peak Enrollment Processing',
      'Camp Regulations & Inventory',
      'Periodic Program Reports',
      '5-Area English Instruction',
    ],
    accentNote: 'Averaging 1,000+ student registrations per month during peak enrollment',
  },
  {
    id: 'fm-media-production',
    code: '04',
    title: 'Multi-Location Production Coordination',
    subtitle:
      'Daily call sheets, 30+ equipment inspections, and cross-location shooting logistics across Malaysia.',
    category: 'Operations',
    year: '2026',
    client: 'FM Media Communication · Malaysia',
    role: 'Production Assistant (Seasonal)',
    duration: '3 Months',
    domain: 'fmmedia.com.my',
    image: '/src/assets/images/work_spatial_audio_1798130979257.jpg',
    alt: 'Matte black audio hardware illuminated by crisp luminous blue light representing technical equipment inspections',
    summary:
      'Coordinated daily call sheets and shooting schedules for 10+ talents and crew members per shoot while supervising pre- and post-production equipment checks across Malaysia.',
    challenge:
      'Tight multi-location schedules create risk of setup delays and misplaced or damaged camera, lighting, and audio equipment.',
    solution:
      'Built pre-production readiness checklists and enforced rigorous tracking across 30+ technical units from load-out through wrap.',
    metrics: [
      { label: 'On-Time Starts', value: '100%' },
      { label: 'Equipment Loss', value: '0%' },
      { label: 'Setup Delays', value: '-20%' },
    ],
    deliverables: [
      'Daily Call Sheets',
      '30+ Unit Inspections',
      'Pre-Production Checklists',
      'Multi-Location Logistics',
    ],
    accentNote: '100% on-time shooting start rate and 0% equipment loss/damage rate',
  },
  {
    id: 'issi-publication',
    code: '05',
    title: 'Peer-Reviewed Publication: Sharia Stock Indices',
    subtitle:
      'Academic research on the influence of Southeast Asian Sharia stock indices on Indonesia’s ISSI.',
    category: 'Data & Research',
    year: '2024',
    client: 'MBISKU: Jurnal Manajemen Bisnis dan Keuangan',
    role: 'First Author (with I. Fakhruddin)',
    duration: '2024',
    domain: 'doi.org/10.56633/mbisku.v1i2.845',
    image: '/src/assets/images/work_editorial_web_1798130977193.jpg',
    alt: 'Editorial minimalist white and cobalt blue screen representing published financial research',
    summary:
      'Published journal article: "Pengaruh Indeks Saham Syariah di Kawasan Asia Tenggara Terhadap Indeks Saham Syariah Indonesia (ISSI)" in MBISKU: Jurnal Manajemen Bisnis dan Keuangan.',
    challenge:
      'Synthesizing regional Sharia equity index data across Southeast Asia into a clear, empirically grounded financial analysis.',
    solution:
      'Applied Islamic Financial Management research methodology to evaluate cross-market relationships and published under DOI 10.56633/mbisku.v1i2.845.',
    metrics: [
      { label: 'Published', value: '2024' },
      { label: 'Issue ID', value: 'v1i2.845' },
      { label: 'Degree GPA', value: '3.64' },
    ],
    deliverables: [
      'Peer-Reviewed Manuscript',
      'Financial Index Analysis',
      'DOI 10.56633/mbisku.v1i2.845',
      'MBISKU Journal Publication',
    ],
    accentNote: 'Yuliana, A., & Fakhruddin, I. (2024) · DOI 10.56633/mbisku.v1i2.845',
  },
];

export const SKILL_GROUPS = [
  {
    index: '01',
    title: 'Administration & Operations',
    description:
      'Structured operational support across scheduling, document governance, inventory control, and SOP-compliant quality reporting.',
    points: [
      'Administrative Support & Document Management',
      'Reporting Preparation & Record Keeping',
      'Quality Inspection & SOP Documentation',
      'Multi-Location & Front Office Coordination',
    ],
  },
  {
    index: '02',
    title: 'Data Processing & Spreadsheets',
    description:
      'Accurate entry, cleaning, validation, and quantitative summarization for statistical surveys and business operations.',
    points: [
      'Data Entry, Processing & Validation',
      'Excel: VLOOKUP, HLOOKUP, IF, SUMIF, COUNTIF',
      'PivotTable, Sorting & Filtering',
      'Google Workspace (Docs, Sheets, Drive)',
    ],
  },
  {
    index: '03',
    title: 'Web Tools & Professional Skills',
    description:
      'Building practical web-based workflow tools alongside disciplined collaboration, problem solving, and time management.',
    points: [
      'Google Apps Script, HTML & JavaScript',
      'Analytical Thinking & Attention to Detail',
      'Organizational & Time Management',
      'Communication, Coordination & Adaptability',
    ],
  },
];

export const EDUCATION_AND_ORG = {
  education: {
    institution: 'Sekolah Tinggi Agama Islam Negeri Bengkalis – Riau',
    degree: "Bachelor's Degree in Islamic Financial Management",
    period: 'Sep 2020 – May 2024',
    gpa: 'GPA: 3.64 / 4.00',
  },
  organization: {
    role: 'Coordinator of the Reasoning and Scientific Affairs Division',
    name: 'Study Program Student Association – Riau',
    period: 'Jan 2022 – Jan 2023',
    bullets: [
      'Coordinated division members through formal meetings and discussion forums to plan and support the implementation of divisional activities.',
      "Organized 2 key academic initiatives: scientific discussion sessions and research training to strengthen students' critical thinking, research knowledge, and analytical skills.",
      'Facilitated collaborative academic discussions and scientific activities to support intellectual development within the study program.',
    ],
  },
  publication: {
    citation:
      'Yuliana, A., & Fakhruddin, I. (2024). Pengaruh Indeks Saham Syariah di Kawasan Asia Tenggara Terhadap Indeks Saham Syariah Indonesia (ISSI). MBISKU: Jurnal Manajemen Bisnis dan Keuangan.',
    doi: '10.56633/mbisku.v1i2.845',
    doiUrl: 'https://doi.org/10.56633/mbisku.v1i2.845',
  },
  professionalSkills: [
    'Analytical Thinking',
    'Organizational & Time Management',
    'Attention to Detail',
    'Communication & Coordination',
    'Problem Solving',
    'Adaptability',
  ],
};

export const OAMS_PROJECT = PORTFOLIO_PROJECTS[0];
export const OTHER_HIGHLIGHTS = PORTFOLIO_PROJECTS.slice(1);
export const HIGHLIGHT_FILTER_CATEGORIES: ProjectCategory[] = [
  'All',
  'Operations',
  'Data & Research',
];

export const PUBLICATION_ASSETS: ProjectScreenshot[] = [
  {
    code: '01',
    title: 'Published Journal Article (MBISKU)',
    caption:
      'First page and abstract of "Pengaruh Indeks Saham Syariah di Kawasan Asia Tenggara Terhadap Indeks Saham Syariah Indonesia (ISSI)" — eISSN 3047-4914, multiple linear regression across 5 ASEAN countries (2019–2023), F = 8.542 > 3.06, Sig. = 0.001 < α 0.05.',
    url: '/assets/aistudio/Publication_ba364704.png',
    alt: 'First page and abstract of the MBISKU journal article by Amanda Yuliana and Imam Fakhruddin with DOI 10.56633/mbisku.v1i2.845',
  },
  {
    code: '02',
    title: 'ASEAN Market Performance Dashboard (2019–2023)',
    caption:
      'Summary dashboard highlighting highest growth (11.5%), largest market volume (10,748.63), total ASEAN volume (26,906.05), multi-country volume trends, 2023 market share, and country performance table.',
    url: '/assets/aistudio/Market_Data_f9093ba1.png',
    alt: 'ASEAN Market Performance Dashboard (2019–2023) displaying KPI cards, bar and line trend charts, market share pie chart, and country performance table',
  },
];
