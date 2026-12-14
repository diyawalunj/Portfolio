export const SITE_META = {
  name: 'Diya Walunj',
  shortName: 'diya.',
  location: 'Nashik, India',
  coords: '19.9975° N · 73.7898° E',
  email: 'diyawalunj@gmail.com',
  linkedin: 'https://www.linkedin.com/in/diya-walunj/',
  github: 'https://github.com/diyawalunj',
  college: "MVP's KBT College of Engineering",
  degree: 'B.E. Information Technology',
};

export const ROTATING_ROLES = [
  'pixels.',
  'systems.',
  'stories.',
  'dashboards.',
  'products.',
];

export const PROJECTS = [
  {
    id: 'nishchay',
    number: '01',
    filter: 'fullstack',
    category: 'COMMUNITY · DEFENCE PREP',
    year: '2025',
    title: 'Nishchay',
    url: 'https://nishchay-gules.vercel.app/',
    domain: 'nishchay-gules.vercel.app',
    status: 'live',
    thumbnail: '/projects/nishchay-thumb.jpg',
    tagline: 'NDA & CDS preparation, structured notes & mentorship by aspirants for aspirants.',
    description:
      'Nishchay Defence is a welcoming hub for NDA & CDS aspirants to access curated study notes, authentic exam strategies, and direct peer mentorship.',
    tags: ['JavaScript', 'Firebase', 'Supabase', 'Community UI'],
    kind: 'nishchay',
    surface: 'black',
    accent: '#ff3d9a',
    secondary: '#8b5cf6',
    note: 'Built to connect defence aspirants with verified notes and community support in one focused corner of the web.',
    highlights: [
      'Dual Firebase & Supabase architecture for curated resource discovery and auth.',
      'Information-first visual hierarchy so aspirants spend time learning, not hunting links.',
      'Community-driven curation built for clarity and trust.',
    ],
  },
  {
    id: 'olq',
    number: '02',
    filter: 'fullstack',
    category: 'FULL-STACK · SSB SYSTEM',
    year: '2025',
    title: 'OLQEngine',
    url: 'https://olq-engine.vercel.app/',
    domain: 'olq-engine.vercel.app',
    status: 'live',
    thumbnail: '/projects/olqengine-thumb.png',
    tagline: 'Structured SSB assessment command center for Officer-Like Qualities practice.',
    description:
      'OLQEngine is a full-stack SSB preparation platform featuring PIQ-driven roadmaps, timed WAT/TAT/SRT/OIR drills, PPDT & GTO task workflows, and AI-assisted feedback.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Prisma'],
    kind: 'olq',
    surface: 'purple',
    accent: '#a855f7',
    secondary: '#ff3d9a',
    note: 'Engineered as an interactive command center covering PIQ roadmap generation and psychology/GTO timed test practice.',
    highlights: [
      'End-to-end Next.js & TypeScript application backed by MongoDB and Prisma.',
      'Dedicated PIQ roadmap, WAT/TAT/SRT/OIR timed practice, PPDT, SDT, and GTO tasks.',
      'Includes AI analysis tools designed to sharpen clarity under SSB assessment pressure.',
    ],
  },
  {
    id: 'preserva',
    number: '03',
    filter: 'product',
    category: 'PRODUCT · IN PROGRESS',
    year: '2026',
    title: 'Preserva',
    url: null,
    domain: 'IN PROGRESS · 2026 BUILD',
    status: 'in-progress',
    thumbnail: null,
    tagline: 'Heritage inspection surveys & living preservation stories.',
    description:
      'Preserva is a mobile-first heritage inspection and preservation companion currently in progress, unifying field survey checklists with architectural stories.',
    tags: ['Field Research', 'Mobile UX', 'Heritage Tech', 'In Progress'],
    kind: 'preserva',
    surface: 'pink',
    accent: '#ff3d9a',
    secondary: '#8b5cf6',
    note: 'Preserva is currently in active development as a final-year product build. Live deployment link coming soon.',
    highlights: [
      'Currently in progress: building structured field-inspection flows for low-friction on-site capture.',
      'Combines architectural documentation with community heritage narratives.',
      'Designed around tactile mobile ergonomics and offline-resilient checklists.',
    ],
  },
];

