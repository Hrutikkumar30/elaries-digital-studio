import React from 'react';
import { motion } from 'framer-motion';
import ElectricBorder from './ElectricBorder';

const Hero: React.FC = () => {
  const handleNavigate = (view: string) => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: view }));
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-24 md:pt-32 pb-12">
      {/* Dynamic Luminous Spots from Global Accents */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 md:w-96 md:h-96 bg-[var(--accent-main)] opacity-[0.08] blur-[80px] md:blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 md:w-96 md:h-96 bg-[var(--accent-glow)] opacity-[0.08] blur-[80px] md:blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-7xl w-full mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 md:order-1 text-center md:text-left"
        >
          <span className="inline-block px-3 py-1 rounded-full glass border border-white/10 text-accent-main text-xs font-semibold mb-6 cursor-pointer hover:bg-white/10 transition-colors" onClick={() => handleNavigate('freelance-detail')}>
            Available for freelance
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[1] md:leading-[0.9] mb-6 md:mb-8 tracking-tighter">
            CRAFTING <br />
            <span className="text-transparent bg-clip-text electric-gradient">DIGITAL</span> <br />
            EXCELLENCE
          </h1>
          <p className="text-base md:text-xl text-gray-400 max-w-lg mx-auto md:mx-0 mb-8 md:mb-10 leading-relaxed font-light">
            Junior Frontend Developer with 1 year of professional experience. 
            Focused on building high-performance, visually stunning web experiences.
          </p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a 
              href="N_T_HRUTIKKUMAR_CV.pdf" 
              download="N_T_HRUTIKKUMAR_CV.pdf"
              className="px-6 py-3.5 md:px-8 md:py-4 bg-white text-black font-black uppercase tracking-[0.2em] rounded-xl hover:scale-105 transition-transform flex items-center gap-2 text-[10px] md:text-xs shadow-2xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              Resume
            </a>
            <button 
              onClick={() => handleNavigate('hire-me')}
              className="px-6 py-3.5 md:px-8 md:py-4 glass border border-white/10 font-black uppercase tracking-[0.2em] rounded-xl hover:bg-white/10 transition-colors text-[10px] md:text-xs shadow-2xl"
            >
              Hire Me
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center order-1 md:order-2"
        >
          <div className="relative w-64 h-64 md:w-[420px] md:h-[420px] group">
            <ElectricBorder className="w-full h-full" glowColor="var(--accent-glow)">
              <img 
                src="https://picsum.photos/seed/developer/1000/1000" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-105 transition-all duration-1000 ease-in-out transform scale-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 pointer-events-none" />
            </ElectricBorder>
            
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              animate={{ y: [0, -15, 0] }}
              transition={{ 
                y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
                scale: { type: "spring", stiffness: 300 }
              }}
              className="absolute -top-6 -right-6 md:-top-10 md:-right-10 glass p-4 md:p-6 rounded-2xl md:rounded-[32px] border border-white/20 shadow-2xl z-30 backdrop-blur-2xl"
            >
              <div className="text-2xl md:text-4xl font-black text-white">1+</div>
              <div className="text-[8px] md:text-[12px] text-gray-400 uppercase tracking-[0.2em] font-black mt-1">Years Exp.</div>
              <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent-main animate-pulse shadow-[0_0_15px_rgba(45,212,191,1)]" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;