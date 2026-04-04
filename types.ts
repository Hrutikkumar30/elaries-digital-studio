
export interface Project {
  id: string;
  title: string;
  description: string;
  long_description?: string;
  challenges?: string;
  solution?: string;
  image_url: string;
  tech_stack: string[];
  live_url: string;
  github_url: string;
  features?: string[];
  client?: string; // Optional field for freelance projects
  impact?: string; // Optional field for freelance projects
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verify_url: string;
  icon_url: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tech_stack?: string[];
  category?: string;
  icon_url?: string;
  achievements?: string[];
  learnings?: string[];
  projects_worked?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar_url: string;
}

export interface Skill {
  name: string;
  icon: string;
  category: 'frontend' | 'styling' | 'tools' | 'languages';
}
