import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { requireSupabase, supabase } from '../lib/supabase';

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) {
        setSession(data.session);
        setLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (active) setSession(nextSession);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function signIn(email: string, password: string): Promise<string | null> {
    try {
      const { error } = await requireSupabase().auth.signInWithPassword({ email, password });
      return error?.message ?? null;
    } catch (error) {
      return error instanceof Error ? error.message : 'Connexion impossible.';
    }
  }

  async function signOut(): Promise<void> {
    await requireSupabase().auth.signOut();
  }

  return { session, loading, signIn, signOut };
}
