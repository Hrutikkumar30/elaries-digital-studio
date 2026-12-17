'use client';

import { useQuery } from '@tanstack/react-query';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import type { Profile, SiteSettings } from '@/types/portfolio';

export function useProfile() {
  return useQuery<Profile | null>({
    queryKey: ['profile'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return null;
      const supabase = createClient();
      const { data, error } = await supabase.from('profiles').select('*').limit(1).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useSiteSettings() {
  return useQuery<SiteSettings | null>({
    queryKey: ['siteSettings'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return null;
      const supabase = createClient();
      const { data, error } = await supabase.from('site_settings').select('*').limit(1).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}
