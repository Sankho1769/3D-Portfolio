/* ============================================================
   Authentic Content extracted directly from the existing
   repository: https://github.com/Sankho1769/3D-Portfolio.git
   (commit e1308af — index.html)
   No invented clients, metrics, testimonials, or fake URLs.
   ============================================================ */

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  world: 'nature' | 'city' | 'smart';
  accent: string;
  image: string;
  imageAlt: string;
  problem: string;
  approach: string;
  delivered: string;
  outcome: string;
  originalDescription: string;
  capabilities: string[];
  originalNote: string;
}

export interface ArchiveProject {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  accent: string;
}

export interface ServicePillar {
  id: string;
  index: string;
  title: string;
  problem: string;
  solution: string;
  deliverable: string;
  whyItMatters: string;
  domains: string[];
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  world: 'nature' | 'city' | 'smart';
}

export interface HackathonItem {
  id: string;
  title: string;
  award: string;
  description: string;
  accent: string;
}

export interface CertItem {
  title: string;
  focus: string;
}

export const OWNER = {
  name: 'Shubham Banerjee',
  handle: 'Sankho1769',
  email: 'banerjeeshubham00@gmail.com',
  githubUrl: 'https://github.com/Sankho1769',
  repoUrl: 'https://github.com/Sankho1769/3D-Portfolio',
  legacyRoomUrl: '/portfolio-room.html',
  brand: 'THE EVOLUTION',
  tagline: 'Nature → City → Smart',
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'medical-app',
    index: '01',
    title: 'Medical Application',
    subtitle: 'Health Tracking & Telemedicine Platform',
    world: 'nature',
    accent: '#00AFC0',
    image: '/images/work-medical.webp',
    imageAlt:
      'Serene biophilic health pavilion crafted from timber, stone, and glass overlooking misty water at dawn',
    problem:
      'Patients and doctors often navigate fragmented tools for ongoing health tracking and remote consultations, making continuity of care unnecessarily difficult.',
    approach:
      'Designed around calm, accessible workflows that bring patient tracking and telemedicine communication into one coherent experience.',
    delivered:
      'A comprehensive health tracking and telemedicine platform concept bridging patients directly with doctors.',
    outcome:
      'Featured as a centerpiece holographic exhibit in the original interactive 3D Portfolio Room. Live deployment URL is not yet published in the source repository.',
    originalDescription:
      'A comprehensive health tracking and telemedicine platform bridging patients with doctors.',
    capabilities: ['Frontend Development', 'Backend Systems', 'UI/UX Design', 'Database Architecture'],
    originalNote:
      'Original source repository contains a placeholder prototype link; no unverified usage statistics are claimed.',
  },
  {
    id: 'gamified-learning',
    index: '02',
    title: 'Gamified Learning Platform',
    subtitle: 'Interactive Education & Quests',
    world: 'city',
    accent: '#D49A5A',
    image: '/images/work-learning.webp',
    imageAlt:
      'Sunlit open-air terraced architectural atrium with curved timber walkways ascending around an indoor courtyard tree',
    problem:
      'Conventional online learning frequently struggles with learner motivation and sustained engagement beyond initial sign-up.',
    approach:
      'Structured learning as an ascending progression system — combining quests, immediate feedback, rewards, and visible milestones.',
    delivered:
      'An interactive educational platform featuring leaderboards, rewards, and engaging quest-driven progression.',
    outcome:
      'Presented as a primary centerpiece project in the original interactive 3D Portfolio Room. Verified external metrics are pending a public launch.',
    originalDescription:
      'An interactive educational platform featuring leaderboards, rewards, and engaging quests.',
    capabilities: ['Frontend Development', 'UI/UX Design', 'System Design', 'Performance Optimization'],
    originalNote:
      'Original source repository contains a placeholder prototype link; no unverified learner numbers are claimed.',
  },
  {
    id: 'women-safety',
    index: '03',
    title: 'Women Safety App',
    subtitle: 'Real-Time SOS & Location Alert System',
    world: 'smart',
    accent: '#76DCE5',
    image: '/images/work-safety.webp',
    imageAlt:
      'Illuminated twilight riverside urban promenade with glowing protective cyan and amber beacon lights along a calm walkway',
    problem:
      'In urgent personal safety situations, multi-step apps add dangerous friction when fast alerts and accurate location sharing matter most.',
    approach:
      'Prioritized clarity, speed, and dependable real-time awareness — keeping emergency triggers effortless and location updates immediate.',
    delivered:
      'A real-time SOS, location tracking, and emergency alert application focused on personal safety.',
    outcome:
      'Showcased as a flagship centerpiece in the original interactive 3D Portfolio Room. Public store link and live telemetry metrics are not yet listed.',
    originalDescription:
      'A real-time SOS, location tracking, and emergency alert application for personal safety.',
    capabilities: ['Mobile Development', 'Backend Systems', 'Cyber Security', 'Cloud & DevOps'],
    originalNote:
      'Original source repository contains a placeholder prototype link; no unverified user counts are claimed.',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'ecommerce-replatform',
    index: '01',
    title: 'E-Commerce Replatform',
    category: 'Architecture',
    description:
      'Led the migration of a legacy monolithic store to a modern microservices architecture using React and Node.js.',
    accent: '#D49A5A',
  },
  {
    id: 'ai-analytics',
    index: '02',
    title: 'AI Analytics Dashboard',
    category: 'Data Visualization',
    description:
      'Built an interactive dashboard visualizing real-time AI predictions using D3.js, WebGL, and Python.',
    accent: '#76DCE5',
  },
  {
    id: 'mobile-fintech',
    index: '03',
    title: 'Mobile FinTech App',
    category: 'Mobile',
    description:
      'Designed and developed a cross-platform mobile wallet app in React Native.',
    accent: '#D49A5A',
  },
  {
    id: 'realtime-chat',
    index: '04',
    title: 'Real-time Chat Platform',
    category: 'Real-time Systems',
    description:
      'Developed a low-latency WebSockets communication tool built for concurrent real-time messaging.',
    accent: '#00AFC0',
  },
  {
    id: 'crypto-tracker',
    index: '05',
    title: 'Crypto Tracker',
    category: 'Web Application',
    description:
      'A live cryptocurrency tracking application leveraging public APIs and chart visualizations.',
    accent: '#D49A5A',
  },
  {
    id: 'smart-home-iot',
    index: '06',
    title: 'Smart Home IoT Hub',
    category: 'Connected Systems',
    description:
      'Centralized interface for controlling smart home devices via MQTT protocols.',
    accent: '#76DCE5',
  },
  {
    id: 'social-media-app',
    index: '07',
    title: 'Social Media Clone',
    category: 'Full-Stack',
    description:
      'A full-stack social networking application featuring posts, likes, and real-time notifications.',
    accent: '#6F9B58',
  },
  {
    id: 'ml-chatbot',
    index: '08',
    title: 'ML Chatbot',
    category: 'Applied AI',
    description:
      'Integrated NLP models to create an intelligent customer support chatbot.',
    accent: '#76DCE5',
  },
  {
    id: 'booking-system',
    index: '09',
    title: 'Booking System',
    category: 'Operations',
    description:
      'A calendar and booking management system structured for local clinics.',
    accent: '#6F9B58',
  },
  {
    id: 'fitness-tracker',
    index: '10',
    title: 'Fitness Tracker',
    category: 'PWA',
    description:
      'Mobile-first progressive web app for logging workouts and tracking caloric intake.',
    accent: '#D49A5A',
  },
  {
    id: 'weather-cli',
    index: '11',
    title: 'Weather Forecast CLI',
    category: 'Developer Tooling',
    description:
      'A lightweight, fast command-line interface tool for fetching weather data.',
    accent: '#00AFC0',
  },
  {
    id: 'ar-navigation',
    index: '12',
    title: 'AR Navigation',
    category: 'Spatial Computing',
    description:
      'An augmented reality pathfinding app built with React Native and ARKit.',
    accent: '#76DCE5',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'digital-interfaces',
    index: '01',
    title: 'Digital Interfaces & Web Experiences',
    problem:
      'Slow, cluttered, or confusing websites lose trust before visitors ever understand the value of your product.',
    solution:
      'Human-centered UI/UX design paired with responsive, performance-focused frontend engineering.',
    deliverable:
      'Fast web applications, interactive 3D/WebGL showcases, and clear design systems ready for real audiences.',
    whyItMatters:
      'People stay longer, navigate effortlessly, and convert with confidence on every screen size.',
    domains: ['Frontend Development', 'UI/UX Design', 'Performance Optimization'],
  },
  {
    id: 'systems-cloud',
    index: '02',
    title: 'Backend Platforms & Cloud Architecture',
    problem:
      'Disconnected data, brittle monoliths, and manual deployments hold growing products back when demand shifts.',
    solution:
      'Well-structured APIs, thoughtful database architecture, fault-tolerant system design, and automated cloud delivery.',
    deliverable:
      'Maintainable backend services, reliable SQL/NoSQL schemas, and CI/CD pipelines built for longevity.',
    whyItMatters:
      'Your product remains dependable under real-world usage and easier for teams to evolve over time.',
    domains: ['Backend Systems', 'Database Architecture', 'Cloud & DevOps', 'System Design'],
  },
  {
    id: 'mobile-spatial',
    index: '03',
    title: 'Mobile & Interactive Products',
    problem:
      'Modern users expect seamless continuity between pocket-sized mobile apps and immersive desktop experiences.',
    solution:
      'Cross-platform mobile engineering alongside interactive 3D and spatial storytelling when it genuinely adds clarity.',
    deliverable:
      'Cross-platform mobile applications and real-time interactive environments tailored to user context.',
    whyItMatters:
      'You reach audiences naturally across devices with experiences people remember and return to.',
    domains: ['Mobile Development', 'Game Development'],
  },
  {
    id: 'security-delivery',
    index: '04',
    title: 'Security, Emerging Tech & Delivery',
    problem:
      'Shipping quickly without security foundations or clear planning introduces costly rework and user risk.',
    solution:
      'Secure coding practices, disciplined agile execution, and pragmatic adoption of decentralized or connected technologies.',
    deliverable:
      'Hardened application workflows, transparent sprint execution, and Web3/connected prototypes where appropriate.',
    whyItMatters:
      'Innovation stays grounded, trustworthy, and aligned with practical goals from concept to release.',
    domains: ['Cyber Security', 'Blockchain', 'Agile Leadership'],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Explore the landscape, audience, and real context before making a single assumption.',
    world: 'nature',
  },
  {
    step: '02',
    title: 'Understand',
    summary: 'Clarify the core problem, essential user needs, and constraints that shape the solution.',
    world: 'nature',
  },
  {
    step: '03',
    title: 'Plan',
    summary: 'Turn insight into a clear architecture, scope, and sequence of milestones.',
    world: 'city',
  },
  {
    step: '04',
    title: 'Design',
    summary: 'Craft visual direction, interface hierarchy, and interactive flows with intention.',
    world: 'city',
  },
  {
    step: '05',
    title: 'Build',
    summary: 'Engineer resilient frontend, backend, and mobile systems with clean, maintainable structure.',
    world: 'city',
  },
  {
    step: '06',
    title: 'Deliver',
    summary: 'Validate performance, accessibility, and edge cases before releasing into the real world.',
    world: 'smart',
  },
  {
    step: '07',
    title: 'Improve',
    summary: 'Listen, measure real feedback, and refine continuously as needs evolve.',
    world: 'smart',
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'global-hack',
    title: 'Global Hackathon',
    award: '1st Place',
    description: 'Built a decentralized identity application for Web3 verification.',
    accent: '#D49A5A',
  },
  {
    id: 'ai-hack',
    title: 'AI Innovation Hack',
    award: 'Top 5 Finalist',
    description: 'Built an accessibility tool designed for visually impaired users.',
    accent: '#76DCE5',
  },
  {
    id: 'climate-hack',
    title: 'Climate Tech Hackathon',
    award: 'Best UI/UX',
    description: 'Developed a carbon tracking dashboard focused on clarity and usability.',
    accent: '#6F9B58',
  },
  {
    id: 'defcon-ctf',
    title: 'DefCon Qualifier CTF',
    award: 'Top 10%',
    description: 'Annual Capture The Flag cybersecurity challenge performance.',
    accent: '#00AFC0',
  },
  {
    id: 'oss-fest',
    title: 'Open Source Festival',
    award: 'Best Overall Contributor',
    description: 'Contributed key features across open source developer tools.',
    accent: '#76DCE5',
  },
];

