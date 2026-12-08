import type { SkillItem } from '../types/portfolio';

/**
 * Editable Technical Skills Data
 * ---------------------------------------------------------------------------
 * Skill levels intentionally reflect honest growth stages rather than
 * overstated seniority:
 * - 'Developing': Actively building projects and deepening fluency
 * - 'Practicing': Applying regularly in exercises and UI prototypes
 * - 'Foundational': Learning core syntax, structure, and principles
 * - 'Exploring': Beginning structured study and experimentation
 */
export const technicalSkills: SkillItem[] = [
  // Frontend
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    level: 'Developing',
    summary: 'Semantic markup, accessible document structure, and SEO-ready metadata.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    level: 'Developing',
    summary: 'Responsive layouts with Flexbox, Grid, Tailwind CSS, and accessible motion.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    level: 'Practicing',
    summary: 'DOM interaction, modern ES syntax, and client-side application state.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    level: 'Practicing',
    summary: 'Reusable component architecture, hooks, filtering, and interactive views.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    level: 'Foundational',
    summary: 'Typed data models, component props, and cleaner maintainability.',
  },

  // Backend
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    level: 'Foundational',
    summary: 'Core programming logic, data structures, and problem-solving scripts.',
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'Backend',
    level: 'Practicing',
    summary: 'Object-oriented principles and mobile application logic for Android.',
  },
  {
    id: 'api-fundamentals',
    name: 'API Fundamentals',
    category: 'Backend',
    level: 'Foundational',
    summary: 'Understanding HTTP requests, JSON payloads, and client-server data flow.',
  },
  {
    id: 'database-fundamentals',
    name: 'Database Fundamentals',
    category: 'Backend',
    level: 'Foundational',
    summary: 'Structured data modelling for student records, payments, and operations.',
  },

  // Tools
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'Tools',
    level: 'Developing',
    summary: 'Daily code editor workflow, extensions, formatting, and project navigation.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    level: 'Practicing',
    summary: 'Tracking commits, managing branches, and maintaining clean history.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    level: 'Practicing',
    summary: 'Repository hosting, project documentation, and static site workflows.',
  },
  {
    id: 'android-tools',
    name: 'Android Development Tools',
    category: 'Tools',
    level: 'Practicing',
    summary: 'Android Studio workspace, layouts, and app architecture exploration.',
  },

  // Design
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    category: 'Design',
    level: 'Practicing',
    summary: 'User-centred flows, visual hierarchy, contrast, and clean interfaces.',
  },
  {
    id: 'responsive-design',
    name: 'Responsive Web Design',
    category: 'Design',
    level: 'Developing',
    summary: 'Mobile-first layouts adapting smoothly across phones, tablets, and desktops.',
  },
  {
    id: 'prototyping',
    name: 'Interface Prototyping',
    category: 'Design',
    level: 'Practicing',
    summary: 'Translating real-world operational ideas into structured screen concepts.',
  },
];
