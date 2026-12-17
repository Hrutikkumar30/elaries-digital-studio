import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, Code2 } from 'lucide-react';
import { serverPortfolio } from '@/services/serverPortfolio';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await serverPortfolio.getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.short_description,
    openGraph: {
      title: project.title,
      description: project.short_description,
      images: project.thumbnail ? [project.thumbnail] : [],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await serverPortfolio.getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <article className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-20 space-y-10">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-accent-cyan">
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </Link>

      <header className="space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">{project.category}</span>
        <h1 className="text-3xl md:text-5xl font-bold text-slate-50">{project.title}</h1>
        <p className="text-lg text-slate-300 leading-relaxed">{project.short_description}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-cyan text-ocean-bg font-semibold text-sm"
            >
              <ExternalLink className="w-4 h-4" /> Live Website
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ocean-surface border border-slate-700 text-slate-100 font-semibold text-sm"
            >
              <Code2 className="w-4 h-4" /> Source Code
            </a>
          )}
        </div>
      </header>

      {project.thumbnail && (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-ocean-surface">
          <Image src={project.thumbnail} alt={project.title} fill priority className="object-cover" />
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {project.full_description && (
            <section>
              <h2 className="text-xl font-bold text-slate-50 mb-2">Overview</h2>
              <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.full_description}</p>
            </section>
          )}
          {project.problem_statement && (
            <section>
              <h2 className="text-xl font-bold text-slate-50 mb-2">Problem Statement</h2>
              <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.problem_statement}</p>
            </section>
          )}
          {project.challenges && (
            <section>
              <h2 className="text-xl font-bold text-slate-50 mb-2">Challenges</h2>
              <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.challenges}</p>
            </section>
          )}
          {project.solution && (
            <section>
              <h2 className="text-xl font-bold text-slate-50 mb-2">Solution</h2>
              <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.solution}</p>
            </section>
          )}
          {project.results && (
            <section>
              <h2 className="text-xl font-bold text-slate-50 mb-2">Results</h2>
              <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.results}</p>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl bg-ocean-surface border border-slate-800 p-6 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {(project.technologies || []).map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-lg bg-ocean-elevated text-xs text-slate-200">
                  {t}
                </span>
              ))}
            </div>
            {project.client_name && (
              <div className="pt-2 border-t border-slate-800">
                <div className="text-xs text-slate-400">Client</div>
                <div className="text-sm font-medium text-slate-100">{project.client_name}</div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}

