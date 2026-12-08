import type { JourneyMilestone } from '../types/portfolio';

/**
 * Editable Development Journey Milestones
 * ---------------------------------------------------------------------------
 * Add new stages as your software engineering skills and projects grow.
 */
export const developmentJourney: JourneyMilestone[] = [
  {
    id: 'stage-curiosity',
    stage: 'Stage 01',
    title: 'Discovering Technology & Core Programming Concepts',
    timeframe: 'Early Foundations',
    description:
      'Started exploring how websites and mobile applications work beneath the surface, learning foundational HTML, CSS, and programming logic.',
    highlights: [
      'Learned semantic web structure and styling basics',
      'Began practicing Python and foundational coding exercises',
      'Built strong habits around self-directed technical study',
    ],
  },
  {
    id: 'stage-structured-learning',
    stage: 'Stage 02',
    title: 'Structured Software & Digital Skills Training',
    timeframe: 'Guided Programs',
    description:
      'Joined structured learning pathways including the FNB App Academy / UJ program, MTN Skills Academy AI learning, and HubSpot modules to connect code with real-world product thinking.',
    highlights: [
      'Practiced Git, GitHub, and Visual Studio Code workflows',
      'Explored Kotlin and Android application fundamentals',
      'Studied UI/UX principles and user-centred product flows',
    ],
  },
  {
    id: 'stage-practical-concepts',
    stage: 'Stage 03',
    title: 'Designing Practical Concepts for Real Communities',
    timeframe: 'Concept Prototyping',
    description:
      'Translated everyday challenges in education and local hospitality into structured application concepts such as Tourism Ace-It and the Khulebuse Restaurant Ordering Platform.',
    highlights: [
      'Mapped learner revision needs into Tourism Ace-It study flows',
      'Designed clear collection and delivery ordering journeys for Khulebuse',
      'Applied responsive design and component-based React thinking',
    ],
  },
  {
    id: 'stage-flagship-building',
    stage: 'Stage 04',
    title: 'Building eKhaya & Advancing Toward Full-Stack Engineering',
    timeframe: 'Current Focus',
    description:
      'Actively developing the eKhaya Student Village Management Platform while strengthening React, TypeScript, Kotlin, APIs, and database fundamentals.',
    highlights: [
      'Architecting residence, bed allocation, finance, maintenance, and security modules',
      'Refining TypeScript and React engineering practices',
      'Preparing for software engineering opportunities and collaborative teams',
    ],
  },
];
