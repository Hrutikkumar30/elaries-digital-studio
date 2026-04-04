
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Experience } from '../types';
import { MOCK_EXPERIENCE } from '../constants';

const ExperienceDetailView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen pt-32 pb-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors group">
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Home
        </button>

        <h1 className="text-6xl font-black mb-16">Career <span className="text-cyan-400">Roadmap</span></h1>

        <div className="space-y-32">
          {MOCK_EXPERIENCE.map((exp, i) => (
            <div key={exp.id} className="relative">
              <div className="grid lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4">
                  <div className="sticky top-32 space-y-6">
                    <div className="w-20 h-20 glass rounded-3xl p-4 flex items-center justify-center">
                      <img src={exp.icon_url} alt={exp.company} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black mb-1">{exp.role}</h2>
                      <p className="text-cyan-400 font-bold text-xl mb-4">{exp.company}</p>
                      <span className="text-sm font-bold uppercase tracking-widest text-gray-500">{exp.period}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech_stack?.map(tech => (
                        <span key={tech} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-wider border border-white/5">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-12">
                  <div className="glass p-8 md:p-12 rounded-[40px] border-white/5 space-y-10">
                    <section>
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                        <span className="w-8 h-px bg-cyan-500" />
                        What I Have Done (Impact)
                      </h3>
                      <ul className="space-y-4 text-gray-400">
                        {exp.achievements?.map((ach, idx) => (
                          <li key={idx} className="flex gap-4 items-start leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                            {ach}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                        <span className="w-8 h-px bg-purple-500" />
                        Core Learnings
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {exp.learnings?.map((learn, idx) => (
                          <div key={idx} className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl text-sm text-gray-400 leading-relaxed hover:border-purple-500/30 transition-colors">
                            {learn}
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                        <span className="w-8 h-px bg-white/20" />
                        Key Projects Involved
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {exp.projects_worked?.map((proj, idx) => (
                          <div key={idx} className="px-6 py-3 glass rounded-xl text-sm font-bold text-gray-300">
                            {proj}
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ExperienceDetailView;
