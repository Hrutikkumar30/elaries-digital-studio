export interface Profile {
  id: string;
  full_name: string;
  professional_title: string;
  tagline?: string | null;
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  profile_image?: string | null;
  resume_url?: string | null;
  short_bio?: string | null;
  detailed_bio?: string | null;
  years_of_experience?: number | null;
  availability_status: 'available' | 'limited' | 'unavailable' | string;
  created_at?: string;
  updated_at?: string;
}

export interface AboutSection {
  id: string;
  heading: string;
  introduction?: string | null;
  story?: string | null;
  professional_journey?: string | null;
  development_philosophy?: string | null;
  career_goals?: string | null;
  personal_interests: string[];
  highlights: string[];
  sort_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description?: string | null;
  problem_statement?: string | null;
  solution?: string | null;
  challenges?: string | null;
  results?: string | null;
  category: string;
  project_type: string;
  technologies: string[];
  thumbnail?: string | null;
  gallery: string[];
  live_url?: string | null;
  github_url?: string | null;
  client_name?: string | null;
  completion_date?: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  employment_type: string;
  location?: string | null;
  start_date: string;
  end_date?: string | null;
  is_current: boolean;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  experience_category: string;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface FreelanceService {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  detailed_description?: string | null;
  icon?: string | null;
  features: string[];
  deliverables: string[];
  starting_price?: string | null;
  pricing_type?: string | null;
  estimated_duration?: string | null;
  featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency_label?: string | null;
  icon?: string | null;
  years_used?: number | null;
  description?: string | null;
  sort_order: number;
  is_visible: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issue_date?: string | null;
  credential_id?: string | null;
  credential_url?: string | null;
  certificate_image?: string | null;
  description?: string | null;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_role?: string | null;
  company?: string | null;
  testimonial: string;
  avatar?: string | null;
  project_id?: string | null;
  is_verified: boolean;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field_of_study?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  description?: string | null;
  achievements: string[];
  sort_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface SiteSettings {
  id: string;
  site_title: string;
  site_description?: string | null;
  logo?: string | null;
  favicon?: string | null;
  social_links: Record<string, string>;
  contact_email?: string | null;
  availability_status: string;
  hero_settings: Record<string, unknown>;
  seo_settings: Record<string, unknown>;
  analytics_settings: Record<string, unknown>;
  updated_at?: string;
}

export type InquiryStatus = 'new' | 'contacted' | 'completed' | 'archived';

export interface Inquiry {
  id: string;
  full_name: string;
  email: string;
  company?: string | null;
  project_type: string;
  budget_range?: string | null;
  project_timeline?: string | null;
  message: string;
  status: InquiryStatus;
  created_at: string;
}

export type InquiryInput = Omit<Inquiry, 'id' | 'status' | 'created_at'>;

