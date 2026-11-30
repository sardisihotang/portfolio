import { ReactNode } from "react";

export type TabId = 'home' | 'about' | 'skills' | 'projects' | 'certificates' | 'contact';

export interface SocialItem {
  id: 'github' | 'linkedin' | 'email' | 'location';
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface ProfileFact {
  label: string;
  value: string;
  href?: string;
}

export interface ProfileData {
  monogram: string;
  name: string;
  role: string;
  tagline: string;
  typingPhrases: string[];
  locationLabel: string;
  locationMapUrl: string;
  coordinates: string;
  email: string;
  cvUrl: string;
  portraitImage: string;
  portraitAlt: string;
  bio: string;
  idCard: {
    indicatorLabel: ReactNode;
    idNumber: string;
    statusText: string;
    department: string;
  };
  formspreeEndpoint: string;
  facts: ProfileFact[];
}

export type SkillIconKey =
  | 'powerbi'
  | 'lookerstudio'
  | 'excel'
  | 'sql'
  | 'mysql'
  | 'laravel'
  | 'php'
  | 'javascript'
  | 'htmlcss'
  | 'python'
  | 'tailwindcss'
  | 'git'
  | 'vscode'
  | 'figma'
  | 'antigravity';

export interface SkillEntry {
  name: string;
  detail: string;
  tooltip: string;
  iconKey: SkillIconKey;
  tier?: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  summary: string;
  items: SkillEntry[];
}

export interface ProjectLinks {
  repo?: string;
  live?: string;
  other?: string;
  otherLabel?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  year: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  isPlaceholder?: boolean;
  links: ProjectLinks;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  isPlaceholder?: boolean;
}

export interface TimelineEntry {
  id: string;
  period: string;
  type: 'WORK' | 'EDUCATION';
  title: string;
  organization: string;
  location: string;
  summary: string;
  stack: string[];
}

export interface ExperienceConfig {
  enabled: boolean;
  entries: TimelineEntry[];
}

export interface GuestbookComment {
  id: string;
  user_id: string;
  name: string;
  message: string;
  approved: boolean;
  created_at: string;
}
