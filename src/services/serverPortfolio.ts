import { createServerSupabase, isSupabaseConfigured } from '@/lib/supabase/server';
import type {
  Profile,
  AboutSection,
  Project,
  Experience,
  FreelanceService,
  Skill,
  Certification,
  Testimonial,
  Education,
  SiteSettings,
} from '@/types/portfolio';

export const serverPortfolio = {
  async getProfile(): Promise<Profile | null> {
    if (!isSupabaseConfigured) return null;
    const supabase = await createServerSupabase();
    const { data } = await supabase.from('profiles').select('*').limit(1).maybeSingle();
    return data ?? null;
  },

  async getAbout(): Promise<AboutSection[]> {
    if (!isSupabaseConfigured) return [];
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('about')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });
    return data ?? [];
  },

  async getProjects(): Promise<Project[]> {
    if (!isSupabaseConfigured) return [];
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('sort_order', { ascending: true });
    return data ?? [];
  },

  async getProjectBySlug(slug: string): Promise<Project | null> {
    if (!isSupabaseConfigured) return null;
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();
    return data ?? null;
  },

  async getExperience(): Promise<Experience[]> {
    if (!isSupabaseConfigured) return [];
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('experience')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });
    return data ?? [];
  },

  async getFreelanceServices(): Promise<FreelanceService[]> {
    if (!isSupabaseConfigured) return [];
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('freelance_services')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    return data ?? [];
  },

  async getSkills(): Promise<Skill[]> {
    if (!isSupabaseConfigured) return [];
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('skills')
      .select('*')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true });
    return data ?? [];
  },

  async getCertifications(): Promise<Certification[]> {
    if (!isSupabaseConfigured) return [];
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('certifications')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });
    return data ?? [];
  },

  async getTestimonials(): Promise<Testimonial[]> {
    if (!isSupabaseConfigured) return [];
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    return data ?? [];
  },

  async getEducation(): Promise<Education[]> {
    if (!isSupabaseConfigured) return [];
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('education')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });
    return data ?? [];
  },

  async getSiteSettings(): Promise<SiteSettings | null> {
    if (!isSupabaseConfigured) return null;
    const supabase = await createServerSupabase();
    const { data } = await supabase.from('site_settings').select('*').limit(1).maybeSingle();
    return data ?? null;
  },
};

