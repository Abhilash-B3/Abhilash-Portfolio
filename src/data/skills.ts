import type { SkillCategory } from './types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    icon: 'globe',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'FastAPI'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    icon: 'brain',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Large Language Models',
      'Generative AI',
      'Computer Vision',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    icon: 'wrench',
    skills: ['n8n', 'Git', 'GitHub', 'Agile', 'Vite', 'Prisma'],
  },
  {
    id: 'professional',
    title: 'Professional Skills',
    icon: 'users',
    skills: [
      'Problem Solving',
      'Communication',
      'Teamwork',
      'Analytical Thinking',
      'Collaboration',
    ],
  },
];
