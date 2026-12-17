import type { Metadata } from 'next';
import { Mail, MapPin, Phone, Code2, Globe } from 'lucide-react';
import { serverPortfolio } from '@/services/serverPortfolio';
import { ContactFormClient } from '@/components/contact/ContactFormClient';

export const metadata: Metadata = {
  title: 'Hire Me & Contact',
  description: 'Start a freelance project or discuss full-stack opportunities.',
};

export const revalidate = 60;

export default async function ContactPage() {
  const [profile, settings] = await Promise.all([
    serverPortfolio.getProfile(),
    serverPortfolio.getSiteSettings(),
  ]);
  const email = profile?.email || 'hrutiknaik30@gmail.com';
  const phone = profile?.phone || '+91 9480040324';
  const location = profile?.location || 'Indiranagar, Bengaluru';
  const rawSocial = Object.entries(settings?.social_links ?? {}).filter(
    ([, url]) => typeof url === 'string' && url.trim().length > 0
  );
  const socialEntries =
    rawSocial.length > 0
      ? rawSocial
      : [
        ['github', 'https://github.com/hrutikkumar30'],
        ['linkedin', 'https://www.linkedin.com/in/n-t-hrutikkumar'],
        ['instagram', 'https://www.instagram.com/hrutik_nt/'],
      ];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16 md:py-24">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black italic uppercase tracking-tight leading-[0.95] text-slate-50">
            LET&apos;S <br />
            <span className="text-accent-cyan">CONNECT</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-md leading-relaxed">
            Have a project in mind or just want to say hi? I&apos;m always open to discussing new opportunities.
          </p>

          <div className="space-y-5 pt-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-accent-teal/30 text-xs font-semibold text-accent-teal">
              <span className="w-2 h-2 rounded-full bg-accent-teal animate-pulse" />
              Available for Freelance &amp; Full-Stack Roles &bull; Replies within 24h
            </div>

            <a href={`mailto:${email}`} className="flex items-center gap-4 group w-fit">
              <span className="w-12 h-12 rounded-2xl glass border border-white/10 flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/50 transition-colors">
                <Mail className="w-5 h-5" />
              </span>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Email Me</div>
                <div className="text-base font-bold text-slate-100 group-hover:text-accent-cyan transition-colors">
                  {email}
                </div>
              </div>
            </a>

            <a href={`tel:${phone.replace(/\s+/g, '')}`} className="flex items-center gap-4 group w-fit">
              <span className="w-12 h-12 rounded-2xl glass border border-white/10 flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/50 transition-colors">
                <Phone className="w-5 h-5" />
              </span>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Call Me</div>
                <div className="text-base font-bold text-slate-100 group-hover:text-accent-cyan transition-colors">
                  {phone}
                </div>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-2xl glass border border-white/10 flex items-center justify-center text-accent-teal">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Based In</div>
                <div className="text-base font-bold text-slate-100">{location}</div>
              </div>
            </div>

            {socialEntries.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {socialEntries.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-white/10 text-xs font-semibold text-slate-200 hover:border-accent-cyan/50 hover:text-accent-cyan transition-colors capitalize"
                  >
                    {platform.toLowerCase().includes('git') ? (
                      <Code2 className="w-4 h-4" />
                    ) : (
                      <Globe className="w-4 h-4" />
                    )}
                    {platform}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Form Card */}
        <div className="lg:col-span-6">
          <ContactFormClient contactEmail={email} />
        </div>
      </div>
    </div>
  );
}
