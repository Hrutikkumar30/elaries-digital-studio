import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';

interface ProjectDetailViewProps {
  project: Project;
  onBack: () => void;
}

const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({ project, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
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
          className="flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors group text-xs font-bold uppercase tracking-widest"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </button>

        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-[4/3] rounded-[40px] overflow-hidden border border-white/10 shadow-2xl relative group"
            >
              <img src={project.image_url} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </motion.div>
            
            {project.live_url !== "#" && (
               <div className="mt-8 grid grid-cols-2 gap-4">
                  <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 py-4 bg-white text-black font-black uppercase tracking-widest rounded-2xl hover:bg-accent-main transition-all text-[10px] md:text-xs">
                    Live Launch Site
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </a>
                  <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 py-4 glass border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/5 transition-all text-[10px] md:text-xs">
                    Documentation
                  </a>
               </div>
            )}
          </div>

          <div className="space-y-12">
            <div>
              {project.client && (
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent-main/10 text-accent-main font-black text-[10px] uppercase tracking-[0.2em] mb-6 border border-accent-main/20">
                  Case Study • {project.client}
                </span>
              )}
              <h1 className="text-5xl md:text-8xl font-black mb-8 uppercase tracking-tighter italic leading-[0.9]">{project.title}</h1>
              
              {project.impact && (
                <div className="mb-10 p-8 glass rounded-[32px] border border-accent-main/20 bg-accent-main/[0.02]">
                  <div className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-2">Quantifiable Result</div>
                  <div className="text-3xl md:text-4xl font-black text-white">{project.impact}</div>
                </div>
              )}

              <div className="flex flex-wrap gap-2 md:gap-3 mb-12">
                {project.tech_stack.map(tech => (
                  <span key={tech} className="px-5 py-2 rounded-xl bg-white/5 text-gray-400 border border-white/5 font-bold text-[10px] md:text-xs uppercase tracking-widest">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-12 text-gray-400">
              <div className="space-y-4">
                <h3 className="text-white font-black text-xl uppercase tracking-widest italic">Overview</h3>
                <p className="text-lg md:text-xl leading-relaxed text-gray-300 font-light">
                  {project.long_description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                <div className="space-y-4">
                  <h3 className="text-accent-alt font-black text-sm uppercase tracking-[0.3em]">The Challenge</h3>
                  <p className="leading-relaxed text-sm md:text-base border-l-2 border-accent-alt/20 pl-6 italic">
                    {project.challenges}
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-accent-main font-black text-sm uppercase tracking-[0.3em]">The Solution</h3>
                  <p className="leading-relaxed text-sm md:text-base border-l-2 border-accent-main/20 pl-6 italic">
                    {project.solution}
                  </p>
                </div>
              </div>

              {project.features && (
                <div className="space-y-8">
                  <h3 className="text-white font-black text-xl uppercase tracking-widest italic">Engineered Features</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.features.map(f => (
                      <div key={f} className="flex items-center gap-4 p-5 bg-white/[0.02] rounded-[24px] border border-white/5 group hover:border-accent-main/30 transition-all">
                        <div className="w-2 h-2 rounded-full bg-accent-main group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(45,212,191,0.5)]" />
                        <span className="text-xs md:text-sm font-bold text-gray-300 uppercase tracking-tight">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetailView;