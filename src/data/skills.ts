import { SkillCategory, WorkflowPhase, EngineeringCapability } from '../types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across frontend interfaces, backend services, and database queries.',
    iconName: 'Code2',
    badge: 'Core',
    skills: [
      { name: 'JavaScript (ES6+)', context: 'professional' },
      { name: 'TypeScript', context: 'professional' },
      { name: 'Go (Golang)', context: 'learning' },
      { name: 'SQL', context: 'professional' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building responsive, accessible, and state-driven web interfaces.',
    iconName: 'Layout',
    badge: 'Production',
    skills: [
      { name: 'React.js', context: 'professional' },
      { name: 'HTML5', context: 'professional' },
      { name: 'CSS3', context: 'professional' },
      { name: 'Tailwind CSS', context: 'professional' },
      { name: 'Bootstrap', context: 'professional' },
      { name: 'Redux', context: 'professional' },
      { name: 'Responsive Web Design', context: 'professional' },
      { name: 'REST API Integration', context: 'professional' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Designing RESTful APIs, business logic, and hands-on Golang backend services.',
    iconName: 'Server',
    badge: 'Backend & Golang',
    skills: [
      { name: 'Node.js', context: 'professional' },
      { name: 'Express.js', context: 'professional' },
      { name: 'Golang', context: 'learning' },
      { name: 'Fiber', context: 'learning' },
      { name: 'RESTful API Development', context: 'professional' },
      { name: 'API Design', context: 'professional' },
      { name: 'Business Logic Implementation', context: 'professional' },
    ],
  },
  {
    id: 'database',
    title: 'Database & Caching',
    description: 'Relational data modeling, ORM workflows, query optimization, and caching.',
    iconName: 'Database',
    badge: 'Data Layer',
    skills: [
      { name: 'PostgreSQL', context: 'professional' },
      { name: 'MongoDB', context: 'professional' },
      { name: 'Redis', context: 'professional' },
      { name: 'Prisma ORM', context: 'professional' },
      { name: 'GORM', context: 'learning' },
      { name: 'Database Design', context: 'professional' },
    ],
  },
  {
    id: 'security',
    title: 'Authentication & Security',
    description: 'Implementing access control, token rotation, and multi-tenant session security.',
    iconName: 'ShieldCheck',
    badge: 'Security',
    skills: [
      { name: 'JWT Authentication', context: 'professional' },
      { name: 'OTP Authentication', context: 'professional' },
      { name: 'Role-Based Access Control', context: 'professional' },
      { name: 'bcrypt', context: 'professional' },
      { name: 'Session Management', context: 'professional' },
      { name: 'Access and Refresh Tokens', context: 'professional' },
      { name: 'Token Rotation', context: 'professional' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools & Platforms',
    description: 'Daily engineering tooling for version control, API docs, containers, and CI/CD.',
    iconName: 'Wrench',
    badge: 'Tooling',
    skills: [
      { name: 'Git', context: 'professional' },
      { name: 'GitHub', context: 'professional' },
      { name: 'Postman', context: 'professional' },
      { name: 'VS Code', context: 'professional' },
      { name: 'Swagger/OpenAPI', context: 'professional' },
      { name: 'Linux', context: 'professional' },
      { name: 'Docker', context: 'professional' },
      { name: 'GitHub Actions', context: 'professional' },
      { name: 'DBeaver', context: 'professional' },
    ],
  },
  {
    id: 'creative-ai',
    title: 'Creative Development & AI',
    description: 'Interactive 3D, motion, and real-time AI desktop experiences from personal projects.',
    iconName: 'Sparkles',
    badge: 'Personal & AI',
    skills: [
      { name: 'Three.js', context: 'personal' },
      { name: 'React Three Fiber', context: 'personal' },
      { name: 'Spline', context: 'personal' },
      { name: 'Framer Motion', context: 'personal' },
      { name: 'Electron.js', context: 'personal' },
      { name: 'Gemini Live API', context: 'personal' },
      { name: 'WebSocket', context: 'personal' },
      { name: 'MCP', context: 'personal' },
    ],
  },
];

export const WORKFLOW_PHASES: WorkflowPhase[] = [
  {
    step: '01',
    title: 'Understand',
    description:
      'Analyze business requirements, user needs, application behavior, and edge cases.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Plan application architecture, database models, APIs, and development workflows.',
  },
  {
    step: '03',
    title: 'Develop',
    description:
      'Implement clean, secure, maintainable, and reliable software functionality.',
  },
  {
    step: '04',
    title: 'Validate',
    description:
      'Test scenarios, investigate issues, review implementation, and prepare reliable releases.',
  },
];

export const ENGINEERING_CAPABILITIES: EngineeringCapability[] = [
  {
    id: 'financial-systems',
    title: 'Financial Systems & Business Logic',
    description:
      'Experience working with loan management, EMI calculations, interest computation, repayment schedules, accounting integrations, and financial validations.',
    iconName: 'Landmark',
  },
  {
    id: 'auth-security',
    title: 'Authentication & Security',
    description:
      'Experience implementing JWT authentication, OTP verification, role-based permissions, session management, and token rotation.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'multi-tenant',
    title: 'Multi-Tenant Architecture',
    description:
      'Contributions to enterprise applications involving organization-specific access, tenant isolation, RBAC, and dynamic role-based navigation.',
    iconName: 'Building2',
  },
  {
    id: 'database-engineering',
    title: 'Database Engineering',
    description:
      'Experience working with relational data models, ORM-based database operations, SQL queries, data validations, and caching strategies.',
    iconName: 'Database',
  },
  {
    id: 'api-integration',
    title: 'API Development & Integration',
    description:
      'Development of REST APIs and integration of application modules with backend services and external systems.',
    iconName: 'GitBranch',
  },
  {
    id: 'debugging-reliability',
    title: 'Debugging & System Reliability',
    description:
      'Experience investigating application issues, handling edge cases, improving validations, and resolving production problems.',
    iconName: 'Bug',
  },
];

export const EXPLORING_TOPICS: string[] = [
  'Advanced Golang',
  'Goroutines and Channels',
  'Backend Engineering',
  'System Design',
  'Distributed Systems',
  'Apache Kafka',
  'Microservices Architecture',
  'Docker and Kubernetes',
  'AI-Powered Applications',
];

