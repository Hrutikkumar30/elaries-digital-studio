import React from 'react';

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`rounded-2xl bg-ocean-surface/80 border border-slate-800/80 p-6 animate-pulse ${className}`}
    aria-hidden="true"
  >
    <div className="h-40 rounded-xl bg-ocean-elevated mb-4" />
    <div className="h-5 w-2/3 rounded bg-ocean-elevated mb-3" />
    <div className="h-4 w-full rounded bg-ocean-elevated/70 mb-2" />
    <div className="h-4 w-4/5 rounded bg-ocean-elevated/70" />
  </div>
);

export const SectionHeader: React.FC<{
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}> = ({ eyebrow, title, description, align = 'left' }) => (
  <div className={`mb-10 md:mb-14 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}>
    <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan mb-3">
      {eyebrow}
    </span>
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 mb-4">
      {title}
    </h2>
    {description && <p className="text-slate-400 text-base md:text-lg leading-relaxed">{description}</p>}
  </div>
);

