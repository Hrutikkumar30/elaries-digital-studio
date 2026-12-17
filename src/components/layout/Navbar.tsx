'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useProfile } from '@/hooks/usePortfolio';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Skills', href: '/skills' },
  { name: 'Projects', href: '/projects' },
  { name: 'Experience', href: '/experience' },
  { name: 'Freelance', href: '/freelance' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { data: profile } = useProfile();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isAvailable = (profile?.availability_status ?? 'available') === 'available';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'px-4 sm:px-6 pt-3' : 'pt-0'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'max-w-7xl px-5 sm:px-7 py-3 rounded-2xl glass border border-white/15 bg-ocean-bg/75 backdrop-blur-xl shadow-2xl shadow-black/30'
            : 'max-w-7xl px-6 sm:px-10 lg:px-12 py-5 bg-transparent'
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg md:text-xl font-bold tracking-tight text-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded-lg px-1"
        >
          <span>
            HRUTIK<span className="text-accent-cyan">KUMAR</span>
          </span>
          {isAvailable && (
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-accent-teal/10 text-accent-teal border border-accent-teal/20">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-teal animate-pulse" />
              Available
            </span>
          )}
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded ${
                  isActive ? 'text-accent-cyan' : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-accent-cyan rounded-full"
                  />
                )}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent-cyan text-ocean-bg font-semibold text-sm hover:bg-accent-teal transition-colors"
          >
            Hire Me
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-ocean-surface"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-ocean-secondary/95 backdrop-blur-lg border-b border-slate-800 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-base font-medium py-1 ${isActive ? 'text-accent-cyan' : 'text-slate-200'}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent-cyan text-ocean-bg font-semibold text-sm"
              >
                Hire Me
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
