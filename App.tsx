import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Certifications from './components/Certifications';
import ProjectDetailView from './components/ProjectDetailView';
import AllProjectsView from './components/AllProjectsView';
import AboutDetailView from './components/AboutDetailView';
import SkillsDetailView from './components/SkillsDetailView';
import ExperienceDetailView from './components/ExperienceDetailView';
import HireMeView from './components/HireMeView';
import FreelanceView from './components/FreelanceView';
import AllCertificationsView from './components/AllCertificationsView';
import { Project } from './types';

type ViewType = 'home' | 'project-detail' | 'all-projects' | 'about-detail' | 'skills-detail' | 'experience-detail' | 'freelance-detail' | 'hire-me' | 'all-certifications' | 'freelance-sample-detail';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleNavigate = (e: any) => {
      if (e.detail) {
        if (typeof e.detail === 'object' && e.detail.view === 'freelance-sample-detail') {
          setSelectedProject(e.detail.sample);
          setView('freelance-sample-detail');
        } else {
          setView(e.detail as ViewType);
        }
      }
    };
    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  const navigateToProject = (project: Project) => {
    setSelectedProject(project);
    setView('project-detail');
  };

  const navigateToHome = () => {
    setView('home');
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative antialiased selection:bg-accent-main/30">
      {/* Dynamic Deep Ocean Background Elements - Bound to CSS Variables */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 80, 0],
            y: [0, -40, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-5%] w-[70%] h-[70%] opacity-[0.1] blur-[180px] rounded-full" 
          style={{ backgroundColor: 'var(--accent-main)' }}
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 60, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-[-10%] right-[-5%] w-[70%] h-[70%] opacity-[0.1] blur-[180px] rounded-full" 
          style={{ backgroundColor: 'var(--accent-alt)' }}
        />
      </div>

      <Navbar onHomeClick={navigateToHome} onNavigate={setView} view={view as any} />
      
      <AnimatePresence mode="wait">
        {view === 'home' && (
          <div key="home">
            <div className="bg-hero">
              <Hero />
            </div>
            
            <section id="about" className="py-16 md:py-24 bg-ocean-panel border-y border-white/[0.03]">
              <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-24 items-center">
                <div className="relative">
                  <div className="aspect-square rounded-[32px] md:rounded-[40px] overflow-hidden glass p-2 md:p-3 border-white/10 shadow-2xl relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent-main/10 to-transparent opacity-40 pointer-events-none" />
                    <img 
                      src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop" 
                      alt="Workspace" 
                      className="w-full h-full object-cover rounded-[24px] md:rounded-[32px] grayscale hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 md:-bottom-12 md:-right-12 w-32 h-32 md:w-56 md:h-56 glass rounded-[24px] md:rounded-[40px] border-white/20 flex items-center justify-center p-4 md:p-8 shadow-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-main/10 to-transparent opacity-30" />
                    <div className="text-center relative z-10">
                      <div className="text-2xl md:text-4xl font-black text-accent-main">100%</div>
                      <div className="text-[8px] md:text-[11px] text-gray-500 font-bold uppercase tracking-widest leading-tight mt-1 md:mt-2">Focus on <br />Performance</div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6 md:space-y-10 mt-12 md:mt-0">
                  <h2 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase">My Story</h2>
                  <div className="space-y-6 md:space-y-8 text-gray-300 text-base md:text-xl leading-relaxed">
                    <p>
                      As a Junior Frontend Developer with a year of professional experience, I've dedicated myself to the craft of building digital products that aren't just functional, but exceptional.
                    </p>
                    <button 
                      onClick={() => setView('about-detail')}
                      className="group flex items-center gap-4 text-accent-main font-black uppercase tracking-widest text-xs transition-all"
                    >
                      <span className="border-b-2 border-accent-main/30 group-hover:border-accent-main pb-1">Read Full Story</span>
                      <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <div className="bg-ocean-surface/30">
              <Skills />
            </div>

            <div className="bg-ocean-panel">
              <Projects onSelectProject={navigateToProject} onViewAll={() => setView('all-projects')} limit={3} />
            </div>

            <div className="bg-ocean-surface/20">
              <Certifications />
            </div>

            <section id="experience" className="py-16 md:py-24 bg-ocean-panel border-t border-white/[0.03]">
               <Experience />
               <div className="text-center mt-10 md:mt-16">
                  <button 
                    onClick={() => setView('experience-detail')}
                    className="px-6 py-2.5 md:px-8 md:py-3 glass border border-white/5 text-gray-300 hover:text-white transition-all text-[10px] md:text-xs font-black uppercase tracking-[0.2em] rounded-full"
                  >
                    View Career Breakdown
                  </button>
               </div>
            </section>

            <div className="bg-ocean-deep">
              <Testimonials />
            </div>

            <section className="py-24 md:py-40 text-center relative overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--accent-main)_0%,transparent_70%)] opacity-[0.08]" />
               <h2 className="text-4xl md:text-8xl font-black mb-8 md:mb-12 italic tracking-tighter relative z-10 uppercase">READY TO <br /> <span className="text-accent-main">COLLABORATE?</span></h2>
               <button 
                 onClick={() => setView('hire-me')}
                 className="px-10 py-4 md:px-12 md:py-5 bg-white text-black font-black uppercase tracking-widest rounded-xl md:rounded-2xl hover:bg-accent-main transition-all transform hover:scale-105 shadow-2xl relative z-10 text-sm md:text-base"
               >
                 Hire Me
               </button>
            </section>
          </div>
        )}

        {/* Other views handled similarly in their respective files */}
        {(view === 'project-detail' || view === 'freelance-sample-detail') && selectedProject && (
          <ProjectDetailView key="detail" project={selectedProject} onBack={view === 'freelance-sample-detail' ? () => setView('freelance-detail') : navigateToHome} />
        )}

        {view === 'all-projects' && (
          <AllProjectsView key="all" onSelectProject={navigateToProject} onBack={navigateToHome} />
        )}

        {view === 'about-detail' && (
          <AboutDetailView key="about-d" onBack={navigateToHome} />
        )}

        {view === 'skills-detail' && (
          <SkillsDetailView key="skills-d" onBack={navigateToHome} />
        )}

        {view === 'experience-detail' && (
          <ExperienceDetailView key="exp-d" onBack={navigateToHome} />
        )}

        {view === 'freelance-detail' && (
          <FreelanceView key="freelance" onBack={navigateToHome} onHireClick={() => setView('hire-me')} />
        )}

        {view === 'hire-me' && (
          <HireMeView key="hire" onBack={navigateToHome} />
        )}

        {view === 'all-certifications' && (
          <AllCertificationsView key="certs-all" onBack={navigateToHome} />
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default App;