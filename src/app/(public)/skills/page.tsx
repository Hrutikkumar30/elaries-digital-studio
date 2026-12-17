import type { Metadata } from 'next';
import { STATIC_SKILLS } from '@/data/skills';
import { RevealSection } from '@/components/animations/RevealSection';

export const metadata: Metadata = {
  title: 'Skills',
  description: 'Technical skills, frameworks, and tools.',
};

export default function SkillsPage() {
  const map: Record<string, typeof STATIC_SKILLS> = {};
  for (const s of STATIC_SKILLS) {
    const cat = s.category || 'general';
    if (!map[cat]) map[cat] = [];
    map[cat].push(s);
  }
  const grouped = Object.entries(map);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-20">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-50">
          Technical <span className="text-accent-violet">Arsenal</span>
        </h1>
      </div>

      <div className="space-y-14">
        {grouped.map(([category, items], idx) => (
          <RevealSection key={category} delay={idx * 0.08}>
            <section className="space-y-6">
              <div className="border-b border-white/10 pb-3">
                <h2 className="text-sm md:text-base font-bold uppercase tracking-[0.25em] text-slate-300">
                  {category}
                </h2>
              </div>
              <div className="flex flex-wrap gap-5">
                {items.map((skill) => (
                  <div
                    key={skill.id}
                    className="group w-36 h-36 sm:w-40 sm:h-40 rounded-2xl glass border border-white/10 hover:border-accent-cyan hover:shadow-[0_0_20px_rgba(45,212,191,0.2)] transition-all duration-300 flex flex-col items-center justify-center gap-3.5 p-5 shadow-lg"
                  >
                    {skill.icon && (
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-12 h-12 object-contain grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300"
                      />
                    )}
                    <span className="text-sm font-semibold text-slate-200 text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </RevealSection>
        ))}
      </div>
    </div>
  );
}
