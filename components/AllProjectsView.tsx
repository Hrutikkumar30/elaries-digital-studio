import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { supabaseService } from '../services/supabaseService';
import ElectricBorder from './ElectricBorder';

interface AllProjectsViewProps {
  onSelectProject: (p: Project) => void;
  onBack: () => void;
}

const AllProjectsView: React.FC<AllProjectsViewProps> = ({ onSelectProject, onBack }) => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    supabaseService.getProjects().then(setProjects);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-ocean-deep pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </button>

        <h1 className="text-6xl font-black mb-16 italic uppercase tracking-tighter">Complete <span className="text-accent-main">Portfolio</span></h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => onSelectProject(project)}
              className="cursor-pointer"
            >
              <ElectricBorder glowColor={i % 2 === 0 ? "var(--accent-alt)" : "var(--accent-main)"}>
                <div className="p-6">
                   <div className="aspect-video rounded-xl overflow-hidden mb-6">
                      <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
                   </div>
                   <h3 className="text-xl font-bold mb-2 uppercase tracking-tight">{project.title}</h3>
                   <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                </div>
              </ElectricBorder>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AllProjectsView;