import type {
  ActivityItem,
  CoreBrainsFocusArea,
  NavItem,
  PillarItem,
  StatItem,
} from './types';

export const PROFILE = {
  fullName: 'Abhilash B',
  brandMark: 'ABHILASH B',
  greeting: "Hello, I'm Abhilash B",
  heroHeadlineLine1: 'Building Intelligent Solutions.',
  heroHeadlineLine2: 'Engineering Real-World Impact.',
  roleLine: 'AI/ML Engineer | Full-Stack Developer | Founder of CoreBrains',
  portraitCaptionRole: 'AI Enthusiast · Founder, CoreBrains',
  footerRoleLine: 'AI/ML Engineer | Full-Stack Developer',
  heroDescription:
    'Building intelligent applications, AI-powered solutions, and scalable digital products that turn complex challenges into practical real-world impact.',
  location: 'Hyderabad, Telangana, India',
  email: 'abhilash17.it@gmail.com',
  phoneDisplay: '+91 8125439988',
  phoneHref: 'tel:+918125439988',
  whatsappNumber: '918125439988',
  whatsappDirectUrl: 'https://wa.me/918125439988',
  linkedinUrl: 'https://www.linkedin.com/in/abhilash-b-915ba4256/',
  githubUrl: 'https://github.com/Abhilash-B3',
  coreBrainsUrl: 'https://www.linkedin.com/company/corebrains/?viewAsMember=true',
  portraitPath: '/assets/aistudio/IMG_20261203_120346_d154ce55.png',
  portraitWebp416: '/assets/aistudio/portrait-416.webp',
  portraitWebp640: '/assets/aistudio/portrait-640.webp',
  resumePath: '/Abhilash_B_Resume.pdf',
  resumeFileName: 'Abhilash_B_Resume.pdf',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'corebrains', label: 'CoreBrains', href: '#corebrains' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "AI/ML Engineer and Full-Stack Developer with a B.Tech in Information Technology, focused on combining artificial intelligence with modern software engineering to ship practical digital products.",
  'As Founder of CoreBrains, I work on intelligent systems, workflow automation, and technology-driven solutions that solve real-world business challenges.',
];

export const ABOUT_PILLARS: PillarItem[] = [
  {
    id: 'ai-engineering',
    title: 'AI & Engineering',
    description:
      'Building intelligent applications and practical AI/ML solutions.',
    icon: 'cpu',
  },
  {
    id: 'product-development',
    title: 'Product Development',
    description:
      'Developing scalable web applications and technology-driven products.',
    icon: 'layers',
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    description:
      'Leading CoreBrains to solve real-world business challenges.',
    icon: 'compass',
  },
];

export const VERIFIED_STATS: StatItem[] = [
  {
    value: '8.4',
    label: 'CGPA',
    context: 'B.Tech IT, Malla Reddy University',
  },
  {
    value: '2 Internships',
    label: 'Experience',
    context: 'The AI School & VISWAM AI',
  },
];

export const COREBRAINS_FOCUS_AREAS: CoreBrainsFocusArea[] = [
  {
    id: 'enterprise-ai',
    title: 'Enterprise AI & Agentic Systems',
    detail:
      'Intelligent agents and AI-powered products designed for real-world business operations.',
    icon: 'bot',
  },
  {
    id: 'ai-automation',
    title: 'AI Automation & Workflow Engineering',
    detail:
      'Smarter processes that reduce repetitive work and improve efficiency.',
    icon: 'workflow',
  },
  {
    id: 'custom-software',
    title: 'Custom Software & SaaS Platforms',
    detail:
      'Secure, scalable applications built around business needs.',
    icon: 'blocks',
  },
  {
    id: 'crm-integration',
    title: 'CRM & Business Systems Integration',
    detail:
      'Intelligent CRM systems that simplify customer management, automate workflows and streamline operations.',
    icon: 'network',
  },
  {
    id: 'long-term-partnership',
    title: 'Long-Term Technology Partnership',
    detail:
      'Continuous optimization, innovation, and technical support aligned with evolving business goals.',
    icon: 'handshake',
  },
];

export const COREBRAINS_DATA = {
  heading: 'Building Beyond Code.',
  subtitle: 'Founder — CoreBrains',
  paragraphs: [
    'CoreBrains is an AI and software initiative focused on building intelligent products, automation workflows, and scalable business systems.',
    'Our vision is to bridge emerging technologies with practical real-world operational challenges.',
  ],
  focusAreas: COREBRAINS_FOCUS_AREAS,
  ctaLabel: 'Explore CoreBrains',
  linkedinUrl: PROFILE.coreBrainsUrl,
};

export const ACTIVITIES_DATA: ActivityItem[] = [
  {
    id: 'hackathon-tech-summit',
    title: 'Hackathon and Tech Summit',
    category: 'Hackathons & Technical Events · March 2025',
    description:
      'Participated in the Hackathon and Tech Summit hosted by Knowvation Learnings, collaborating on innovative technical problem solving.',
    icon: 'award',
    certificateUrl: '/assets/aistudio/Knowvation_Learnings_426bb90f.pdf',
  },
  {
    id: 'hackathon-lead',
    title: '24-Hour Technical Hackathon Coordinator',
    category: 'Leadership',
    description:
      'Served as Technical Coordinator and conducted a 24-hour hackathon at Malla Reddy University.',
    icon: 'trophy',
  },
  {
    id: 'freelance-ai',
    title: 'Freelance AI & ML Client Delivery',
    category: 'Applied Freelancing',
    description:
      'Collaborated with a self-managed team to deliver machine learning, deep learning, and AI client solutions.',
    icon: 'sparkles',
  },
  {
    id: 'hackathons',
    title: 'Hackathons & Prototyping',
    category: 'Innovation Events',
    description:
      'Built rapid working prototypes across technical hackathons under tight collaborative timelines.',
    icon: 'terminal',
  },
  {
    id: 'coding-competitions',
    title: 'Competitive Coding',
    category: 'Problem Solving',
    description:
      'Participated in coding competitions focused on algorithmic thinking and structured problem solving.',
    icon: 'code',
  },
];
