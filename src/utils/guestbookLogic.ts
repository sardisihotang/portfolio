import type { GuestbookComment } from '../data/types';

export const COMMENT_MAX_NAME = 40;
export const COMMENT_MAX_MESSAGE = 300;
export const COMMENT_COOLDOWN_SECONDS = 30;
export const COMMENT_PAGE_SIZE = 10;

export interface CommentInput {
  name: string;
  message: string;
  honeypot?: string;
}

export interface CommentValidationResult {
  valid: boolean;
  sanitizedName: string;
  sanitizedMessage: string;
  isBotTrap: boolean;
  errors: {
    name?: string;
    message?: string;
  };
}

/**
 * Strips ASCII control characters (except standard newlines for message) and
 * collapses excessive whitespace/blank lines before storage or display.
 */
export function sanitizeGuestbookText(raw: string, allowNewlines = false): string {
  // Remove non-printable control characters (\x00-\x08, \x0B, \x0C, \x0E-\x1F, \x7F)
  let cleaned = raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');

  if (allowNewlines) {
    cleaned = cleaned
      .replace(/\r\n?/g, '\n')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  } else {
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
  }

  return cleaned;
}

export function validateCommentInput(input: CommentInput): CommentValidationResult {
  const isBotTrap = Boolean(input.honeypot && input.honeypot.trim().length > 0);
  const sanitizedName = sanitizeGuestbookText(input.name, false);
  const sanitizedMessage = sanitizeGuestbookText(input.message, true);
  const errors: CommentValidationResult['errors'] = {};

  if (sanitizedName.length < 1) {
    errors.name = 'Masukkan nama Anda (1–40 karakter).';
  } else if (sanitizedName.length > COMMENT_MAX_NAME) {
    errors.name = `Nama maksimal ${COMMENT_MAX_NAME} karakter.`;
  }

  if (sanitizedMessage.length < 1) {
    errors.message = 'Tulis komentar singkat (1–300 karakter).';
  } else if (sanitizedMessage.length > COMMENT_MAX_MESSAGE) {
    errors.message = `Komentar maksimal ${COMMENT_MAX_MESSAGE} karakter.`;
  }

  return {
    valid: !isBotTrap && Object.keys(errors).length === 0,
    sanitizedName,
    sanitizedMessage,
    isBotTrap,
    errors,
  };
}

export function getInitials(name: string): string {
  const parts = sanitizeGuestbookText(name, false).split(' ').filter(Boolean);
  if (parts.length === 0) return '??';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const AVATAR_TONES = [
  { bg: 'bg-[#4DA3FF]/15 dark:bg-[#4DA3FF]/20', text: 'text-[#1E54C7] dark:text-[#8CC8FF]', border: 'border-[#4DA3FF]/40' },
  { bg: 'bg-[#6C5CE7]/15 dark:bg-[#8B7CFF]/20', text: 'text-[#5544D6] dark:text-[#B8AEFF]', border: 'border-[#8B7CFF]/40' },
  { bg: 'bg-[#0F8A5F]/15 dark:bg-[#34D399]/18', text: 'text-[#0A6E4B] dark:text-[#6EE7B7]', border: 'border-[#34D399]/35' },
  { bg: 'bg-[#B4690E]/15 dark:bg-[#FFB454]/18', text: 'text-[#92540A] dark:text-[#FFD08A]', border: 'border-[#FFB454]/35' },
] as const;

export function getAvatarTone(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return AVATAR_TONES[hash % AVATAR_TONES.length];
}

export function formatRelativeTime(isoDate: string, nowMs = Date.now()): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return 'baru-baru ini';
  const diffSec = Math.max(0, Math.floor((nowMs - timestamp) / 1000));

  if (diffSec < 45) return 'baru saja';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit yang lalu`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} jam yang lalu`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay} hari yang lalu`;
  const diffMo = Math.floor(diffDay / 30);
  if (diffMo < 12) return `${diffMo} bulan yang lalu`;
  const diffYr = Math.floor(diffMo / 12);
  return `${diffYr} tahun yang lalu`;
}

export function formatFriendlySupabaseError(rawError: unknown): string {
  const msg = rawError instanceof Error ? rawError.message : String(rawError || '');
  if (msg.includes('RATE_LIMIT_COOLDOWN')) {
    return 'Tunggu 30 detik sebelum mengirim komentar lagi.';
  }
  if (msg.includes('RATE_LIMIT_DAILY')) {
    return 'Batas komentar harian (10) dari browser ini sudah tercapai.';
  }
  if (msg.includes('AUTH_REQUIRED')) {
    return 'Diperlukan sesi anonim atau login untuk mengirim komentar.';
  }
  if (msg.includes('Invalid login credentials')) {
    return 'Email atau kata sandi admin salah.';
  }
  if (msg.includes('Failed to fetch') || msg.includes('NetworkError') || msg.includes('503')) {
    return 'Database tidak bisa dihubungi (masalah jaringan atau proyek Supabase sedang dijeda).';
  }
  return msg || 'Terjadi kesalahan pada database.';
}

// Local Demo Mode Storage (used when VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are missing)
const DEMO_COMMENTS_KEY = 'portfolio_demo_guestbook_comments_v2';
const DEMO_UID_KEY = 'portfolio_demo_guestbook_uid_v1';
const DEMO_ADMIN_KEY = 'portfolio_demo_guestbook_admin_v1';

// Tanpa komentar contoh, agar buku tamu hanya berisi komentar asli
const SEED_DEMO_COMMENTS: GuestbookComment[] = [];

export function getOrCreateDemoUserId(): string {
  try {
    const existing = localStorage.getItem(DEMO_UID_KEY);
    if (existing) return existing;
    const generated = `demo-user-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(DEMO_UID_KEY, generated);
    return generated;
  } catch {
    return 'demo-user-local';
  }
}

export function loadDemoComments(): GuestbookComment[] {
  try {
    const raw = localStorage.getItem(DEMO_COMMENTS_KEY);
    if (!raw) {
      localStorage.setItem(DEMO_COMMENTS_KEY, JSON.stringify(SEED_DEMO_COMMENTS));
      return SEED_DEMO_COMMENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_DEMO_COMMENTS;
  } catch {
    return SEED_DEMO_COMMENTS;
  }
}

export function saveDemoComments(comments: GuestbookComment[]): void {
  try {
    localStorage.setItem(DEMO_COMMENTS_KEY, JSON.stringify(comments));
  } catch {
    // Ignore storage quota issues in restricted environments
  }
}

export function loadDemoAdminFlag(): boolean {
  try {
    return localStorage.getItem(DEMO_ADMIN_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveDemoAdminFlag(enabled: boolean): void {
  try {
    if (enabled) {
      localStorage.setItem(DEMO_ADMIN_KEY, '1');
    } else {
      localStorage.removeItem(DEMO_ADMIN_KEY);
    }
  } catch {
    // Ignore
  }
}