import type { Metadata } from 'next';
import { GraduationCap } from 'lucide-react';
import { serverPortfolio } from '@/services/serverPortfolio';
import { SectionHeader } from '@/components/ui/SkeletonCard';

export const metadata: Metadata = {
  title: 'Education',
  description: 'Academic background and qualifications.',
};

export const revalidate = 60;

export default async function EducationPage() {
  const education = await serverPortfolio.getEducation();

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-20">
      <SectionHeader eyebrow="Academic" title="Education" />
      {education.length === 0 ? (
        <div className="rounded-2xl bg-ocean-surface border border-slate-800 p-10 text-center text-slate-400">
          No education entries published yet.
        </div>
      ) : (
        <div className="space-y-6">
          {education.map((edu) => (
            <div key={edu.id} className="rounded-2xl bg-ocean-surface border border-slate-800/80 p-6 space-y-2">
              <div className="flex items-center gap-2 text-accent-cyan text-sm font-semibold">
                <GraduationCap className="w-5 h-5" />
                {edu.institution}
              </div>
              <h2 className="text-xl font-bold text-slate-50">{edu.degree}</h2>
              {edu.field_of_study && <p className="text-sm text-slate-300">{edu.field_of_study}</p>}
              {edu.description && <p className="text-sm text-slate-400 pt-2">{edu.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

