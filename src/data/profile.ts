import type { PersonalProfile } from '../types/portfolio';

/**
 * Editable Personal Brand Configuration
 * ---------------------------------------------------------------------------
 * Update your contact email, profile links, CV file, and profile photograph
 * below. Leave `githubUrl` or `linkedinUrl` as an empty string ("") to keep
 * them hidden from the interface until your live profile URLs are ready.
 *
 * To replace your portrait photo or CV PDF:
 * 1. Place your file in `public/images/` or `public/documents/`
 * 2. Update `avatarUrl` or `cvUrl` below (e.g. `'./documents/Thubelihle-Mdluli-CV.pdf'`)
 */
export const personalProfile: PersonalProfile = {
  fullName: 'Thubelihle Cyprian Mdluli',
  shortName: 'Thubelihle Mdluli',
  monogram: 'TCM',
  title: 'Aspiring Software Developer',
  subtitle: 'Web Development · Application Development · UI/UX Design',
  location: 'South Africa',
  introShort:
    'I am an aspiring software developer passionate about technology, software development, digital innovation and building practical solutions to real-world problems.',
  biography: [
    'I am an aspiring software developer passionate about technology, software development, digital innovation and building practical solutions to real-world problems. I enjoy exploring how technology can improve businesses, education, property management and everyday experiences.',
    'I am continuously developing my technical skills through practical projects, independent learning and professional development.',
  ],
  ambitions: [
    'Software engineering',
    'Full-stack web development',
    'Android application development',
    'UI/UX and digital product design',
    'Technology entrepreneurship',
    'Building innovative software solutions',
  ],
  domainInterests: [
    'Software development',
    'Technology and innovation',
    'Web applications',
    'Android development',
    'Property technology',
    'Digital business solutions',
  ],
  avatarUrl: './assets/aistudio/IMG-20260527-WA0020_217db70d.jpg',
  avatarAlt: 'Thubelihle Cyprian Mdluli portrait photograph',
  cvUrl: './assets/aistudio/THUBELIHLE_CYPRIAN_MDLULI_2__dba42994.pdf',
  cvFilename: 'Thubelihle-Cyprian-Mdluli-CV.pdf',
  email: 'thuberhmunturh03@gmail.com',
  githubUrl: 'https://github.com/thuberhmunturh03-hue/Thubelihle-Mdluli',
  linkedinUrl: 'https://www.linkedin.com/in/thubelihle-cyprian-mdluli-02a73b422',
};
