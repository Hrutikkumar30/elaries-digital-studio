import type { MetadataRoute } from 'next';
import { serverPortfolio } from '@/services/serverPortfolio';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://elaries-digital-studio.vercel.app';
  const staticRoutes = [
    '',
    '/about',
    '/skills',
    '/projects',
    '/experience',
    '/freelance',
    '/certifications',
    '/education',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const projects = await serverPortfolio.getProjects();
  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}

