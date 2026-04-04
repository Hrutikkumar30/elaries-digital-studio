import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Certification } from '../types';
import { supabaseService } from '../services/supabaseService';
import ElectricBorder from './ElectricBorder';

const Certifications: React.FC = () => {
  const [certs, setCerts] = useState<Certification[]>([]);

  useEffect(() => {
    supabaseService.getCertifications().then(data => setCerts(data.slice(0, 3)));
  }, []);

  const handleViewAll = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('navigate', { detail: 'all-certifications' }));
  };

  return (
    <section className="py-24 bg-ocean-surface/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 italic tracking-tighter uppercase">Credentials <span className="text-accent-main">&</span> Badges</h2>
          <p className="text-gray-400">Industry recognized certifications verifying my technical expertise.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <ElectricBorder glowColor="var(--accent-main)">
                <div className="p-8 flex flex-col items-center text-center">
                  <div className="w-16 h-16 mb-6 bg-white/5 rounded-xl p-2">
                    <img src={cert.icon_url} alt={cert.issuer} className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  <h3 className="text-xl font-bold mb-1 uppercase tracking-tight">{cert.title}</h3>
                  <p className="text-sm text-gray-500 mb-4 font-medium">{cert.issuer} • {cert.date}</p>
                  <a 
                    href={cert.verify_url} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold uppercase tracking-widest text-accent-main border border-accent-main/30 px-4 py-2 rounded-full hover:bg-accent-main hover:text-ocean-deep transition-all"
                  >
                    Verify Credential
                  </a>
                </div>
              </ElectricBorder>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
           <a 
             href="#" 
             onClick={handleViewAll}
             className="text-gray-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest border-b border-transparent hover:border-white/20 pb-1"
           >
             View All Credentials & Badges &rarr;
           </a>
        </div>
      </div>
    </section>
  );
};

export default Certifications;