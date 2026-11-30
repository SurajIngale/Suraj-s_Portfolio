import { HighlightItem, PhilosophyPrinciple } from '../types';

export const RESUME_PATH = `${import.meta.env.BASE_URL}assets/resume/Suraj_Ingale_Resume.pdf`;
export const RESUME_FILENAME = 'Suraj_Ingale_Resume.pdf';

export const PROFILE = {
  name: 'Suraj Ingale',
  brandMark: 'SI',
  brandLabel: 'SI — Suraj Ingale',
  title: 'Full Stack Software Developer',
  specialization: 'Full Stack Development & Backend Engineering',
  experienceSummary: 'Nearly 2 years of professional experience, including internships',
  location: 'Pune, Maharashtra, India',
  shortLocation: 'Pune, India',
  availability: 'Open to Opportunities',
  email: 'svingale2001@gmail.com',
  github: 'https://github.com/SurajIngale',
  linkedin: 'https://www.linkedin.com/in/suraj-ingale--',
  tagline: 'Building scalable systems. Engineering meaningful experiences.',
  heroIntro: "HELLO, WORLD! I'M",
  heroDescription:
    'I build secure backend systems, scalable web applications, and intuitive digital experiences using modern software engineering practices.',
  summary:
    'Full Stack Software Developer with nearly 2 years of professional experience building scalable, secure, and user-centric web applications. Experienced in developing responsive interfaces, robust backend systems, REST APIs, complex business logic, and production-ready software solutions.',
  footerQuote: 'Building with purpose. Always learning.',
  targetRoles: [
    'Full Stack Software Developer',
    'Backend Software Developer',
    'Golang Developer',
    'Software Engineer',
  ],
} as const;

export const HIGHLIGHTS: HighlightItem[] = [
  { value: 'Nearly 2 Years', label: 'Professional Experience' },
  { value: 'B.Tech CSE', label: 'Engineering Graduate' },
  { value: 'Full Stack & Backend', label: 'Engineering Focus' },
  { value: 'Pune, India', label: 'Based In' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Suraj Ingale, a Full Stack Software Developer based in Pune, India, with nearly 2 years of professional experience developing secure, scalable, and user-centric software applications.",
  'My professional experience includes financial management platforms, accounting integrations, society and visitor management systems, multi-tenant enterprise applications, and complex backend workflows.',
  'I work across the application stack, from designing database models and developing secure REST APIs to implementing business logic and building responsive user interfaces.',
  'My core technical experience includes JavaScript, TypeScript, React, Node.js, PostgreSQL, Prisma, and Redis, along with hands-on backend development using Golang, Fiber, and GORM.',
  'I enjoy solving real-world engineering problems, understanding system architecture, and transforming business requirements into reliable software solutions.',
  "I'm currently strengthening my expertise in Golang, backend engineering, system design, and distributed systems.",
];

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    title: 'Build with Purpose',
    description: 'Create software that solves meaningful real-world problems.',
  },
  {
    title: 'Engineer for Reliability',
    description:
      'Prioritize maintainability, security, data integrity, and reliable application behavior.',
  },
  {
    title: 'Never Stop Learning',
    description: 'Continuously improve technical knowledge and engineering practices.',
  },
];