export const TOOLBOX_SKILLS = [
  { name: 'Python', cat: 'Data & Logic' },
  { name: 'TypeScript', cat: 'Engineering' },
  { name: 'Next.js', cat: 'Full-Stack' },
  { name: 'Power BI', cat: 'Analytics' },
  { name: 'Tableau', cat: 'Visualisation' },
  { name: 'SQL', cat: 'Databases' },
  { name: 'MongoDB', cat: 'NoSQL' },
  { name: 'Excel', cat: 'Modeling' },
  { name: 'AI / ML', cat: 'Annotation & Models' },
  { name: 'Canva', cat: 'Visual Design' },
  { name: 'Figma', cat: 'UI / UX' },
  { name: 'Cybersecurity', cat: 'Digital Security' },
  { name: 'Illustrator', cat: 'Vector Art' },
  { name: 'n8n', cat: 'Automation' },
];

export const STACK_HIGHLIGHTS = [
  {
    id: 'innovate',
    badge: '01 // HACKATHON',
    title: '1st Prize at Innovate Maharashtra',
    detail: 'Recognised for building a high-clarity, human-centred solution under hackathon pressure.',
    tag: 'WINNER · INNOVATION',
    theme: 'purple',
  },
  {
    id: 'nec',
    badge: '02 // NATIONAL RANK',
    title: 'AIR 51 at NEC-2025',
    detail: 'Led creative branding & execution with E-Cell KBTCOE to place top-51 nationwide.',
    tag: 'ALL INDIA RANK 51',
    theme: 'pink',
  },
  {
    id: 'lead',
    badge: '03 // LEADERSHIP',
    title: 'Design & Videography Lead',
    detail: 'E-Cell KBTCOE · Branding Vertical Chair at Young Indians · IEEE Student Member.',
    tag: 'CAMPUS CREATIVE',
    theme: 'black',
  },
  {
    id: 'life',
    badge: '04 // OFF SCREEN',
    title: 'Trails, Camera & Motion',
    detail: 'When not coding or building dashboards, I edit videos, shoot frames, and run new trails.',
    tag: 'STAY CURIOUS ✦',
    theme: 'white',
  },
];

export const EXPERIENCES = [
  {
    index: '01',
    role: 'Generative AI & Agentic Systems Intern',
    org: 'Lenovo',
    copy: 'Internship focused on generative AI and agentic systems at Lenovo.',
    accent: '#8b5cf6',
  },
  {
    index: '02',
    role: 'Data Annotator',
    org: 'Deccan AI',
    copy: 'Transcribed and segmented Marathi audio into careful, as-spoken datasets for speech and language model training.',
    accent: '#ff3d9a',
  },
  {
    index: '03',
    role: 'Data Analytics Intern',
    org: 'WRS Energy Solutions LLP',
    copy: 'Cleaned and transformed operational datasets in Excel, then designed clear executive dashboards in Power BI and Tableau.',
    accent: '#8b5cf6',
  },
  {
    index: '04',
    role: 'Freelance Video Editor',
    org: 'Shri Sai Engineering',
    copy: 'Produced promotional and branding films that bring complex engineering projects into sharp visual focus.',
    accent: '#8b5cf6',
  },
];

export const CERTIFICATIONS = [
  { title: 'Deloitte · Data Analytics', issuer: 'Job Simulation & Analytics', code: 'CERT-01' },
  { title: 'Advanced Power BI', issuer: 'Business Intelligence & DAX', code: 'CERT-02' },
  { title: 'Advanced Excel', issuer: 'Modeling & Automation', code: 'CERT-03' },
  { title: 'IEEE Xplore Training', issuer: 'Technical Research', code: 'CERT-04' },
];

export const LEADERSHIP = [
  {
    role: 'Design & Videography Lead',
    org: 'E-Cell KBTCOE',
    tag: 'CREATIVE LEAD',
    copy: 'Shaping visual systems, event films, and national AIR 51 campaign direction.',
    surface: 'dark',
  },
  {
    role: 'Branding Vertical Chair',
    org: 'Young Indians (Yi) KBTCOE',
    tag: 'BRANDING',
    copy: 'Directing brand identity, social storytelling, and youth-led campus initiatives.',
    surface: 'lilac',
  },
  {
    role: 'Student Chapter Member',
    org: 'IEEE KBTCOE',
    tag: 'TECH COMMUNITY',
    copy: 'Contributing to technical workshops, engineering literacy, and IEEE research sessions.',
    surface: 'white',
  },
];
