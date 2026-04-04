import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { supabaseService } from '../services/supabaseService';
import ElectricBorder from './ElectricBorder';

interface ProjectsProps {
  onSelectProject: (p: Project) => void;
  onViewAll: () => void;
  limit?: number;
}

const Projects: React.FC<ProjectsProps> = ({ onSelectProject, onViewAll, limit = 3 }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabaseService.getProjects().then(data => {
      setProjects(data.slice(0, limit));
      setLoading(false);
    });
  }, [limit]);

  return (
    <section id="projects" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 md:mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-4 md:mb-6 uppercase tracking-tight italic"
          >
            FEATURED <span className="text-accent-main">PROJECTS</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto px-4"
          >
            A curated selection of high-end interfaces and complex web applications.
          </motion.p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-[350px] md:h-[450px] bg-white/5 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                onClick={() => onSelectProject(project)}
                className="cursor-pointer"
              >
                <ElectricBorder glowColor={i % 2 === 0 ? "var(--accent-alt)" : "var(--accent-glow)"}>
                  <div className="relative group">
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={project.image_url} 
                        alt={project.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/40 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <span className="px-5 py-2 bg-white text-black text-[10px] md:text-xs font-black uppercase tracking-widest rounded-full">View Details</span>
                      </div>
                    </div>
                    <div className="p-5 md:p-6 bg-ocean-deep">
                      <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-accent-main transition-colors uppercase tracking-tight">{project.title}</h3>
                      <p className="text-gray-400 text-xs md:text-sm mb-4 line-clamp-2">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech_stack.map(tag => (
                          <span key={tag} className="text-[9px] md:text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-white/5 text-gray-500">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ElectricBorder>
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-12 md:mt-20 text-center">
          <button 
            onClick={onViewAll}
            className="px-10 py-3 md:px-12 md:py-4 glass border border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-all text-sm uppercase tracking-widest"
          >
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;