import { HighlightItem, PhilosophyPrinciple } from '../types';

export const PROFILE = {
  name: 'Suraj Ingale',
  brandMark: 'SI',
  brandLabel: 'SI — Suraj Ingale',
  title: 'Full Stack Software Engineer',
  specialization: 'Full Stack & Backend Engineering',
  experienceSummary: 'Nearly 2 years of engineering experience across production and internship roles',
  location: 'Pune, Maharashtra, India',
  shortLocation: 'Pune, India',
  availability: 'Open to Engineering Roles',
  email: 'svingale2001@gmail.com',
  github: 'https://github.com/SurajIngale',
  linkedin: 'https://www.linkedin.com/in/suraj-ingale--',
  tagline: 'Engineering reliable backend systems and end-to-end web applications.',
  heroIntro: "HELLO, WORLD! I'M",
  heroDescription:
    'I engineer production web applications, secure RESTful APIs, and data-driven backend services using TypeScript, React, Node.js, Golang, PostgreSQL, and Redis.',
  summary:
    'Full Stack Software Engineer with nearly 2 years of experience (including internships) designing and delivering production web applications, financial business logic, multi-tenant access controls, and relational data layers.',
  footerQuote: 'Clear architecture. Reliable systems. Continuous growth.',
  targetRoles: [
    'Full Stack Software Engineer',
    'Backend Software Engineer',
    'Golang Backend Engineer',
    'Software Engineer',
  ],
} as const;

export const HIGHLIGHTS: HighlightItem[] = [
  { value: 'Nearly 2 Years', label: 'Engineering Experience' },
  { value: 'B.Tech CSE', label: '8.32 CGPA · 2024' },
  { value: 'Backend & Full Stack', label: 'Primary Focus' },
  { value: 'Pune, India', label: 'Location' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Suraj Ingale, a Full Stack Software Engineer based in Pune, India, with nearly 2 years of experience across production software delivery and engineering internships.",
  'My professional work spans financial and loan management systems, accounting service integrations, residential access and visitor platforms, and multi-tenant enterprise applications.',
  'Across the stack, I focus on translating domain rules into sound relational schemas in PostgreSQL, clean REST APIs in Node.js and Golang, reliable caching in Redis, and responsive React + TypeScript interfaces.',
  'I care about how software behaves under real constraints—prioritizing data integrity, clear authorization boundaries, debuggability, and maintainable architecture while deepening my expertise in Golang and distributed systems.',
];

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    title: 'Problem-First Architecture',
    description:
      'Clarify domain rules, failure modes, and data flows before choosing abstractions or writing code.',
  },
  {
    title: 'Correctness & Data Integrity',
    description:
      'Design around strict validations, transactional consistency, least-privilege access control, and predictable API contracts.',
  },
  {
    title: 'Pragmatic Maintainability',
    description:
      'Build readable, debuggable systems across frontend and backend while continuously deepening distributed systems fundamentals.',
  },
];
