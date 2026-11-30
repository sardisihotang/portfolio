import type { TabId } from '../data/types';

export interface TabDefinition {
  id: TabId;
  label: string;
  titlePrefix: string;
  index: string;
}

export const TABS: TabDefinition[] = [
  { id: 'home', label: 'Home', titlePrefix: 'Home', index: '00' },
  { id: 'about', label: 'About', titlePrefix: 'About', index: '01' },
  { id: 'skills', label: 'Skills', titlePrefix: 'Toolkit & Skills', index: '02' },
  { id: 'projects', label: 'Projects', titlePrefix: 'Projects', index: '03' },
  { id: 'certificates', label: 'Certificates', titlePrefix: 'Certificates', index: '04' },
  { id: 'contact', label: 'Contact & Comments', titlePrefix: 'Contact & Guestbook', index: '05' },
];

const VALID_TAB_IDS = new Set<string>(TABS.map((t) => t.id));

export function isKnownTab(hash: string): boolean {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  return clean === '' || VALID_TAB_IDS.has(clean);
}

export function parseTabFromHash(hash: string): TabId {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_TAB_IDS.has(clean)) {
    return clean as TabId;
  }
  return 'home';
}

export function formatTabTitle(tab: TabId, ownerName: string): string {
  const def = TABS.find((t) => t.id === tab) || TABS[0];
  return `${def.titlePrefix} — ${ownerName}`;
}

export function getAdjacentTab(current: TabId, direction: 'prev' | 'next' | 'first' | 'last'): TabId {
  if (direction === 'first') return TABS[0].id;
  if (direction === 'last') return TABS[TABS.length - 1].id;
  const idx = TABS.findIndex((t) => t.id === current);
  if (idx === -1) return 'home';
  const offset = direction === 'next' ? 1 : -1;
  const nextIdx = (idx + offset + TABS.length) % TABS.length;
  return TABS[nextIdx].id;
}
