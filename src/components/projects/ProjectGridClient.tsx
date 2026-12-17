'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ArrowRight, ExternalLink, Code2 } from 'lucide-react';
import type { Project } from '@/types/portfolio';

export const ProjectGridClient: React.FC<{ projects: Project[] }> = ({ projects }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['all', ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCat = category === 'all' || p.category === category;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [projects, category, search]);

  return (
    <>
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors ${
                category === cat
                  ? 'bg-accent-cyan text-ocean-bg'
                  : 'bg-ocean-surface border border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects or tech..."
            aria-label="Search projects"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-ocean-surface border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-ocean-surface border border-slate-800 p-12 text-center text-slate-400">
          No matching projects found.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl bg-ocean-surface border border-slate-800/80 overflow-hidden hover:border-accent-cyan/40 transition-all flex flex-col"
            >
              {project.thumbnail && (
                <Link href={`/projects/${project.slug}`} className="relative block aspect-video bg-ocean-elevated overflow-hidden">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
              )}
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-medium text-accent-cyan uppercase tracking-wider mb-1">
                  {project.category}
                </span>
                <h2 className="text-xl font-bold text-slate-50 mb-2">
                  <Link href={`/projects/${project.slug}`} className="hover:text-accent-cyan transition-colors">
                    {project.title}
                  </Link>
                </h2>
                <p className="text-sm text-slate-400 mb-4 flex-1">{project.short_description}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {(project.technologies || []).slice(0, 5).map((t) => (
                    <span key={t} className="px-2.5 py-0.5 text-[11px] rounded-md bg-ocean-elevated text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs font-medium">
                  <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1 text-accent-cyan">
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <div className="flex items-center gap-3 text-slate-400">
                    {project.github_url && (
                      <a href={project.github_url} target="_blank" rel="noreferrer" aria-label="Source Code">
                        <Code2 className="w-4 h-4 hover:text-white" />
                      </a>
                    )}
                    {project.live_url && (
                      <a href={project.live_url} target="_blank" rel="noreferrer" aria-label="Live Preview">
                        <ExternalLink className="w-4 h-4 hover:text-white" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
};

