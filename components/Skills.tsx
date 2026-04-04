import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants.tsx';

const Skills: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-bold mb-3 uppercase tracking-tight">Tech Stack</h2>
            <p className="text-gray-400 max-w-xl text-sm md:text-base">
              Equipped with a modern toolset for engineering scalable, accessible, and performant web solutions.
            </p>
          </div>
          <div className="flex gap-3 justify-center md:justify-end">
            <div className="h-1 w-16 md:w-24 bg-accent-main rounded-full" />
            <div className="h-1 w-8 md:w-12 bg-accent-glow rounded-full" />
          </div>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 mb-10 md:mb-12"
        >
          {SKILLS.slice(0, 10).map((skill) => (
            <motion.div
              key={skill.name}
              variants={item}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-5 md:p-6 rounded-2xl flex flex-col items-center gap-3 md:gap-4 group cursor-default"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center p-2.5 md:p-3 rounded-xl bg-white/5 group-hover:bg-accent-main/10 transition-colors">
                <img 
                  src={skill.icon} 
                  alt={skill.name} 
                  className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300" 
                />
              </div>
              <span className="font-semibold text-xs md:text-sm text-gray-300 group-hover:text-white transition-colors uppercase tracking-widest">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center">
           <button 
             onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('navigate', { detail: 'skills-detail' })); }}
             className="text-gray-500 hover:text-white transition-colors text-[10px] md:text-xs font-bold uppercase tracking-widest border-b border-transparent hover:border-white/20 pb-1"
           >
             View Technical Roadmap &rarr;
           </button>
        </div>
      </div>
    </section>
  );
};

export default Skills;