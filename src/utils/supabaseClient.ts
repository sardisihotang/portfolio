import type { SupabaseClient } from '@supabase/supabase-js';

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  return Boolean(url && key && String(url).trim().length > 0 && String(key).trim().length > 0);
}

export function getTurnstileSiteKey(): string {
  return String(import.meta.env.VITE_TURNSTILE_SITE_KEY || '').trim();
}

/**
 * Dynamically imports @supabase/supabase-js only when needed (Contact tab or Admin modal),
 * keeping initial bundle size fast for Home/About/Skills/Projects/Certificates.
 */
export async function getSupabaseClient(): Promise<SupabaseClient | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (cachedClient) {
    return cachedClient;
  }

  const { createClient } = await import('@supabase/supabase-js');
  const url = String(import.meta.env.VITE_SUPABASE_URL).trim();
  const anonKey = String(import.meta.env.VITE_SUPABASE_ANON_KEY).trim();

  cachedClient = createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  });

  return cachedClient;
}
