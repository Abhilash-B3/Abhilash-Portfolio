import type { ProjectCategory, ProjectItem } from './types';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI / ML',
  'Full Stack',
  'Web Applications',
  'Innovation',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'careerpath-ai',
    title: 'CareerPath AI',
    description:
      'AI career guidance and skill diagnostics powered by Decision Tree ML, SHAP explainability, and personalized learning roadmaps.',
    categories: ['AI / ML', 'Full Stack'],
    technologies: ['React', 'TypeScript', 'Python', 'Tailwind CSS', 'SQLite', 'SHAP'],
    githubUrl: 'https://github.com/Abhilash-B3/CareerPath-AI',
    visualKey: 'careerpath',
  },
  {
    id: 'rteed',
    title: 'RtEED',
    subtitle: 'Real-Time Employee Emotion & Stress Detection',
    description:
      'Real-time computer vision platform detecting facial emotions and stress levels with a FastAPI backend and React dashboard.',
    categories: ['AI / ML', 'Full Stack'],
    technologies: ['Python', 'FastAPI', 'Computer Vision', 'React', 'TypeScript', 'MongoDB'],
    githubUrl:
      'https://github.com/Abhilash-B3/RtEED-Real-Time-Employee-Emotion-and-Stress-Detection',
    visualKey: 'rteed',
  },
  {
    id: 'travai',
    title: 'TravAI',
    description:
      'AI travel and hospitality platform unifying property operations, bookings, guest experiences, and business analytics.',
    categories: ['AI / ML', 'Full Stack', 'Innovation'],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'React.js', 'JavaScript', 'Gemini AI'],
    githubUrl: 'https://github.com/Abhilash-B3/TravAI',
    visualKey: 'travai',
  },
  {
    id: 'weapon-criminal-detection',
    title: 'Weapon and Criminal Detection',
    description:
      'Autonomous security system using YOLOv8 and DeepFace for real-time weapon detection, facial recognition, and instant alerts.',
    categories: ['AI / ML', 'Innovation'],
    technologies: ['Python', 'YOLOv8', 'DeepFace', 'Computer Vision', 'TypeScript'],
    githubUrl: 'https://github.com/Abhilash-B3/Weapon-and-Criminal-Detection',
    visualKey: 'sentinel',
  },
  {
    id: 'legacy-iq',
    title: 'Legacy IQ',
    description:
      'AI codebase intelligence platform analyzing legacy repositories to map architecture, business rules, and modernization paths.',
    categories: ['AI / ML', 'Innovation'],
    technologies: ['Python', 'TypeScript', 'JavaScript', 'Static Analysis', 'Generative AI'],
    githubUrl: 'https://github.com/Abhilash-B3/Legacy-IQ',
    visualKey: 'legacyiq',
  },
  {
    id: 'xplain-gh-bv',
    title: 'Xplain GH BV',
    description:
      'Real-time production web application built for a logistics business with structured operational workflows.',
    categories: ['Full Stack', 'Web Applications'],
    technologies: ['TypeScript', 'JavaScript', 'React', 'Vite', 'Tailwind CSS', 'Prisma'],
    githubUrl: 'https://github.com/Abhilash-B3/xplainghbv',
    liveUrl: 'https://xplainghbv.com/',
    visualKey: 'xplain',
  },
  {
    id: 'academix',
    title: 'AcademiX',
    description:
      'University student platform enabling peer project collaboration, study groups, technical events, and resource sharing.',
    categories: ['Web Applications', 'Full Stack'],
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Abhilash-B3/AcademiX_Project',
    visualKey: 'academix',
  },
  {
    id: 'careerfluence',
    title: 'CAREERFLUENCE',
    description:
      'Career guidance platform mapping intermediate streams, graduation pathways, job options, and government job alerts.',
    categories: ['Web Applications', 'Innovation'],
    technologies: ['JavaScript', 'Python', 'TypeScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Abhilash-B3/CAREERFLUENCE',
    visualKey: 'careerfluence',
  },
  {
    id: 'unify',
    title: 'UniFY',
    description:
      'Interactive campus platform helping university students join discussions, share resources, and build connections.',
    categories: ['Web Applications'],
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Abhilash-B3/UniFY',
    visualKey: 'unify',
  },
];
