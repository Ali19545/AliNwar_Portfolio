import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null | undefined;

export function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient !== undefined) return cachedClient;

  const env = import.meta.env as Record<string, string | undefined>;
  const url = env["VITE_SUPABASE_URL"]?.trim();
  const anonKey = env["VITE_SUPABASE_ANON_KEY"]?.trim();

  if (!url || !anonKey) {
    cachedClient = null;
    return null;
  }

  cachedClient = createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  });

  return cachedClient;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseClient());
}
