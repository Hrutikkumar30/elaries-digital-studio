import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onHomeClick: () => void;
  onNavigate: (view: any) => void;
  view: 'home' | 'project-detail' | 'all-projects' | 'about-detail' | 'skills-detail' | 'experience-detail' | 'freelance-detail' | 'hire-me';
}

const Navbar: React.FC<NavbarProps> = ({ onHomeClick, onNavigate, view }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', view: 'home' },
    { name: 'About', view: 'about-detail' },
    { name: 'Skills', view: 'skills-detail' },
    { name: 'Projects', view: 'all-projects' },
    { name: 'Experience', view: 'experience-detail' },
    { name: 'Freelance', view: 'freelance-detail' },
  ];

  const handleLinkClick = (e: React.MouseEvent, link: typeof navLinks[0]) => {
    e.preventDefault();
    if (link.view === 'home') {
      onHomeClick();
    } else {
      onNavigate(link.view as any);
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 bg-ocean-deep/95 backdrop-blur-lg border-b border-white/10' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <motion.button 
          onClick={onHomeClick}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl md:text-2xl font-black tracking-tighter uppercase italic"
        >
          HRUTIK<span className="text-accent-main">KUMAR</span>
        </motion.button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href="#"
              onClick={(e) => handleLinkClick(e, link)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`text-sm font-bold uppercase tracking-widest transition-colors ${view === link.view ? 'text-accent-main' : 'text-gray-400 hover:text-white'}`}
            >
              {navLinks.find(l => l.view === view)?.view === link.view ? <span className="text-accent-main">{link.name}</span> : link.name}
            </motion.a>
          ))}
          <motion.button
            onClick={() => onNavigate('hire-me')}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`px-6 py-2 font-black text-xs uppercase tracking-widest rounded-full transition-all ${view === 'hire-me' ? 'bg-accent-main text-ocean-deep' : 'bg-white text-black hover:bg-accent-main'}`}
          >
            Hire Me
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-400"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={(e) => handleLinkClick(e as any, link)}
                  className={`text-xl font-bold text-left ${view === link.view ? 'text-accent-main' : 'text-gray-200'}`}
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('hire-me');
                }}
                className="text-xl font-bold text-accent-main text-left"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;