export const CERTIFICATIONS: CertItem[] = [
  { title: 'AWS Certified Solutions Architect', focus: 'Cloud Architecture' },
  { title: 'Google Cloud Professional', focus: 'Scalable GCP Apps' },
  { title: 'React Advanced Certification', focus: 'State & Frontend' },
  { title: 'Certified Kubernetes Admin', focus: 'Container Orchestration' },
  { title: 'Azure Fundamentals', focus: 'Cloud Services' },
  { title: 'PMP Certification', focus: 'Project Management' },
  { title: 'Certified Scrum Master', focus: 'Agile Delivery' },
  { title: 'CISSP', focus: 'Information Security' },
  { title: 'CompTIA Linux+', focus: 'Systems Administration' },
  { title: 'MongoDB Certified', focus: 'Database Optimization' },
  { title: 'Data Science Specialization', focus: 'ML & Analytics' },
  { title: 'Oracle DB Master', focus: 'Enterprise Databases' },
];

export const WHY_PRINCIPLES = [
  {
    index: '01',
    title: 'Clarity Before Complexity',
    body: 'Every decision starts from understanding what actually needs to be solved — never adding layers just to look clever.',
  },
  {
    index: '02',
    title: 'Quality in the Details',
    body: 'From visual balance and readable typography to clean architecture and smooth motion, craft lives in what people feel effortlessly.',
  },
  {
    index: '03',
    title: 'Reliability Under Real Use',
    body: 'Interfaces should stay fast, accessible, and predictable across desktop, tablet, mobile, and reduced-motion preferences.',
  },
  {
    index: '04',
    title: 'Thoughtful Problem-Solving',
    body: 'Broad experience across frontend, backend, mobile, cloud, and security helps bridge design vision with practical execution.',
  },
  {
    index: '05',
    title: 'Clear Communication',
    body: 'Progress stays transparent through every stage — translating complex technical tradeoffs into straightforward decisions.',
  },
  {
    index: '06',
    title: 'Long-Term Value',
    body: 'Work is built to be maintained, adapted, and improved over time rather than discarded after launch.',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', num: '01' },
  { id: 'about', label: 'About', num: '02' },
  { id: 'services', label: 'Services', num: '03' },
  { id: 'process', label: 'Process', num: '04' },
  { id: 'work', label: 'Work', num: '05' },
  { id: 'contact', label: 'Contact', num: '06' },
] as const;
