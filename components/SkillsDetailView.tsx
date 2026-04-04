
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const SkillsDetailView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  useEffect(() => window.scrollTo(0, 0), []);

  const categories = {
    frontend: SKILLS.filter(s => s.category === 'frontend'),
    styling: SKILLS.filter(s => s.category === 'styling'),
    languages: SKILLS.filter(s => s.category === 'languages'),
    tools: SKILLS.filter(s => s.category === 'tools'),
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen pt-32 pb-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors group">
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Home
        </button>

        <h1 className="text-6xl font-black mb-16">Technical <span className="text-purple-500">Arsenal</span></h1>

        <div className="space-y-20">
          {Object.entries(categories).map(([cat, items]) => (
            <div key={cat}>
              <h2 className="text-2xl font-bold uppercase tracking-[0.3em] text-gray-500 mb-10 border-b border-white/5 pb-4">{cat}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {items.map(skill => (
                  <div key={skill.name} className="glass p-8 rounded-3xl flex flex-col items-center gap-4 hover:border-cyan-500/50 transition-colors group">
                    <img src={skill.icon} alt={skill.name} className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all" />
                    <span className="font-bold text-sm text-center">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SkillsDetailView;
