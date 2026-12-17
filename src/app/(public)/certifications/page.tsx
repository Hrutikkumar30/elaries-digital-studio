import type { Metadata } from 'next';
import { ExternalLink, Award } from 'lucide-react';
import { serverPortfolio } from '@/services/serverPortfolio';
import { SectionHeader } from '@/components/ui/SkeletonCard';

export const metadata: Metadata = {
  title: 'Certifications',
  description: 'Verified courses and credentials.',
};

export const revalidate = 60;

export default async function CertificationsPage() {
  const certifications = await serverPortfolio.getCertifications();

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-20">
      <SectionHeader eyebrow="Credentials" title="Certifications" description="Verified courses and credentials." />
      {certifications.length === 0 ? (
        <div className="rounded-2xl bg-ocean-surface border border-slate-800 p-10 text-center text-slate-400">
          No certifications published yet.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <div key={cert.id} className="rounded-2xl bg-ocean-surface border border-slate-800/80 p-6 space-y-3">
              <Award className="w-6 h-6 text-accent-cyan" />
              <h2 className="text-lg font-bold text-slate-50">{cert.title}</h2>
              <p className="text-sm text-slate-400">
                {cert.issuer} {cert.issue_date ? `• ${cert.issue_date}` : ''}
              </p>
              {cert.credential_url && (
                <a
                  href={cert.credential_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-cyan hover:text-accent-teal"
                >
                  Verify Credential <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

