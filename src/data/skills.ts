import { SkillCategory, WorkflowPhase, EngineeringCapability } from '../types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend & API Engineering',
    description: 'Designing RESTful APIs, domain business logic, and backend services in Node.js and Golang.',
    iconName: 'Server',
    badge: 'Node.js & Golang',
    skills: [
      { name: 'Node.js', context: 'professional' },
      { name: 'Express.js', context: 'professional' },
      { name: 'Golang', context: 'learning' },
      { name: 'Fiber', context: 'learning' },
      { name: 'RESTful API Design', context: 'professional' },
      { name: 'Business Logic Modeling', context: 'professional' },
    ],
  },
  {
    id: 'database',
    title: 'Database & Caching',
    description: 'Relational schema design, ORM workflows, query tuning, and Redis caching strategies.',
    iconName: 'Database',
    badge: 'Data Layer',
    skills: [
      { name: 'PostgreSQL', context: 'professional' },
      { name: 'Redis', context: 'professional' },
      { name: 'Prisma ORM', context: 'professional' },
      { name: 'GORM', context: 'learning' },
      { name: 'MongoDB', context: 'professional' },
      { name: 'Relational Data Modeling', context: 'professional' },
    ],
  },
  {
    id: 'security',
    title: 'Authentication & Security',
    description: 'Access control boundaries, token rotation, session lifecycle, and multi-tenant isolation.',
    iconName: 'ShieldCheck',
    badge: 'Security',
    skills: [
      { name: 'JWT Authentication', context: 'professional' },
      { name: 'Access & Refresh Tokens', context: 'professional' },
      { name: 'Token Rotation', context: 'professional' },
      { name: 'OTP Verification', context: 'professional' },
      { name: 'Role-Based Access Control', context: 'professional' },
      { name: 'bcrypt & Session Security', context: 'professional' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across backend services, relational queries, and frontend systems.',
    iconName: 'Code2',
    badge: 'Core',
    skills: [
      { name: 'TypeScript', context: 'professional' },
      { name: 'JavaScript (ES6+)', context: 'professional' },
      { name: 'Go (Golang)', context: 'learning' },
      { name: 'SQL', context: 'professional' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description: 'Building accessible, responsive, and state-driven TypeScript and React applications.',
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
    id: 'tools',
    title: 'Engineering Tooling',
    description: 'Daily tooling for version control, API verification, schema inspection, and deployment workflows.',
    iconName: 'Wrench',
    badge: 'Tooling',
    skills: [
      { name: 'Git & GitHub', context: 'professional' },
      { name: 'Postman', context: 'professional' },
      { name: 'Swagger / OpenAPI', context: 'professional' },
      { name: 'Linux', context: 'professional' },
      { name: 'VS Code', context: 'professional' },
      { name: 'DBeaver', context: 'professional' },
      { name: 'GitHub Actions', context: 'professional' },
      { name: 'Docker', context: 'learning' },
    ],
  },
  {
    id: 'creative-ai',
    title: 'AI & Interactive Systems',
    description: 'Real-time multimodal AI, IPC desktop architecture, and interactive 3D engineering from personal projects.',
    iconName: 'Sparkles',
    badge: 'Personal Projects',
    skills: [
      { name: 'Electron.js', context: 'personal' },
      { name: 'Gemini Live API', context: 'personal' },
      { name: 'WebSocket', context: 'personal' },
      { name: 'Three.js', context: 'personal' },
      { name: 'React Three Fiber', context: 'personal' },
      { name: 'Spline', context: 'personal' },
      { name: 'Framer Motion', context: 'personal' },
      { name: 'MCP', context: 'personal' },
    ],
  },
];

export const WORKFLOW_PHASES: WorkflowPhase[] = [
  {
    step: '01',
    title: 'Understand',
    description:
      'Clarify business rules, system constraints, failure modes, and data-consistency requirements before designing solutions.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Model relational schemas, define clear API contracts, plan access-control boundaries, and evaluate architectural tradeoffs.',
  },
  {
    step: '03',
    title: 'Develop',
    description:
      'Write typed, modular backend services and responsive interfaces with explicit validations and predictable error handling.',
  },
  {
    step: '04',
    title: 'Validate',
    description:
      'Verify edge cases, inspect SQL/API behavior, resolve bottlenecks, and ensure production-ready reliability.',
  },
];

export const ENGINEERING_CAPABILITIES: EngineeringCapability[] = [
  {
    id: 'financial-systems',
    title: 'Financial Systems & Business Logic',
    description:
      'Production experience implementing loan management workflows, EMI schedules, interest computation, accounting integrations, and transaction validations.',
    iconName: 'Landmark',
  },
  {
    id: 'auth-security',
    title: 'Authentication & Access Security',
    description:
      'Implementing JWT and refresh-token rotation, OTP verification, bcrypt hashing, session controls, and role-based permission checks.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'multi-tenant',
    title: 'Multi-Tenant Enterprise Architecture',
    description:
      'Building organization onboarding, tenant provisioning, tenant isolation, RBAC enforcement, and dynamic role-governed UI navigation.',
    iconName: 'Building2',
  },
  {
    id: 'database-engineering',
    title: 'Database Engineering & Caching',
    description:
      'Relational data modeling in PostgreSQL, Prisma ORM and GORM workflows, query optimization, and Redis caching for responsive endpoints.',
    iconName: 'Database',
  },
  {
    id: 'api-integration',
    title: 'Backend Services & API Design',
    description:
      'Building maintainable RESTful APIs in Node.js and Golang (Fiber) and integrating frontend modules with external and accounting services.',
    iconName: 'GitBranch',
  },
  {
    id: 'debugging-reliability',
    title: 'Debugging & Production Reliability',
    description:
      'Tracing data-consistency bugs, hardening input/state validations, and resolving production issues systematically.',
    iconName: 'Bug',
  },
];

export const EXPLORING_TOPICS: string[] = [
  'Go Concurrency (Goroutines & Channels)',
  'Backend Systems Architecture',
  'System Design & Tradeoffs',
  'Distributed Systems',
  'Event Streaming (Apache Kafka)',
  'Microservices Architecture',
  'Docker & Kubernetes',
  'AI-Powered Applications',
];
