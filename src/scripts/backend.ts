/**
 * One place for saving bookings, event sign-ups and questions.
 *
 * - If Supabase is set up (site.ts > supabase), records are saved to the
 *   database and appear in the visitor's account and the Supabase dashboard.
 * - If a Web3Forms key is set, the clinic also gets an email.
 * - If neither is set, callers fall back to WhatsApp.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { site } from '../data/site';

let client: SupabaseClient | null = null;

export const hasAccounts = () => Boolean(site.supabase.url && site.supabase.anonKey);
export const hasEmail = () => Boolean(site.web3formsKey);

export function db(): SupabaseClient | null {
  if (!hasAccounts()) return null;
  if (!client) client = createClient(site.supabase.url, site.supabase.anonKey, { auth: { persistSession: true, detectSessionInUrl: true } });
  return client;
}

export async function currentUser() {
  const c = db();
  if (!c) return null;
  const { data } = await c.auth.getSession();
  return data.session?.user ?? null;
}

/** Save a record and/or email it. Returns true if at least one channel worked. */
export async function save(table: 'bookings' | 'event_registrations' | 'questions' | 'enquiries', record: Record<string, unknown>, subject: string): Promise<boolean> {
  let ok = false;
  const c = db();
  if (c) {
    const user = await currentUser();
    const { error } = await c.from(table).insert({ ...record, user_id: user?.id ?? null });
    if (!error) ok = true; else console.warn('Save failed', error.message);
  }
  if (hasEmail()) {
    try {
      const body = new FormData();
      body.append('access_key', site.web3formsKey);
      body.append('subject', subject);
      Object.entries(record).forEach(([k, v]) => body.append(k, Array.isArray(v) ? v.join(', ') : String(v ?? '')));
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body, headers: { Accept: 'application/json' } });
      const j = await r.json();
      if (j.success) ok = true;
    } catch { /* email optional */ }
  }
  return ok;
}

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
