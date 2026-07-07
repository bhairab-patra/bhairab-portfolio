export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
}

export interface ProjectItem {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  gradient: string;
}

export interface StatItem {
  value: string;
  label: string;
}

// ------------------------------------------------------------
// Edit everything below to personalize the site.
// ------------------------------------------------------------

export const PROFILE = {
  name: 'Bhairab Patra',
  role: 'Senior Software Engineer',
  tagline: 'Building scalable enterprise systems with Java microservices, Angular and cloud-native architecture.',
  location: 'India',
  email: 'bhairabpatra.iitd@gmail.com',
  resumeUrl: 'assets/resume.pdf',
  avatarInitials: 'BP',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com/', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:bhairabpatra.iitd@gmail.com', icon: 'mail' },
];

export const STATS: StatItem[] = [
  { value: '10+', label: 'Years of experience' },
  { value: '20+', label: 'Microservices shipped' },
  { value: '8', label: 'Teams mentored' },
  { value: '99.9%', label: 'Prod uptime target' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm a backend-leaning full-stack engineer with a decade of experience designing and shipping enterprise-grade systems — from domain-driven Java microservices to responsive Angular front-ends.",
  'My recent focus has been building event-driven microservice ecosystems (employee-service, department-service and friends) and containerizing them end-to-end with Docker and Kubernetes for reliable, horizontally-scalable delivery.',
  "I care about clean architecture boundaries, observability, and developer experience — the kind of decisions that keep a system maintainable long after the first release.",
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Languages & Backend',
    items: ['Java', 'Spring Boot', 'Spring Cloud', 'REST APIs', 'Node.js'],
  },
  {
    category: 'Frontend',
    items: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Nx Monorepo'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['Docker', 'Kubernetes', 'Helm', 'CI/CD', 'GitHub Actions'],
  },
  {
    category: 'Architecture',
    items: ['Microservices', 'Domain-Driven Design', 'Event-Driven Systems', 'API Gateway', 'SOLID'],
  },
  {
    category: 'Data',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Kafka'],
  },
  {
    category: 'Practices',
    items: ['TDD', 'Code Review', 'System Design', 'Mentoring', 'Agile/Scrum'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Current Company',
    period: '2022 — Present',
    location: 'Remote',
    points: [
      'Designed and containerized a suite of Java microservices (employee-service, department-service) orchestrated on Kubernetes.',
      'Led migration of a monolithic Angular app to an Nx-based monorepo, cutting build times and improving code sharing across teams.',
      'Introduced CI/CD pipelines and Helm charts that reduced deployment time from hours to minutes.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Previous Company',
    period: '2018 — 2022',
    location: 'On-site',
    points: [
      'Built and maintained REST APIs powering customer-facing Angular applications at scale.',
      'Collaborated cross-functionally to define domain boundaries using DDD principles.',
      'Mentored junior engineers on testing practices, code quality, and system design fundamentals.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Early Career Company',
    period: '2015 — 2018',
    location: 'On-site',
    points: [
      'Developed full-stack features across Java backends and JavaScript front-ends.',
      'Owned production support and incident response for core business applications.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    name: 'Ecommerce Platform',
    description: 'Nx Angular monorepo powering a modular ecommerce storefront and admin console, with shared design-system libraries and independent deployable apps.',
    tags: ['Angular', 'Nx', 'TypeScript', 'RxJS'],
    gradient: 'linear-gradient(135deg, #2563eb, #0d9488)',
  },
  {
    name: 'Microservices Suite',
    description: 'A set of domain-driven Java microservices (employee-service, department-service) containerized and deployed on Kubernetes with service discovery and centralized config.',
    tags: ['Java', 'Spring Boot', 'Docker', 'Kubernetes'],
    gradient: 'linear-gradient(135deg, #0891b2, #2563eb)',
  },
  {
    name: 'K8s Delivery Pipeline',
    description: 'End-to-end CI/CD pipeline with automated builds, image scanning, and Helm-based rollouts across dev, staging and production clusters.',
    tags: ['Kubernetes', 'Helm', 'GitHub Actions', 'Docker'],
    gradient: 'linear-gradient(135deg, #334155, #0d9488)',
  },
];
