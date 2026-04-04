
import { Project, Experience, Testimonial, Certification } from '../types';
import { MOCK_PROJECTS, MOCK_EXPERIENCE, MOCK_TESTIMONIALS, MOCK_CERTIFICATIONS } from '../constants';

export const supabaseService = {
  getProjects: async (): Promise<Project[]> => {
    await new Promise(r => setTimeout(r, 800));
    return MOCK_PROJECTS;
  },
  
  getExperience: async (): Promise<Experience[]> => {
    await new Promise(r => setTimeout(r, 500));
    return MOCK_EXPERIENCE;
  },
  
  getTestimonials: async (): Promise<Testimonial[]> => {
    await new Promise(r => setTimeout(r, 600));
    return MOCK_TESTIMONIALS;
  },

  getCertifications: async (): Promise<Certification[]> => {
    await new Promise(r => setTimeout(r, 400));
    return MOCK_CERTIFICATIONS;
  },
  
  submitContact: async (data: { name: string; email: string; message: string }): Promise<boolean> => {
    console.log('Contact form submission:', data);
    await new Promise(r => setTimeout(r, 1200));
    return true;
  }
};
