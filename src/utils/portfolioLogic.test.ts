import { test, assert } from 'vitest';
import {
  advanceKonamiBuffer,
  buildMailtoHref,
  extractUniqueProjectTags,
  filterProjectsByTag,
  getPrimaryProjectUrl,
  KONAMI_SEQUENCE,
  partitionFeaturedProjects,
  validateContactForm,
} from './portfolioLogic';
import { projects } from '../data/projects';

test('extractUniqueProjectTags preserves unique tag order', () => {
  const tags = extractUniqueProjectTags(projects);
  assert.ok(tags.includes('Power BI'));
  assert.ok(tags.includes('MySQL'));
  assert.ok(tags.includes('Laravel'));
  assert.equal(new Set(tags).size, tags.length);
});

test('filterProjectsByTag returns all or matching subset', () => {
  assert.equal(filterProjectsByTag(projects, 'All').length, projects.length);
  const laravelProjects = filterProjectsByTag(projects, 'Laravel');
  assert.ok(laravelProjects.length >= 2);
  assert.ok(laravelProjects.every((p) => p.tags.includes('Laravel')));
  assert.equal(filterProjectsByTag(projects, 'NonExistentTag').length, 0);
});

test('partitionFeaturedProjects separates featured spotlight from grid', () => {
  const { featured, grid } = partitionFeaturedProjects(projects);
  assert.ok(featured);
  assert.equal(featured?.featured, true);
  assert.equal(grid.length, projects.length - 1);
  assert.ok(grid.every((p) => p.id !== featured?.id));
});

test('getPrimaryProjectUrl prefers live link, falls back to repo', () => {
  const withLive = projects.find((p) => p.links.live);
  assert.ok(withLive);
  assert.equal(getPrimaryProjectUrl(withLive!), withLive!.links.live);

  const repoOnly = projects.find((p) => !p.links.live && p.links.repo);
  assert.ok(repoOnly);
  assert.equal(getPrimaryProjectUrl(repoOnly!), repoOnly!.links.repo);
});

test('validateContactForm rejects invalid inputs and accepts valid payload', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'bad-email',
    subject: 'Hi',
    message: 'short',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.subject);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Sardianto',
    email: 'client@example.com',
    subject: 'Power BI Dashboard Scope',
    message: 'Looking to automate our weekly MySQL to Power BI reporting pipeline.',
  });
  assert.deepEqual(valid, {});
});

test('buildMailtoHref encodes recipient, subject, and body', () => {
  const href = buildMailtoHref('sardiantosihotang2@gmail.com', {
    name: 'Alex',
    email: 'alex@corp.id',
    subject: 'BI Inquiry',
    message: 'Need a dashboard audit.',
  });
  assert.ok(href.startsWith('mailto:sardiantosihotang2@gmail.com?subject='));
  assert.ok(href.includes('BI%20Inquiry'));
  assert.ok(href.includes('alex%40corp.id'));
});

test('advanceKonamiBuffer detects full Konami sequence case-insensitively', () => {
  let buf: string[] = [];
  for (let i = 0; i < KONAMI_SEQUENCE.length - 1; i++) {
    const key = KONAMI_SEQUENCE[i] === 'b' ? 'B' : KONAMI_SEQUENCE[i];
    const step = advanceKonamiBuffer(buf, key);
    assert.equal(step.matched, false);
    buf = step.nextBuffer;
  }
  const finalStep = advanceKonamiBuffer(buf, 'A');
  assert.equal(finalStep.matched, true);
  assert.deepEqual(finalStep.nextBuffer, []);
});
