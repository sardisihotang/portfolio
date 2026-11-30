import { test, assert } from 'vitest';
import {
  formatFriendlySupabaseError,
  formatRelativeTime,
  getInitials,
  sanitizeGuestbookText,
  validateCommentInput,
} from './guestbookLogic';
import { formatTabTitle, getAdjacentTab, isKnownTab, parseTabFromHash } from './tabRouting';

test('parseTabFromHash defaults to home and parses valid hashes', () => {
  assert.equal(parseTabFromHash(''), 'home');
  assert.equal(parseTabFromHash('#unknown'), 'home');
  assert.equal(parseTabFromHash('#projects'), 'projects');
  assert.equal(parseTabFromHash('#/Certificates'), 'certificates');
  assert.equal(isKnownTab(''), true);
  assert.equal(isKnownTab('#projects'), true);
  assert.equal(isKnownTab('#/skills'), true);
  assert.equal(isKnownTab('#nonexistent-route'), false);
});

test('getAdjacentTab wraps around tablist for keyboard arrow navigation', () => {
  assert.equal(getAdjacentTab('home', 'prev'), 'contact');
  assert.equal(getAdjacentTab('contact', 'next'), 'home');
  assert.equal(getAdjacentTab('about', 'next'), 'skills');
  assert.equal(getAdjacentTab('skills', 'last'), 'contact');
  assert.equal(formatTabTitle('projects', 'Sardianto Sihotang'), 'Projects — Sardianto Sihotang');
});

test('sanitizeGuestbookText strips control characters and collapses excess whitespace', () => {
  assert.equal(sanitizeGuestbookText('  Sardi\u0000   Sihotang\n\t '), 'Sardi Sihotang');
  assert.equal(sanitizeGuestbookText('Line 1\n\n\n\nLine 2   here', true), 'Line 1\n\nLine 2 here');
});

test('validateCommentInput enforces length limits and honeypot check', () => {
  const empty = validateCommentInput({ name: '   ', message: '' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.message);

  const bot = validateCommentInput({ name: 'Bot', message: 'Hello', honeypot: 'http://spam.test' });
  assert.equal(bot.valid, false);
  assert.equal(bot.isBotTrap, true);

  const tooLong = validateCommentInput({
    name: 'A'.repeat(41),
    message: 'B'.repeat(301),
  });
  assert.equal(tooLong.valid, false);
  assert.ok(tooLong.errors.name);
  assert.ok(tooLong.errors.message);

  const ok = validateCommentInput({ name: 'Dina', message: 'Great portfolio!' });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test('getInitials and formatRelativeTime produce clean labels', () => {
  assert.equal(getInitials('Sardianto Sihotang'), 'SS');
  assert.equal(getInitials('Raka'), 'RA');

  const base = Date.UTC(2026, 5, 1, 12, 0, 0);
  assert.equal(formatRelativeTime(new Date(base - 20_000).toISOString(), base), 'just now');
  assert.equal(formatRelativeTime(new Date(base - 2 * 3600_000).toISOString(), base), '2 hours ago');
  assert.equal(formatRelativeTime(new Date(base - 3 * 86400_000).toISOString(), base), '3 days ago');
});

test('formatFriendlySupabaseError maps rate-limit triggers cleanly', () => {
  assert.match(formatFriendlySupabaseError(new Error('RATE_LIMIT_COOLDOWN: wait')), /30 seconds/);
  assert.match(formatFriendlySupabaseError(new Error('RATE_LIMIT_DAILY: cap')), /Daily comment limit/);
  assert.match(formatFriendlySupabaseError(new Error('AUTH_REQUIRED: anon')), /session required/);
});
