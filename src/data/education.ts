import type { CertificateItem, EducationEntry } from '../types/portfolio';

/**
 * Editable Education & Professional Development Timeline
 * ---------------------------------------------------------------------------
 * Update institutions, study periods, and certificate details as you complete
 * new programs or receive verified credential URLs. Leave `credentialUrl`
 * empty ("") when no public link is attached yet.
 */
export const educationTimeline: EducationEntry[] = [
  {
    id: 'mangwazana-high-school',
    institution: 'Mangwazana High School',
    program: 'Secondary Schooling & Matric Foundation',
    period: 'Foundational Education',
    category: 'Schooling',
    description:
      'Completed secondary education, building core academic discipline and early curiosity in technology and problem solving.',
    status: 'Completed',
  },
  {
    id: 'ukzn-studies',
    institution: 'University of KwaZulu-Natal (UKZN)',
    program: 'Higher Education Studies',
    period: 'Tertiary Studies',
    category: 'Higher Education',
    description:
      'Expanded analytical thinking, independent research habits, and academic grounding while exploring how software solves institutional challenges.',
    status: 'Studies',
  },
  {
    id: 'fnb-app-academy-uj',
    institution: 'FNB App Academy / University of Johannesburg (UJ)',
    program: 'App Development & Software Foundations',
    period: 'Technical Training',
    category: 'Tech Academy',
    description:
      'Hands-on learning focused on software development fundamentals, application design thinking, and structured problem solving for web and mobile platforms.',
    status: 'Professional Development',
  },
  {
    id: 'mtn-skills-academy',
    institution: 'MTN Skills Academy',
    program: 'Artificial Intelligence & Digital Skills Learning',
    period: 'Digital Skills Program',
    category: 'AI & Digital Skills',
    description:
      'Explored modern artificial intelligence concepts, digital literacy, and how emerging tools fit into practical business and software workflows.',
    status: 'Professional Development',
  },
  {
    id: 'hubspot-learning',
    institution: 'HubSpot Academy',
    program: 'Digital & Business Foundations',
    period: 'Online Certifications',
    category: 'AI & Digital Skills',
    description:
      'Studied digital strategy and customer-focused communication to complement technical software development with business awareness.',
    status: 'Certification Learning',
  },
];

/**
 * Editable Certificates List
 * Note: Certificate IDs are intentionally omitted unless verified and added manually.
 */
export const certificatesList: CertificateItem[] = [
  {
    id: 'cert-fnb-uj',
    title: 'App Development Learning Program',
    issuer: 'FNB App Academy / UJ',
    completionDate: 'Editable — Add completion date',
    focusArea: 'Application Development & Programming Foundations',
    credentialUrl: '',
  },
  {
    id: 'cert-mtn-ai',
    title: 'Artificial Intelligence Learning Track',
    issuer: 'MTN Skills Academy',
    completionDate: 'Editable — Add completion date',
    focusArea: 'AI Awareness & Digital Innovation',
    credentialUrl: '',
  },
  {
    id: 'cert-hubspot',
    title: 'HubSpot Digital Certifications',
    issuer: 'HubSpot Academy',
    completionDate: 'Editable — Add completion date',
    focusArea: 'Digital Product & Business Communication',
    credentialUrl: '',
  },
];
