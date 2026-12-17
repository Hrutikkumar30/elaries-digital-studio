import type { Metadata } from 'next';
import { Download } from 'lucide-react';
import { serverPortfolio } from '@/services/serverPortfolio';
import { SectionHeader } from '@/components/ui/SkeletonCard';

export const metadata: Metadata = {
  title: 'About',
  description: 'Developer story, background, philosophy, and education.',
};

export const revalidate = 60;

export default async function AboutPage() {
  const [profile, aboutSections, education] = await Promise.all([
    serverPortfolio.getProfile(),
    serverPortfolio.getAbout(),
    serverPortfolio.getEducation(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-20 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <SectionHeader
          eyebrow="About Me"
          title={profile?.full_name || 'N T Hrutikkumar'}
          description="I'm a full-stack developer passionate about creating modern, accessible and high-performing web experiences. I enjoy transforming ideas into intuitive interfaces and building digital products that balance design, functionality and performance."
        />
        {profile?.resume_url && (
          <a
            href={profile.resume_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent-cyan text-ocean-bg font-semibold text-sm hover:bg-accent-teal transition-colors shrink-0 mb-10"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        )}
      </div>

      {aboutSections.length > 0 ? (
        <div className="space-y-8">
          {aboutSections.map((sec) => (
            <section key={sec.id} className="rounded-2xl bg-ocean-surface border border-slate-800/80 p-6 md:p-8 space-y-4">
              <h2 className="text-2xl font-bold text-slate-50">{sec.heading}</h2>
              {sec.introduction && <p className="text-slate-300 leading-relaxed">{sec.introduction}</p>}
              {sec.story && <p className="text-slate-400 leading-relaxed whitespace-pre-line">{sec.story}</p>}
              {sec.development_philosophy && (
                <div className="pt-2">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-cyan mb-1">
                    Development Philosophy
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{sec.development_philosophy}</p>
                </div>
              )}
              {sec.highlights?.length > 0 && (
                <ul className="grid sm:grid-cols-2 gap-3 pt-2">
                  {sec.highlights.map((item: unknown, idx: number) => {
                    if (typeof item === 'string') {
                      return (
                        <li key={idx} className="text-sm text-slate-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-teal shrink-0" />
                          {item}
                        </li>
                      );
                    }
                    const obj = item as { icon?: string; title?: string; description?: string };
                    return (
                      <li key={idx} className="rounded-xl bg-ocean-bg/60 border border-slate-800 p-4 space-y-1">
                        <div className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-teal shrink-0" />
                          {obj.title || 'Highlight'}
                        </div>
                        {obj.description && <p className="text-xs text-slate-400">{obj.description}</p>}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-ocean-surface border border-slate-800/80 p-8 text-slate-300 leading-relaxed">
          {profile?.detailed_bio ||
            'Full-Stack Developer specializing in React, Next.js, TypeScript, Tailwind CSS, and modern web architecture.'}
        </div>
      )}

      {education.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-50">Education</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div key={edu.id} className="rounded-2xl bg-ocean-surface border border-slate-800/80 p-6">
                <h3 className="font-bold text-slate-50">{edu.degree}</h3>
                <p className="text-sm text-accent-cyan mt-1">{edu.institution}</p>
                {edu.field_of_study && <p className="text-xs text-slate-400 mt-1">{edu.field_of_study}</p>}
                {edu.description && <p className="text-sm text-slate-300 mt-3">{edu.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Core Focus & Approach */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-50">How I Work</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl glass border border-white/10 p-6 space-y-2">
            <h3 className="font-bold text-accent-cyan text-base">Clean Architecture</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Type-safe React, Next.js, and TypeScript codebases structured for long-term maintainability and speed.
            </p>
          </div>
          <div className="rounded-2xl glass border border-white/10 p-6 space-y-2">
            <h3 className="font-bold text-accent-teal text-base">Responsive UI &amp; Motion</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Mobile-first layouts with Tailwind CSS and purposeful Framer Motion micro-interactions.
            </p>
          </div>
          <div className="rounded-2xl glass border border-white/10 p-6 space-y-2">
            <h3 className="font-bold text-accent-violet text-base">Full-Stack Integration</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              End-to-end delivery with Supabase, PostgreSQL, REST APIs, and production deployment on Vercel.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

