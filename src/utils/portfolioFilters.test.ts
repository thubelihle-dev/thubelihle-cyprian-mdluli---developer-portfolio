import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  filterProjects,
  filterSkills,
  parseAppRoute,
  validateContactForm,
} from './portfolioFilters';
import type { ProjectItem, SkillItem } from '../types/portfolio';

const sampleProjects: ProjectItem[] = [
  {
    id: '1',
    slug: 'ekhaya-student-village',
    title: 'eKhaya Student Village',
    tagline: 'Residence platform',
    status: 'In development',
    filterTags: ['In Development', 'Web & Android'],
    featured: true,
    year: '2026',
    role: 'Developer',
    overview: 'Overview',
    problemContext: 'Context',
    features: ['Feature 1'],
    technologies: ['Kotlin'],
    gallery: [],
  },
  {
    id: '2',
    slug: 'tourism-ace-it',
    title: 'Tourism Ace-It',
    tagline: 'EdTech concept',
    status: 'Developing / conceptual',
    filterTags: ['Concept', 'UI/UX Design'],
    featured: false,
    year: '2026',
    role: 'Designer',
    overview: 'Overview',
    problemContext: 'Context',
    features: ['Feature 1'],
    technologies: ['HTML'],
    gallery: [],
  },
];

const sampleSkills: SkillItem[] = [
  { id: 'react', name: 'React', category: 'Frontend', level: 'Practicing', summary: 'UI' },
  { id: 'kotlin', name: 'Kotlin', category: 'Backend', level: 'Practicing', summary: 'Android' },
  { id: 'git', name: 'Git', category: 'Tools', level: 'Practicing', summary: 'VCS' },
];

test('filterProjects returns all items for All and narrows by tag', () => {
  assert.equal(filterProjects(sampleProjects, 'All').length, 2);
  const inDev = filterProjects(sampleProjects, 'In Development');
  assert.equal(inDev.length, 1);
  assert.equal(inDev[0]?.slug, 'ekhaya-student-village');
  assert.equal(filterProjects(sampleProjects, 'Concept').length, 1);
});

test('filterSkills filters by category cleanly', () => {
  assert.equal(filterSkills(sampleSkills, 'All').length, 3);
  const frontend = filterSkills(sampleSkills, 'Frontend');
  assert.equal(frontend.length, 1);
  assert.equal(frontend[0]?.id, 'react');
});

test('validateContactForm rejects empty or invalid inputs and accepts valid data', () => {
  const invalid = validateContactForm({
    name: 'T',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Lerato Nkosi',
    email: 'lerato@example.com',
    subject: 'Junior Developer Opportunity',
    message: 'Hello Thubelihle, we reviewed your eKhaya showcase and would love to connect.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref encodes recipient, subject, and sender details', () => {
  const href = buildMailtoHref('hello@example.com', {
    name: 'Lerato',
    email: 'lerato@example.com',
    subject: 'Collaboration',
    message: 'Let us discuss an Android project.',
  });
  assert.ok(href.startsWith('mailto:hello@example.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Collaboration')));
  assert.ok(href.includes(encodeURIComponent('lerato@example.com')));
});

test('parseAppRoute handles home sections, valid project detail pages, and 404 routes', () => {
  const slugs = ['ekhaya-student-village', 'tourism-ace-it'];
  assert.deepEqual(parseAppRoute('', slugs), { view: 'home' });
  assert.deepEqual(parseAppRoute('#projects', slugs), { view: 'home', sectionId: 'projects' });
  assert.deepEqual(parseAppRoute('#/project/ekhaya-student-village', slugs), {
    view: 'project',
    slug: 'ekhaya-student-village',
  });
  assert.deepEqual(parseAppRoute('#/project/unknown', slugs), {
    view: 'not-found',
    requestedPath: '#/project/unknown',
  });
  assert.deepEqual(parseAppRoute('#/random-missing-page', slugs), {
    view: 'not-found',
    requestedPath: '#/random-missing-page',
  });
});
