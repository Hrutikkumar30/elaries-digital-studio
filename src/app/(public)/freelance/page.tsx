import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { serverPortfolio } from '@/services/serverPortfolio';
import { SectionHeader } from '@/components/ui/SkeletonCard';

export const metadata: Metadata = {
  title: 'Freelance Services',
  description: 'Custom websites, React & Next.js applications, and UI implementation.',
};

export const revalidate = 60;

const processSteps = [
  '1. Discovery',
  '2. Planning',
  '3. Design',
  '4. Development',
  '5. Testing',
  '6. Delivery',
  '7. Support',
];

export default async function FreelancePage() {
  const services = await serverPortfolio.getFreelanceServices();

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-20 space-y-20">
      <SectionHeader
        eyebrow="Freelance"
        title="Web Development Services"
        description="I help individuals, startups and businesses establish a strong digital presence through custom websites, responsive full-stack development and modern web applications."
      />

      {services.length === 0 ? (
        <div className="rounded-2xl bg-ocean-surface border border-slate-800 p-10 text-center text-slate-400">
          No freelance services configured yet. Add services in the Admin Dashboard.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.id} className="rounded-2xl bg-ocean-surface border border-slate-800/80 p-6 flex flex-col">
              <h2 className="text-xl font-bold text-slate-50 mb-2">{service.title}</h2>
              <p className="text-sm text-slate-400 mb-4 flex-1">{service.short_description}</p>
              {service.features?.length > 0 && (
                <ul className="space-y-2 mb-5">
                  {service.features.slice(0, 4).map((f, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  {service.starting_price ? `From ${service.starting_price}` : service.estimated_duration || 'Custom Quote'}
                </span>
                <Link href="/contact" className="inline-flex items-center gap-1 text-accent-cyan font-semibold">
                  Inquire <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-50">Engagement Packages</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl glass border border-white/10 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-accent-cyan">Starter</span>
              <h3 className="text-xl font-bold text-slate-50">Landing Page &amp; Portfolio</h3>
              <p className="text-sm text-slate-400">Ideal for personal brands, creators, and fast product launches.</p>
              <ul className="space-y-2 pt-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" /> Responsive mobile-first design</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" /> Contact form &amp; SEO setup</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" /> Fast deployment on Vercel</li>
              </ul>
            </div>
            <Link href="/contact" className="w-full py-3 rounded-xl bg-ocean-surface border border-white/10 text-center text-xs font-bold uppercase tracking-wider text-slate-100 hover:border-accent-cyan transition-colors">
              Request Quote
            </Link>
          </div>

          <div className="rounded-2xl glass border border-accent-cyan/40 p-6 flex flex-col justify-between space-y-6 shadow-[0_0_25px_rgba(45,212,191,0.12)]">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-accent-teal">Professional</span>
                <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-accent-cyan/15 text-accent-cyan">Most Popular</span>
              </div>
              <h3 className="text-xl font-bold text-slate-50">Business Web Application</h3>
              <p className="text-sm text-slate-400">Multi-page web apps with dynamic database &amp; CMS integration.</p>
              <ul className="space-y-2 pt-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" /> Next.js + TypeScript + Tailwind</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" /> Supabase / Appwrite / Firebase backend</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" /> Custom animations &amp; analytics</li>
              </ul>
            </div>
            <Link href="/contact" className="w-full py-3 rounded-xl bg-accent-cyan text-ocean-bg text-center text-xs font-bold uppercase tracking-wider hover:bg-accent-teal transition-colors">
              Start Project
            </Link>
          </div>

          <div className="rounded-2xl glass border border-white/10 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-accent-violet">Custom</span>
              <h3 className="text-xl font-bold text-slate-50">Full-Stack Platform</h3>
              <p className="text-sm text-slate-400">Tailored SaaS, booking systems, dashboards, and API integrations.</p>
              <ul className="space-y-2 pt-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" /> Authentication &amp; role security</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" /> Payment &amp; third-party APIs</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent-teal shrink-0" /> Ongoing support &amp; optimization</li>
              </ul>
            </div>
            <Link href="/contact" className="w-full py-3 rounded-xl bg-ocean-surface border border-white/10 text-center text-xs font-bold uppercase tracking-wider text-slate-100 hover:border-accent-cyan transition-colors">
              Discuss Scope
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-50">Delivery Process</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {processSteps.map((step) => (
            <div key={step} className="rounded-xl bg-ocean-surface border border-slate-800 p-4 text-center text-xs font-semibold text-slate-200">
              {step}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

