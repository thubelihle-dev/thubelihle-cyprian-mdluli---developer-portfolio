import type { ProjectCategory, ProjectItem, SkillCategory, SkillItem } from '../types/portfolio';

export function filterProjects(projects: ProjectItem[], category: ProjectCategory): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.filterTags.includes(category));
}

export function filterSkills(skills: SkillItem[], category: SkillCategory | 'All'): SkillItem[] {
  if (category === 'All') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function getSkillCategories(skills: SkillItem[]): SkillCategory[] {
  const seen = new Set<SkillCategory>();
  for (const skill of skills) {
    seen.add(skill.category);
  }
  return Array.from(seen);
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a short subject (at least 3 characters).';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(recipientEmail: string, values: ContactFormValues): string {
  const subject = encodeURIComponent(`[Portfolio Inquiry] ${values.subject.trim()}`);
  const body = encodeURIComponent(
    `${values.message.trim()}\n\n---\nFrom: ${values.name.trim()}\nReply-to: ${values.email.trim()}`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export type AppRoute =
  | { view: 'home'; sectionId?: string }
  | { view: 'project'; slug: string }
  | { view: 'not-found'; requestedPath: string };

const KNOWN_SECTION_IDS = new Set([
  'top',
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'journey',
  'services',
  'contact',
]);

export function parseAppRoute(hash: string, knownProjectSlugs: string[]): AppRoute {
  const cleaned = hash.trim();
  if (!cleaned || cleaned === '#' || cleaned === '#/' || cleaned === '#top') {
    return { view: 'home' };
  }

  if (cleaned.startsWith('#/project/')) {
    const slug = cleaned.slice('#/project/'.length).replace(/\/+$/, '');
    if (knownProjectSlugs.includes(slug)) {
      return { view: 'project', slug };
    }
    return { view: 'not-found', requestedPath: cleaned };
  }

  if (cleaned.startsWith('#/')) {
    return { view: 'not-found', requestedPath: cleaned };
  }

  const sectionId = cleaned.startsWith('#') ? cleaned.slice(1) : cleaned;
  if (KNOWN_SECTION_IDS.has(sectionId)) {
    return { view: 'home', sectionId };
  }

  return { view: 'not-found', requestedPath: cleaned };
}
