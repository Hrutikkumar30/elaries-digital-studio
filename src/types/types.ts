// SITE SECTION
export interface SiteSection {
  $id: string;
  key: string;
  title?: string;
  subtitle?: string;
  description?: string;
  image_url?: string;
  badge_text?: string;
  primary_cta_label?: string;
  primary_cta_action?: string;
  secondary_cta_label?: string;
  secondary_cta_action?: string;
  metadata?: string;
}

// SKILLS
export interface Skill {
  $id: string;
  name: string;
  category: string;
  icon_url?: string;
  sort_order?: number;
  is_featured?: boolean;
}

// PROJECTS
export interface Project {
  $id: string;
  title: string;
  description?: string;
  long_description?: string;
  image_url?: string;
  tech_stack?: string[];
  features?: string[];
  live_url?: string;
  github_url?: string;
  is_featured?: boolean;
  sort_order?: number;
}

// TESTIMONIALS
export interface Testimonial {
  $id: string;
  name: string;
  role?: string;
  content?: string;
  avatar_url?: string;
  sort_order?: number;
  is_active?: boolean;
}
