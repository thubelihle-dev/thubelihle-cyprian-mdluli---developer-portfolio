import type { ServiceInterestItem } from '../types/portfolio';

/**
 * Editable Services & Professional Growth Interests
 * ---------------------------------------------------------------------------
 * Clearly separates areas where foundational practical work can be delivered
 * today from deeper engineering domains currently under active study.
 */
export const servicesAndInterests: ServiceInterestItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    classification: 'Current Practical Capability',
    description:
      'Building clean, responsive static websites, personal brand pages, and informational business sites with semantic HTML, Tailwind CSS, and React.',
    tools: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design & Interface Prototyping',
    classification: 'Current Practical Capability',
    description:
      'Designing structured user flows, accessible layouts, and interactive interface prototypes focused on clarity and ease of use.',
    tools: ['Interface Prototyping', 'Responsive Design', 'Accessibility'],
  },
  {
    id: 'web-app-development',
    title: 'Web Application Development',
    classification: 'Active Learning & Growth Focus',
    description:
      'Advancing skills in stateful React and TypeScript applications, API integration, and structured client-side data handling.',
    tools: ['React', 'TypeScript', 'JavaScript', 'API Fundamentals'],
  },
  {
    id: 'android-development',
    title: 'Android Application Development',
    classification: 'Active Learning & Growth Focus',
    description:
      'Developing practical mobile software in Kotlin and Android development tools, with a focus on real-world community and residence use cases.',
    tools: ['Kotlin', 'Android Studio', 'Mobile UI'],
  },
  {
    id: 'software-solutions',
    title: 'Software Solutions for Operations & Property',
    classification: 'Active Learning & Growth Focus',
    description:
      'Exploring how structured software systems can streamline student accommodation, maintenance tracking, and small-business administration.',
    tools: ['Database Fundamentals', 'Python', 'System Thinking'],
  },
  {
    id: 'digital-product-development',
    title: 'Digital Product Development',
    classification: 'Active Learning & Growth Focus',
    description:
      'Combining software engineering with technology entrepreneurship to take practical ideas from early concept to usable digital products.',
    tools: ['Product Discovery', 'Git & GitHub', 'Iterative Design'],
  },
];
