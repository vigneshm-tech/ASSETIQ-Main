import { createClient } from '@supabase/supabase-js';

// NOTE: In a real environment, these are populated via .env
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_KEY;

// Create a safe client instance that doesn't crash if keys are missing.
// This allows the app to load so the "Demo Mode" logic in Login.tsx and App.tsx can run.
export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (() => {
      console.warn('Supabase URL or Key missing. App running in detached/demo mode.');
      // Return a mock object satisfying the methods used in the app to prevent runtime errors
      return {
        auth: {
          getSession: async () => ({ data: { session: null }, error: null }),
          getUser: async () => ({ data: { user: null }, error: null }),
          signInWithPassword: async () => ({ data: { user: null, session: null }, error: new Error('Supabase not configured') }),
          signOut: async () => ({ error: null }),
          onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
        },
        from: () => ({
          select: () => ({
            eq: () => ({
               order: async () => ({ data: [], error: null })
            })
          }),
          insert: async () => ({ error: null }),
          delete: () => ({ eq: async () => ({ error: null }) })
        })
      };
    })() as any;

export const checkSession = async () => {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  const { data: { session } } = await supabase.auth.getSession();
  return session;
};