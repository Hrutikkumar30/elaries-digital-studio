import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Certification } from '../types';
import { supabaseService } from '../services/supabaseService';
import ElectricBorder from './ElectricBorder';

interface AllCertificationsViewProps {
  onBack: () => void;
}

const AllCertificationsView: React.FC<AllCertificationsViewProps> = ({ onBack }) => {
  const [certs, setCerts] = useState<Certification[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    supabaseService.getCertifications().then(setCerts);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-ocean-deep pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </button>

        <h1 className="text-6xl font-black mb-16 italic uppercase tracking-tighter">
          All <span className="text-accent-main">Credentials</span>
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <ElectricBorder glowColor="var(--accent-main)">
                <div className="p-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 mb-8 p-4 rounded-2xl bg-white/5">
                    <img src={cert.icon_url} alt={cert.issuer} className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 uppercase tracking-tight">{cert.title}</h3>
                  <p className="text-gray-500 mb-6 uppercase text-xs font-black tracking-widest">{cert.issuer} • {cert.date}</p>
                  <a 
                    href={cert.verify_url} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 border border-accent-main/20 text-accent-main text-xs font-black uppercase tracking-widest rounded-xl hover:bg-accent-main hover:text-ocean-deep transition-all"
                  >
                    Verify Authenticity
                  </a>
                </div>
              </ElectricBorder>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-12 glass rounded-[40px] border-white/10 text-center">
           <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">Continuous Learning</h3>
           <p className="text-gray-400 max-w-xl mx-auto leading-relaxed font-medium">
             I am constantly expanding my skill set. Currently working on certifications for Advanced Web3 development and Next.js Architecture.
           </p>
        </div>
      </div>
    </motion.div>
  );
};

export default AllCertificationsView;