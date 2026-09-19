import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Retrieve Supabase credentials with fallback across browser and Node.js environments
const getSupabaseCredentials = () => {
  let supabaseUrl = '';
  let supabaseAnonKey = '';

  // 1. Check Vite client-side environment (import.meta.env)
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env) {
      supabaseUrl = 
        import.meta.env.VITE_SUPABASE_URL || 
        import.meta.env.SUPABASE_URL || 
        '';
      supabaseAnonKey = 
        import.meta.env.VITE_SUPABASE_ANON_KEY || 
        import.meta.env.SUPABASE_ANON_KEY || 
        '';
    }
  } catch {
    // In pure Node.js environments, import.meta might be evaluated differently
  }

  // 2. Check Node / Server-side process.env fallback
  if (!supabaseUrl && typeof process !== 'undefined' && process.env) {
    supabaseUrl = 
      process.env.VITE_SUPABASE_URL || 
      process.env.SUPABASE_URL || 
      '';
    supabaseAnonKey = 
      process.env.VITE_SUPABASE_ANON_KEY || 
      process.env.SUPABASE_ANON_KEY || 
      '';
  }

  return {
    url: supabaseUrl.trim(),
    anonKey: supabaseAnonKey.trim(),
  };
};

const credentials = getSupabaseCredentials();

// Fallback dummy credentials when environment variables are not yet configured
// This prevents application startup crashes during build time or initial deployment
const FALLBACK_URL = 'https://placeholder-project.supabase.co';
const FALLBACK_ANON_KEY = 'placeholder-anon-key';

export const isSupabaseConfigured = (): boolean => {
  const current = getSupabaseCredentials();
  return Boolean(
    current.url && 
    current.anonKey && 
    current.url !== FALLBACK_URL && 
    !current.url.includes('placeholder-project')
  );
};

let clientInstance: SupabaseClient | null = null;

/**
 * Returns the initialized Supabase client singleton, creating it if needed.
 */
export const getSupabaseClient = (): SupabaseClient => {
  if (clientInstance) {
    return clientInstance;
  }

  const { url, anonKey } = getSupabaseCredentials();
  const effectiveUrl = url || FALLBACK_URL;
  const effectiveKey = anonKey || FALLBACK_ANON_KEY;

  clientInstance = createClient(effectiveUrl, effectiveKey, {
    auth: {
      persistSession: typeof window !== 'undefined',
      autoRefreshToken: typeof window !== 'undefined',
      detectSessionInUrl: typeof window !== 'undefined',
    },
  });

  return clientInstance;
};

/**
 * Default initialized Supabase client export for direct imports:
 * `import { supabase } from '@/lib/supabase';` or `import { supabase } from '../lib/supabase';`
 */
export const supabase: SupabaseClient = getSupabaseClient();

export default supabase;
