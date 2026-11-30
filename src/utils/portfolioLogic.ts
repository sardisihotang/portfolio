import type { ProjectItem } from '../data/types';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
] as const;

export function extractUniqueProjectTags(items: ProjectItem[]): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const item of items) {
    for (const tag of item.tags) {
      if (!seen.has(tag)) {
        seen.add(tag);
        ordered.push(tag);
      }
    }
  }
  return ordered;
}

export function filterProjectsByTag(items: ProjectItem[], activeTag: string): ProjectItem[] {
  if (!activeTag || activeTag === 'All') {
    return items;
  }
  return items.filter((item) => item.tags.includes(activeTag));
}

export function partitionFeaturedProjects(items: ProjectItem[]): {
  featured: ProjectItem | null;
  grid: ProjectItem[];
} {
  const featuredIndex = items.findIndex((item) => item.featured);
  if (featuredIndex === -1) {
    return { featured: null, grid: items };
  }
  const featured = items[featuredIndex];
  const grid = items.filter((_, idx) => idx !== featuredIndex);
  return { featured, grid };
}

export function getPrimaryProjectUrl(project: ProjectItem): string | undefined {
  return project.links.live || project.links.repo || project.links.other;
}

export function hasLongerDescription(shortDesc: string, fullDesc: string): boolean {
  const cleanShort = shortDesc.trim();
  const cleanFull = fullDesc.trim();
  return cleanFull.length > cleanShort.length || cleanShort.length > 120;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Provide a short subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export function buildMailtoHref(recipient: string, values: ContactFormValues): string {
  const subject = encodeURIComponent(`[Portfolio] ${values.subject.trim()}`);
  const body = encodeURIComponent(
    `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export function advanceKonamiBuffer(buffer: string[], key: string): {
  nextBuffer: string[];
  matched: boolean;
} {
  const normalized = key.length === 1 ? key.toLowerCase() : key;
  const nextBuffer = [...buffer, normalized].slice(-KONAMI_SEQUENCE.length);
  const matched =
    nextBuffer.length === KONAMI_SEQUENCE.length &&
    KONAMI_SEQUENCE.every((expected, idx) => nextBuffer[idx] === expected);
  return { nextBuffer: matched ? [] : nextBuffer, matched };
}
