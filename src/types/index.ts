export type Theme = 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightItem {
  value: string;
  label: string;
}

export interface PhilosophyPrinciple {
  title: string;
  description: string;
}

export type ProjectCategory = 'Professional Project' | 'Personal Project' | 'Internship Project';

export type ProjectDomain = 'fintech' | 'society' | 'enterprise' | 'ai' | 'ecommerce' | 'scheduling';

export interface Project {
  id: string;
  number: string;
  name: string;
  category: ProjectCategory;
  title: string;
  subtitle?: string;
  overview: string;
  contributions: string[];
  engineeringFocus: string[];
  techStack: string[];
  featured: boolean;
  domain: ProjectDomain;
  note?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  responsibilities: string[];
}

export interface SkillItem {
  name: string;
  context?: 'professional' | 'personal' | 'learning';
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  skills: SkillItem[];
}

export interface WorkflowPhase {
  step: string;
  title: string;
  description: string;
}

export interface EngineeringCapability {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  score?: string;
  type: 'degree' | 'training';
  note?: string;
}
