import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Experience as ExperienceType } from '../types';
import { supabaseService } from '../services/supabaseService';

const Experience: React.FC = () => {
  const [experience, setExperience] = useState<ExperienceType[]>([]);

  useEffect(() => {
    supabaseService.getExperience().then(setExperience);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12 md:mb-20 px-4">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black mb-4 md:mb-6 tracking-tighter uppercase italic"
        >
          Career <span className="text-accent-main">Roadmap</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto"
        >
          A timeline of my professional growth and technical evolution.
        </motion.p>
      </div>
      
      <div className="relative">
        {/* Vertical Center Line */}
        <div className="absolute left-6 md:left-1/2 -translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-gray-800 to-transparent" />
        
        <div className="space-y-12 md:space-y-24">
          {experience.map((exp, i) => {
            const isEven = i % 2 === 0;
            return (
              <div key={exp.id} className="relative flex items-center md:justify-center">
                
                {/* Timeline Node (Icon) */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl glass border border-white/10 flex items-center justify-center p-2 md:p-3 shadow-lg overflow-hidden"
                  >
                    <div className="absolute inset-0 opacity-[0.05] animate-pulse" style={{ backgroundColor: 'var(--accent-main)' }} />
                    {exp.icon_url ? (
                      <img src={exp.icon_url} alt={exp.category} className="w-full h-full object-contain relative z-10" />
                    ) : (
                      <div className="w-full h-full bg-accent-main rounded-full relative z-10" />
                    )}
                  </motion.div>
                </div>

                {/* Layout Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-8 md:gap-32 pl-16 md:pl-0">
                  
                  {/* Left Side */}
                  <div className={`flex items-center ${isEven ? 'md:justify-end' : 'md:justify-start order-2 md:order-1'}`}>
                    {isEven ? (
                      <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="text-right hidden md:block"
                      >
                        <span className="text-xl font-black text-gray-700 italic tracking-widest">{exp.period}</span>
                      </motion.div>
                    ) : (
                      <div className="w-full">
                        <motion.div 
                          initial={{ opacity: 0, x: -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          className="glass p-6 md:p-8 rounded-[32px] md:rounded-[40px] border border-white/5 relative shadow-xl hover:border-accent-main/20 transition-all"
                        >
                          <div className="inline-block px-3 py-1 rounded-full bg-white/5 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-accent-main mb-4 md:mb-6">
                            {exp.category}
                          </div>
                          <h3 className="text-xl md:text-2xl font-black text-white mb-1 uppercase tracking-tight">{exp.role}</h3>
                          <p className="text-gray-400 font-bold mb-6 text-sm md:text-base">{exp.company}</p>
                          
                          <div className="flex flex-wrap gap-2">
                            {exp.tech_stack?.map(tech => (
                              <span key={tech} className="px-2.5 py-1 bg-black/40 text-gray-500 text-[9px] md:text-[10px] font-black uppercase tracking-wider rounded-lg border border-white/5">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                        <div className="md:hidden mt-4 text-gray-600 font-black italic uppercase text-xs tracking-widest">
                          {exp.period}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Side */}
                  <div className={`flex items-center ${isEven ? 'md:justify-start order-2 md:order-2' : 'md:justify-start order-1 md:order-2'}`}>
                    {isEven ? (
                      <div className="w-full">
                        <motion.div 
                          initial={{ opacity: 0, x: 30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          className="glass p-6 md:p-8 rounded-[32px] md:rounded-[40px] border border-white/5 relative shadow-xl hover:border-accent-glow/20 transition-all"
                        >
                          <div className="inline-block px-3 py-1 rounded-full bg-white/5 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-accent-glow mb-4 md:mb-6">
                            {exp.category}
                          </div>
                          <h3 className="text-xl md:text-2xl font-black text-white mb-1 uppercase tracking-tight">{exp.role}</h3>
                          <p className="text-gray-400 font-bold mb-6 text-sm md:text-base">{exp.company}</p>
                          
                          <div className="flex flex-wrap gap-2">
                            {exp.tech_stack?.map(tech => (
                              <span key={tech} className="px-2.5 py-1 bg-black/40 text-gray-500 text-[9px] md:text-[10px] font-black uppercase tracking-wider rounded-lg border border-white/5">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                        <div className="md:hidden mt-4 text-gray-600 font-black italic uppercase text-xs tracking-widest">
                          {exp.period}
                        </div>
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="text-left hidden md:block"
                      >
                        <span className="text-xl font-black text-gray-700 italic tracking-widest">{exp.period}</span>
                      </motion.div>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Experience;