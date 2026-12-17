import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackgroundMusic } from '@/components/layout/BackgroundMusic';
import { OceanAmbientBackground } from '@/components/layout/OceanAmbientBackground';
import { RouteLoaderOverlay } from '@/components/layout/RouteLoaderOverlay';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-ocean-bg text-slate-50 ocean-grid-bg">
      <RouteLoaderOverlay />
      <OceanAmbientBackground />
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1 pt-20">
        {children}
      </main>
      <Footer />
      <BackgroundMusic />
    </div>
  );
}

