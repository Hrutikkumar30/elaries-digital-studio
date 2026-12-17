import type { Metadata } from 'next';
import { serverPortfolio } from '@/services/serverPortfolio';
import { SectionHeader } from '@/components/ui/SkeletonCard';
import { ProjectGridClient } from '@/components/projects/ProjectGridClient';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore web applications, full-stack builds, and freelance deliverables.',
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await serverPortfolio.getProjects();

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-20">
      <SectionHeader
        eyebrow="Portfolio"
        title="Projects & Case Studies"
        description="Explore web applications, full-stack builds, and freelance deliverables."
      />
      <ProjectGridClient projects={projects} />
    </div>
  );
}

