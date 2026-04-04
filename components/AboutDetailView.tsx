
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const AboutDetailView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen pt-32 pb-24 px-6"
    >
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors group">
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Home
        </button>
        
        <h1 className="text-6xl font-black mb-12">The Architect Behind the <span className="text-cyan-400">Pixels</span></h1>
        
        <div className="grid md:grid-cols-2 gap-12 mb-16">
           <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                My journey into the world of front-end development wasn't just about learning syntax; it was about discovering the intersection of logic and art. With a year of professional experience, I've seen how a well-crafted UI can transform user engagement from mundane to magical.
              </p>
              <p>
                I thrive in the fast-paced environment of freelance projects where agility and precision are paramount. Every project is a new puzzle, requiring a unique blend of performance optimization and aesthetic excellence.
              </p>
           </div>
           <div className="rounded-3xl overflow-hidden glass p-2">
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover rounded-2xl" alt="Code focus" />
           </div>
        </div>

        <div className="glass p-10 rounded-[40px] border-white/5 space-y-8">
           <h3 className="text-3xl font-bold">Core Philosophy</h3>
           <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                 <h4 className="text-cyan-400 font-bold uppercase tracking-widest text-sm">Performance First</h4>
                 <p className="text-gray-400 text-sm">If it isn't fast, it isn't finished. I prioritize load times and smooth 60fps animations above all else.</p>
              </div>
              <div className="space-y-2">
                 <h4 className="text-purple-400 font-bold uppercase tracking-widest text-sm">User Centric</h4>
                 <p className="text-gray-400 text-sm">Interfaces should be intuitive. I build with the user's journey in mind, ensuring every interaction feels natural.</p>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutDetailView;
