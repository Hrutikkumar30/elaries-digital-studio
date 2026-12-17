import type { Metadata } from 'next';
import { serverPortfolio } from '@/services/serverPortfolio';
import { SectionHeader } from '@/components/ui/SkeletonCard';
import { RevealSection } from '@/components/animations/RevealSection';

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Professional roles, freelance engagements, and practical development milestones.',
};

export const revalidate = 60;

export default async function ExperiencePage() {
  const experience = await serverPortfolio.getExperience();

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-20">
      <SectionHeader
        eyebrow="Career Timeline"
        title="Experience"
        description="Professional roles, freelance engagements, and practical development milestones."
      />

      {experience.length === 0 ? (
        <div className="rounded-2xl bg-ocean-surface border border-slate-800 p-10 text-center text-slate-400">
          No experience entries published yet.
        </div>
      ) : (
        <div className="relative border-l border-slate-800 pl-6 md:pl-8 space-y-10">
          {experience.map((exp, idx) => (
            <RevealSection key={exp.id} delay={idx * 0.08}>
              <article className="relative rounded-2xl glass border border-white/10 hover:border-accent-cyan/40 transition-colors p-6">
              <span className="w-3 h-3 rounded-full bg-accent-cyan absolute -left-[31px] md:-left-[39px] top-7 ring-4 ring-ocean-bg" />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-xl font-bold text-slate-50">{exp.role}</h2>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-ocean-elevated text-accent-cyan capitalize">
                  {exp.employment_type}
                </span>
              </div>
              <div className="text-sm text-slate-300 mb-3">
                {exp.company} {exp.location ? `• ${exp.location}` : ''} &bull;{' '}
                <span className="text-slate-400">
                  {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date || ''}
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">{exp.description}</p>
              {exp.achievements?.length > 0 && (
                <ul className="space-y-1.5 mb-4">
                  {exp.achievements.map((a: unknown, i: number) => {
                    const text =
                      typeof a === 'string'
                        ? a
                        : (a as { title?: string; description?: string; name?: string })?.title ||
                          (a as { description?: string })?.description ||
                          (a as { name?: string })?.name ||
                          JSON.stringify(a);
                    return (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-teal mt-1.5 shrink-0" />
                        {text}
                      </li>
                    );
                  })}
                </ul>
              )}
              {exp.technologies?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((t: unknown, i: number) => {
                    const label =
                      typeof t === 'string' ? t : (t as { name?: string; title?: string })?.name || (t as { title?: string })?.title || String(t);
                    return (
                      <span key={i} className="px-2.5 py-0.5 text-[11px] rounded-md bg-ocean-elevated text-slate-300">
                        {label}
                      </span>
                    );
                  })}
                </div>
              )}
            </article>
            </RevealSection>
          ))}
        </div>
      )}
    </div>
  );
}

