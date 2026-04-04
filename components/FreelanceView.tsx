import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import ElectricBorder from './ElectricBorder';
import { FREELANCE_SAMPLES } from '../constants';
import { Project } from '../types';

const FreelanceView: React.FC<{ onBack: () => void; onHireClick: () => void }> = ({ onBack, onHireClick }) => {
  useEffect(() => window.scrollTo(0, 0), []);

  const handleSampleClick = (sample: Project) => {
    window.dispatchEvent(new CustomEvent('navigate', { 
      detail: { view: 'freelance-sample-detail', sample } 
    }));
  };

  const services = [
    {
      title: "Custom Web Apps",
      desc: "End-to-end development using React, Next.js, and Supabase. Focused on scalability and performance.",
      icon: "⚡"
    },
    {
      title: "UI/UX Engineering",
      desc: "Transforming complex designs into pixel-perfect, interactive frontend components with fluid animations.",
      icon: "🎨"
    },
    {
      title: "Performance Audit",
      desc: "Optimizing existing applications for Core Web Vitals, speed, and overall user experience.",
      icon: "🚀"
    },
    {
      title: "MVP Development",
      desc: "Helping startups launch quickly with a robust, feature-rich Minimum Viable Product in weeks, not months.",
      icon: "🏗️"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 md:pt-32 pb-16 md:pb-24 px-6 bg-ocean-deep"
    >
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white mb-8 md:mb-12 transition-colors group text-sm font-bold uppercase tracking-widest">
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back Home
        </button>

        <div className="mb-12 md:mb-24">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl sm:text-5xl md:text-8xl font-black mb-6 md:mb-8 italic tracking-tighter leading-[1.1]"
          >
            FREELANCE <br />
            <span className="text-accent-main">SOLUTIONS</span>
          </motion.h1>
          <p className="text-lg md:text-2xl text-gray-400 max-w-2xl leading-relaxed font-light">
            I partner with forward-thinking brands and startups to build high-impact digital experiences. 
            Available for select projects and long-term collaborations.
          </p>
        </div>

        {/* Services Section */}
        <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mb-20 md:mb-32">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 md:p-10 rounded-[32px] md:rounded-[40px] border-white/5 hover:border-accent-main/30 transition-all group"
            >
              <div className="text-3xl md:text-4xl mb-6">{service.icon}</div>
              <h3 className="text-xl md:text-2xl font-black mb-4 group-hover:text-accent-main transition-colors uppercase tracking-tight">{service.title}</h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Freelance Samples Section */}
        <div className="mb-20 md:mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-black mb-3 uppercase tracking-tighter italic">Recent <span className="text-accent-alt">Samples</span></h2>
              <p className="text-gray-400 text-sm md:text-base italic">A glimpse into high-performing freelance deliverables. Click to explore.</p>
            </div>
            <div className="h-px flex-1 bg-white/10 hidden md:block mx-12 mb-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {FREELANCE_SAMPLES.map((sample, i) => (
              <motion.div
                key={sample.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => handleSampleClick(sample)}
              >
                <ElectricBorder glowColor={i % 2 === 0 ? "var(--accent-alt)" : "var(--accent-main)"}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={sample.image_url} 
                      alt={sample.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl">
                      <div className="text-[8px] text-gray-400 font-black uppercase tracking-widest mb-0.5">Impact</div>
                      <div className="text-[10px] font-bold text-accent-main">{sample.impact}</div>
                    </div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <span className="px-5 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full">Explore Case Study</span>
                    </div>
                  </div>
                  <div className="p-6 md:p-8 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl md:text-2xl font-black group-hover:text-accent-main transition-colors uppercase tracking-tight">{sample.title}</h3>
                        <p className="text-[10px] md:text-sm text-gray-500 font-bold uppercase tracking-widest mt-1">{sample.client}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed line-clamp-2">
                      {sample.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {sample.tech_stack.map(tag => (
                        <span key={tag} className="text-[9px] md:text-[10px] font-bold text-gray-500 border border-white/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ElectricBorder>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="glass p-8 md:p-20 rounded-[40px] md:rounded-[60px] border-white/10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-accent-main/5 blur-[100px] pointer-events-none" />
          <h2 className="text-3xl md:text-6xl font-black mb-6 md:mb-8 relative uppercase tracking-tighter italic">HAVE A PROJECT <br /> IN MIND?</h2>
          <p className="text-base md:text-xl text-gray-400 mb-10 md:mb-12 max-w-xl mx-auto relative font-light">
            Let's discuss how we can bring your vision to life with modern technology and elite design.
          </p>
          <button 
            onClick={onHireClick}
            className="w-full sm:w-auto px-10 py-4 bg-white text-black font-black uppercase tracking-widest rounded-xl hover:bg-accent-main transition-all transform active:scale-95 relative text-sm"
          >
            Start a Conversation
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FreelanceView;