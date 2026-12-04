export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type PillarIconKey = 'cpu' | 'layers' | 'compass';

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  icon: PillarIconKey;
}

export interface StatItem {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  summary: string;
  responsibilities: string[];
}

export type SkillCategoryIcon =
  | 'code'
  | 'globe'
  | 'database'
  | 'brain'
  | 'wrench'
  | 'users';

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillCategoryIcon;
  skills: string[];
}

export type ProjectCategory =
  | 'All'
  | 'AI / ML'
  | 'Full Stack'
  | 'Web Applications'
  | 'Innovation';

export type ProjectVisualKey =
  | 'careerpath'
  | 'rteed'
  | 'travai'
  | 'sentinel'
  | 'legacyiq'
  | 'xplain'
  | 'academix'
  | 'careerfluence'
  | 'unify';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  visualKey: ProjectVisualKey;
}

export type CertificationIssuerKey =
  | 'anthropic'
  | 'nptel'
  | 'aws'
  | 'coursera'
  | 'ibm'
  | 'zscaler'
  | 'knowvation';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate?: string;
  issuerKey: CertificationIssuerKey;
  credentialUrl?: string;
}

export interface EducationItem {
  id: string;
  level: string;
  degree: string;
  institution: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  featured?: boolean;
  details?: string;
}

export type CoreBrainsIconKey =
  | 'bot'
  | 'workflow'
  | 'blocks'
  | 'network'
  | 'handshake';

export interface CoreBrainsFocusArea {
  id: string;
  title: string;
  detail: string;
  icon: CoreBrainsIconKey;
}

export type ActivityIconKey = 'trophy' | 'sparkles' | 'terminal' | 'code' | 'award';

export interface ActivityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: ActivityIconKey;
  certificateUrl?: string;
}
