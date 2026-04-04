import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { supabaseService } from '../services/supabaseService';

interface HireMeViewProps {
  onBack: () => void;
}

const HireMeView: React.FC<HireMeViewProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    await supabaseService.submitContact(formData);
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 md:pt-40 pb-16 md:pb-24 px-6 flex items-center justify-center bg-[#0b1a2e] relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(20,184,166,0.08)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl w-full mx-auto relative z-10">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white mb-10 md:mb-20 transition-colors group text-xs font-bold uppercase tracking-widest">
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </button>

        <div className="grid lg:grid-cols-2 gap-12 md:gap-24 items-start">
          {/* Left Side: Contact Content */}
          <div className="space-y-10 md:space-y-16">
            <h1 className="text-5xl md:text-[9rem] font-black leading-none tracking-tighter italic uppercase">
              LET'S <br /> 
              <span className="text-teal-400">CONNECT</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-gray-400 max-w-md leading-relaxed font-light">
              Have a project in mind or just want to say hi? I'm always open to discussing new opportunities.
            </p>

            <div className="space-y-6 md:space-y-10">
              <div className="flex items-center gap-6 md:gap-8 group cursor-pointer">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-[18px] md:rounded-[24px] glass flex items-center justify-center text-teal-400 border border-white/10 shadow-2xl group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[9px] md:text-xs text-gray-500 font-black uppercase tracking-[0.3em] mb-1">Email Me</div>
                  <div className="text-lg md:text-2xl font-black text-white group-hover:text-teal-400 transition-colors">hrutiknaik30@gmail.com</div>
                </div>
              </div>

              <div className="flex items-center gap-6 md:gap-8 group cursor-pointer">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-[18px] md:rounded-[24px] glass flex items-center justify-center text-sky-400 border border-white/10 shadow-2xl group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[9px] md:text-xs text-gray-500 font-black uppercase tracking-[0.3em] mb-1">Based In</div>
                  <div className="text-lg md:text-2xl font-black text-white group-hover:text-sky-400 transition-colors">Indiranagar, Bengaluru</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form Card */}
          <div className="glass p-8 md:p-16 rounded-[40px] md:rounded-[56px] border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.5)] relative bg-white/[0.01]">
            {status === 'success' ? (
              <div className="h-[300px] md:h-[500px] flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 md:w-24 md:h-24 bg-teal-500/10 text-teal-500 rounded-full flex items-center justify-center mb-6 md:mb-8 border border-teal-500/20 shadow-2xl">
                  <svg className="w-8 h-8 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-4xl font-black mb-4 uppercase tracking-tighter">Sent!</h3>
                <p className="text-base md:text-xl text-gray-400 font-light px-4">I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 md:space-y-12">
                <div className="space-y-2 md:space-y-4">
                  <label className="block text-[8px] md:text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Your Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-6 py-4 md:px-8 md:py-6 rounded-2xl md:rounded-[24px] bg-black/40 border border-white/10 focus:border-teal-500/40 outline-none transition-all placeholder:text-gray-700 text-white text-base md:text-lg"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div className="space-y-2 md:space-y-4">
                  <label className="block text-[8px] md:text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Your Email</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-6 py-4 md:px-8 md:py-6 rounded-2xl md:rounded-[24px] bg-black/40 border border-white/10 focus:border-teal-500/40 outline-none transition-all placeholder:text-gray-700 text-white text-base md:text-lg"
                    placeholder="Email address"
                  />
                </div>

                <div className="space-y-2 md:space-y-4">
                  <label className="block text-[8px] md:text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Message</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full px-6 py-4 md:px-8 md:py-6 rounded-2xl md:rounded-[24px] bg-black/40 border border-white/10 focus:border-teal-500/40 outline-none transition-all resize-none placeholder:text-gray-700 text-white text-base md:text-lg"
                    placeholder="Tell me about your project"
                  />
                </div>

                <button 
                  disabled={status === 'loading'}
                  className="w-full py-4 md:py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-[10px] md:text-xs rounded-2xl md:rounded-[28px] hover:bg-teal-400 transition-all transform active:scale-95 disabled:opacity-50 mt-4"
                >
                  {status === 'loading' ? 'Transmitting...' : 'Transmit Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HireMeView;