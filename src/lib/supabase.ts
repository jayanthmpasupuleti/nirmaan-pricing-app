// ============================================================
// Nexo Pricing Engine — Supabase Client (Optional)
// ============================================================

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { SavedQuote } from './types';

let supabase: SupabaseClient | null = null;

function getClient(): SupabaseClient | null {
  if (supabase) return supabase;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  supabase = createClient(url, key);
  return supabase;
}

export function isSupabaseConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function saveQuote(quote: Omit<SavedQuote, 'id' | 'created_at'>) {
  const client = getClient();
  if (!client) throw new Error('Supabase not configured');
  const { data, error } = await client.from('quotes').insert(quote).select().single();
  if (error) throw error;
  return data;
}

export async function listQuotes(): Promise<SavedQuote[]> {
  const client = getClient();
  if (!client) return [];
  const { data, error } = await client
    .from('quotes')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}
