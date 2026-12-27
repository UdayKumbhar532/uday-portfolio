export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter?: string;
  email: string;
  phone: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
}

export interface SkillCategory {
  title: string;
  accent: 'cyan' | 'violet' | 'emerald' | 'amber';
  skills: {
    name: string;
    level: number;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full-Stack' | 'AI / ML' | 'Frontend' | 'Backend';
  year: string;
  role: string;
  description: string;
  highlights: string[];
  tech: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  type: 'work' | 'education';
  roleOrDegree: string;
  organization: string;
  location: string;
  period: string;
  score?: string;
  description: string;
  achievements: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  badgeText: string;
  accentColor: 'emerald' | 'amber' | 'blue' | 'indigo' | 'rose';
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  pdfUrl?: string;
  summary: string;
  tags: string[];
}

export interface PortfolioProfile {
  name: string;
  initials: string;
  roles: string[];
  tagline: string;
  shortBio: string;
  aboutParagraphs: string[];
  coreStrengths: string[];
  location: string;
  availability: string;
  heroPhoto?: string;
  aboutPhoto?: string;
  resumeUrl?: string;
  socials: SocialLinks;
  stats: StatItem[];
  marqueeTech: string[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  timeline: ExperienceItem[];
  certificates: CertificateItem[];
}

export const portfolioData: PortfolioProfile = {
  name: 'Uday Kumbhar',
  initials: 'UK',
  roles: [
    'Full-Stack Developer',
    'AI-Augmented Engineer',
    'Python & Django Builder',
  ],
  tagline: 'Building practical software across Web Development & Artificial Intelligence.',
  shortBio:
    'Final-year B.Tech Computer Science & Engineering student at Bhaskar Engineering College with a strong foundation in Python, Java, C, Django, MySQL, and AI-augmented software engineering.',
  aboutParagraphs: [
    'I am a final-year B.Tech Computer Science and Engineering student at Bhaskar Engineering College, Hyderabad (2023–2027), with a strong foundation in Python, Java, C, Web Development, Object-Oriented Programming, Data Structures, and Database Management Systems.',
    'I adopt an AI-augmented software development workflow—leveraging modern AI tools like ChatGPT, Claude, and Google Antigravity for research, ideation, prototyping, debugging, and documentation while ensuring human-led review, integration, testing, and validation.',
    'I am passionate about building practical, reliable software solutions across full-stack web technologies and Artificial Intelligence while continuously learning emerging tools and architectures.',
  ],
  coreStrengths: [
    'Problem Solving',
    'AI-Augmented Development',
    'Analytical Thinking',
    'Adaptability',
    'Continuous Learning',
    'Teamwork',
    'Communication',
  ],
  location: 'Hyderabad, Telangana, India',
  availability: 'Open to Software & AI Internships / Roles',
  heroPhoto: '/images/uday-cutout.png',
  aboutPhoto: undefined,
  resumeUrl: '/resume/Uday_Kumbhar_Resume.pdf',
  socials: {
    github: 'https://github.com/UdayKumbhar532',
    linkedin: 'https://www.linkedin.com/in/uday-kumbhar-b485a2361',
    email: 'udayraje.1981@gmail.com',
    phone: '+91-9182902854',
  },
  stats: [
    { label: 'B.Tech CGPA', value: 7.9, suffix: '/10' },
    { label: 'Intermediate', value: 94, suffix: '%' },
    { label: 'Certifications', value: 5, suffix: '+' },
    { label: 'Live Projects', value: 4, suffix: '' },
  ],
  marqueeTech: [
    'Python',
    'Java',
    'C',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Django',
    'Flask',
    'MySQL',
    'SQL',
    'Google Antigravity',
    'ChatGPT',
    'Claude',
    'Generative AI',
    'Git & GitHub',
    'VS Code',
  ],
  skillCategories: [
    {
      title: 'Languages & Web',
      accent: 'cyan',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'Java & C', level: 84 },
        { name: 'HTML5 / CSS3 / JS', level: 88 },
        { name: 'OOP & Data Structures', level: 85 },
      ],
    },
    {
      title: 'Frameworks & Databases',
      accent: 'emerald',
      skills: [
        { name: 'Django', level: 88 },
        { name: 'Flask', level: 80 },
        { name: 'MySQL & SQL', level: 86 },
        { name: 'REST APIs & DBMS', level: 84 },
      ],
    },
    {
      title: 'AI & Development Tools',
      accent: 'violet',
      skills: [
        { name: 'AI-Augmented Workflow', level: 92 },
        { name: 'Generative AI & ML', level: 82 },
        { name: 'Prompt Engineering', level: 90 },
        { name: 'Git, GitHub & VS Code', level: 88 },
      ],
    },
  ],
  projects: [
    {
      id: 'proj-parking',
      title: 'EazyPark — Vehicle Parking Reservation System',
      category: 'Full-Stack',
      year: '2026',
      role: 'Full-Stack Developer',
      description:
        'A digital concierge platform for urban parking—enabling instant location search, real-time slot availability, AI-driven spot matching, and centralized reservation management.',
      highlights: [
        '4-step instant booking flow with verified spaces & digital reservations',
        'AI Spot Match curator tailored to vehicle size, walking distance & safety',
        'Role-specific dashboards for users, administrators, and parking owners',
      ],
      tech: ['Django', 'MySQL', 'Python', 'HTML5', 'CSS3', 'JavaScript'],
      image: '/images/eazypark-preview.png',
      liveUrl: 'https://eazypark.vercel.app/',
      featured: true,
      githubUrl: 'https://github.com/',
    },
    {
      id: 'proj-ankita-dabba',
      title: 'Ankita Dabba Service — Tiffin & Thali Platform',
      category: 'Full-Stack',
      year: '2026',
      role: 'Full-Stack Developer',
      description:
        'A home-cooked tiffin & thali ordering web platform featuring daily, weekly, and monthly subscription plans, Razorpay payments, and an owner management dashboard.',
      highlights: [
        'Single-day, weekly & monthly tiffin plans with Lunch/Dinner slot scheduling',
        'Razorpay serverless order creation & HMAC payment verification on Netlify',
        'Supabase-backed order tracking, admin panel & WhatsApp order integration',
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Netlify Functions', 'Razorpay'],
      image: '/images/ankita-dabba-preview.jpg',
      liveUrl: 'https://ankita-dabba.netlify.app',
      featured: true,
      githubUrl: 'https://github.com/',
    },
    {
      id: 'proj-pariselan',
      title: 'ParisÉlan — Curated Paris Travel Experience',
      category: 'Frontend',
      year: '2026',
      role: 'Frontend & UI Developer',
      description:
        'An editorial travel & tour showcase for Paris—featuring an airplane-window hero, curated tour packages, gastronomy highlights, and a seasonal visit planner.',
      highlights: [
        'Immersive full-bleed hero with glassmorphic navigation & trip CTAs',
        'Interactive seasonal guide (Jan–Dec) & curated all-inclusive tour cards',
        'High-craft responsive UI deployed on Vercel',
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
      image: '/images/pariselan-preview.png',
      liveUrl: 'https://pariselan.vercel.app/',
      featured: true,
      githubUrl: 'https://github.com/UdayKumbhar532',
    },
    {
      id: 'proj-resustudio',
      title: 'ResuStudio — AI Resume & Cover Letter Builder',
      category: 'AI / ML',
      year: '2026',
      role: 'Full-Stack & AI Developer',
      description:
        'A free, privacy-first AI resume and cover letter studio with 75 handcrafted templates, live A4 preview, ATS score checker, and watermark-free PDF/JPG/Word exports.',
      highlights: [
        '75 curated templates across fresher, modern & ATS-friendly categories',
        'Built-in AI bullet polisher, ATS resume checker & cover letter generator',
        'Instant watermark-free export in PDF, JPG, Word & TXT with local autosave',
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'AI Workflows', 'Vercel'],
      image: '/images/resustudio-preview.png',
      liveUrl: 'https://resustudio.vercel.app/',
      featured: true,
      githubUrl: 'https://github.com/UdayKumbhar532',
    },
  ],
  timeline: [
    {
      id: 'exp-2026-projects',
      type: 'work',
      roleOrDegree: 'Shipped Live Full-Stack Applications',
      organization: 'EazyPark & Ankita Dabba Service',
      location: 'Hyderabad, India',
      period: '2026 — Present',
      score: '2+ Live Builds',
      description:
        'Transitioned from learning fundamentals to shipping production-ready web platforms with real databases, authentication, and cloud deployment.',
      achievements: [
        'Built EazyPark (Vehicle Parking Reservation System) & Ankita Dabba Service (Tiffin & Thali Platform).',
        'Integrated Django, MySQL, React, Supabase, Netlify Functions, and Razorpay payment workflows.',
      ],
    },
    {
      id: 'exp-2025-learning',
      type: 'work',
      roleOrDegree: 'Project-Based Development & AI-Augmented Engineering',
      organization: 'Hands-On Preparation & Prototyping',
      location: 'Hyderabad, India',
      period: 'Since 2025',
      score: 'AI-Augmented',
      description:
        'Started actively preparing for real-world software engineering in 2025—practicing end-to-end system design, debugging, and AI-assisted workflows.',
      achievements: [
        'Adopted ChatGPT, Claude, and Google Antigravity for research, prototyping, and UI/UX refinement.',
        'Earned industry certifications from Deloitte, Physics Wallah × Microsoft, Google, and Oracle.',
      ],
    },
    {
      id: 'edu-btech',
      type: 'education',
      roleOrDegree: 'B.Tech — Computer Science & Engineering',
      organization: 'Bhaskar Engineering College, Hyderabad',
      location: 'Hyderabad, Telangana',
      period: '2023 — 2027 (Expected)',
      score: 'CGPA: 7.9 / 10',
      description:
        'Pursuing undergraduate degree in Computer Science & Engineering, completing in 2027 with strong focus on DSA, OOP, DBMS, and AI.',
      achievements: [
        'Maintaining 7.9/10 CGPA across core computer science and software engineering coursework.',
        'Applying classroom theory directly into full-stack web and AI-augmented projects.',
      ],
    },
    {
      id: 'edu-inter',
      type: 'education',
      roleOrDegree: 'Intermediate — MPC (Mathematics, Physics, Chemistry)',
      organization: 'Akashaydeep Junior College',
      location: 'Telangana, India',
      period: '2021 — 2023',
      score: '94%',
      description:
        'Completed higher secondary education with distinction, building a strong analytical and mathematical foundation.',
      achievements: [
        'Achieved 94% aggregate in the MPC stream.',
      ],
    },
  ],
  certificates: [
    {
      id: 'cert-deloitte',
      title: 'Technology Job Simulation',
      issuer: 'Deloitte (via Forage)',
      badgeText: 'DELOITTE',
      accentColor: 'emerald',
      date: 'Jul 21, 2026',
      credentialId: '6a5e3f3da285deac7463c80c',
      image: '/certificates/cert-deloitte.png',
      pdfUrl: '/certificates/cert-deloitte.pdf',
      summary:
        'Completed practical industry tasks in Coding and Software Development simulating real Deloitte technology engagements.',
      tags: ['Coding', 'Development', 'Software Engineering'],
    },
    {
      id: 'cert-pw-microsoft',
      title: 'Generative AI for All',
      issuer: 'Physics Wallah × Microsoft',
      badgeText: 'PW × MICROSOFT',
      accentColor: 'amber',
      date: 'Jan 07, 2026',
      credentialId: '2e882da8-c7d9-4679-a585-1613ce5af4a0',
      image: '/certificates/cert-pw-microsoft.png',
      pdfUrl: '/certificates/cert-pw-microsoft.pdf',
      summary:
        'Successfully completed the Generative AI for All Program covering foundational GenAI concepts and real-world applications.',
      tags: ['Generative AI', 'Microsoft', 'AI Literacy'],
    },
    {
      id: 'cert-google-prompting',
      title: 'Google Prompting Essentials',
      issuer: 'Google (Coursera Specialization)',
      badgeText: 'GOOGLE • 4 COURSES',
      accentColor: 'blue',
      date: 'Jul 03, 2026',
      credentialId: 'TYOJ1KCDBKTS',
      credentialUrl: 'https://coursera.org/verify/specialization/TYOJ1KCDBKTS',
      image: '/certificates/cert-google-prompting.png',
      pdfUrl: '/certificates/cert-google-prompting.pdf',
      summary:
        '4-course Google Specialization covering structured prompt writing, everyday workflows, data analysis, and creative AI collaboration.',
      tags: ['Prompt Engineering', 'Data Analysis', 'Google'],
    },
    {
      id: 'cert-google-ai',
      title: 'Google AI Essentials V1',
      issuer: 'Google (Coursera / Credly)',
      badgeText: 'CREDLY VERIFIED',
      accentColor: 'indigo',
      date: 'Jul 03, 2026',
      credentialId: 'mQBxJMcg',
      credentialUrl: 'https://www.credly.com/go/mQBxJMcg',
      image: '/certificates/cert-google-ai.png',
      pdfUrl: '/certificates/cert-google-ai.pdf',
      summary:
        'Earned the Google AI Essentials credential demonstrating mastery of AI-assisted productivity, responsible AI, and tool evaluation.',
      tags: ['Generative AI', 'Responsible AI', 'AI Productivity'],
    },
    {
      id: 'cert-oracle-agentic',
      title: 'Agentic AI Certified Foundations Associate',
      issuer: 'Oracle University',
      badgeText: 'ORACLE CERTIFIED',
      accentColor: 'rose',
      date: 'Jul 01, 2026',
      credentialId: '103480588AAI26OFA',
      credentialUrl: 'https://catalog-education.oracle.com',
      image: '/certificates/cert-oracle-agentic.png',
      pdfUrl: '/certificates/cert-oracle-agentic.pdf',
      summary:
        'Recognized by Oracle Corporation as Oracle Certified in AI agents, tool calling, RAG, and autonomous workflows (valid through Jul 2028).',
      tags: ['AI Agents', 'Tool Calling', 'RAG', 'Autonomous Workflows'],
    },
  ],
};
