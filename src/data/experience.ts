import { ExperienceItem } from '../types';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'shaurya-technosoft',
    role: 'Associate Software Developer',
    company: 'Shaurya Technosoft Pvt. Ltd.',
    location: 'Pune, Maharashtra',
    period: 'May 2025 – Present',
    current: true,
    responsibilities: [
      'Engineered and maintained production full-stack applications across React/TypeScript interfaces and Node.js and Golang backend services.',
      'Designed secure RESTful APIs and financial business logic for loan management, EMI schedules, interest computation, and transaction validations.',
      'Implemented JWT/OTP authentication, session lifecycle controls, and role-based access control (RBAC) across multi-tenant workflows.',
      'Improved runtime efficiency through PostgreSQL query optimization, relational data modeling, and Redis caching strategies.',
      'Investigated production defects, resolved data-consistency edge cases, and collaborated with cross-functional teams on reliable releases.',
    ],
  },
  {
    id: 'delxn-technologies',
    role: 'Software Development Intern',
    company: 'DelXN Technologies Pvt. Ltd.',
    location: 'Pune, Maharashtra',
    period: 'April 2025 – May 2025',
    current: false,
    responsibilities: [
      'Developed and maintained full-stack application features using React.js, Node.js, and RESTful APIs.',
      'Integrated frontend views with backend endpoints, resolved application bugs, and improved feature reliability.',
    ],
  },
  {
    id: 'scalefull-technologies',
    role: 'Software Development Intern',
    company: 'ScaleFull Technologies LLP',
    location: 'Pune, Maharashtra',
    period: 'February 2024 – August 2024',
    current: false,
    responsibilities: [
      'Built full-stack e-commerce and appointment management web applications using React.js, Node.js, Express.js, and MongoDB.',
      'Implemented authentication workflows, REST API integrations, and responsive UI components with the engineering team.',
    ],
  },
];
