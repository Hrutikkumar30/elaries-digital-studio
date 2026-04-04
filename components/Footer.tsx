import React from 'react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/5 bg-ocean-deep">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xl font-black uppercase tracking-tighter italic">
          HRUTIK<span className="text-accent-main">KUMAR</span>
        </div>
        
        <div className="flex gap-8 text-sm font-bold text-gray-500 uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Portfolio</a>
        </div>

        <button 
          onClick={scrollToTop}
          className="p-3 glass rounded-full hover:scale-110 transition-transform"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
        </button>
      </div>
      <div className="text-center mt-12 text-xs text-gray-600 uppercase tracking-[0.2em]">
        &copy; {new Date().getFullYear()} N T HRUTIKKUMAR. Engineered with Passion.
      </div>
    </footer>
  );
};

export default Footer;