import type { EducationItem } from './types';

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-it',
    level: 'Undergraduate Degree',
    degree: 'Bachelor of Technology — Information Technology',
    institution: 'Malla Reddy University, Hyderabad',
    duration: 'September 2022 – May 2026',
    scoreLabel: 'CGPA',
    scoreValue: '8.4 / 10',
    featured: true,
    details:
      'Focused on Artificial Intelligence, Machine Learning, Software Engineering, Database Systems, and Full-Stack Web Application Development.',
  },
  {
    id: 'intermediate-mpc',
    level: 'Intermediate (MPC)',
    degree: 'Higher Secondary Education — Mathematics, Physics & Chemistry',
    institution: 'SR Junior College, Hyderabad',
    duration: 'July 2020 – May 2022',
    scoreLabel: 'Percentage',
    scoreValue: '88%',
  },
  {
    id: 'ssc-10th',
    level: '10th Standard (SSC)',
    degree: 'Secondary School Certificate',
    institution: 'SAV High School, Hyderabad',
    duration: '2020',
    scoreLabel: 'Percentage',
    scoreValue: '93%',
  },
];
