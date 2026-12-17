import { createClient, isSupabaseConfigured } from '../lib/supabase/client';

export { isSupabaseConfigured };
export const supabase = createClient();
