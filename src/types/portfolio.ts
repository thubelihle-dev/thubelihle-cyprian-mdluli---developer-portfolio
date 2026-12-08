export type ThemeMode = 'dark' | 'light';

export type SkillLevel = 'Developing' | 'Foundational' | 'Practicing' | 'Exploring';

export type SkillCategory = 'Frontend' | 'Backend' | 'Tools' | 'Design';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  summary: string;
}

export type ProjectCategory = 'All' | 'In Development' | 'Concept' | 'Web & Android' | 'UI/UX Design';

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  status: string;
  filterTags: Exclude<ProjectCategory, 'All'>[];
  featured: boolean;
  year: string;
  role: string;
  overview: string;
  problemContext: string;
  features: string[];
  technologies: string[];
  logoUrl?: string;
  logoAlt?: string;
  gallery: ProjectImage[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  program: string;
  period: string;
  category: 'Schooling' | 'Higher Education' | 'Tech Academy' | 'AI & Digital Skills';
  description: string;
  status: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  completionDate: string;
  credentialUrl?: string;
  focusArea: string;
}

export interface JourneyMilestone {
  id: string;
  stage: string;
  title: string;
  timeframe: string;
  description: string;
  highlights: string[];
}

export interface ServiceInterestItem {
  id: string;
  title: string;
  classification: 'Current Practical Capability' | 'Active Learning & Growth Focus';
  description: string;
  tools: string[];
}

export interface PersonalProfile {
  fullName: string;
  shortName: string;
  monogram: string;
  title: string;
  subtitle: string;
  location: string;
  introShort: string;
  biography: string[];
  ambitions: string[];
  domainInterests: string[];
  avatarUrl: string;
  avatarAlt: string;
  cvUrl: string;
  cvFilename: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}
