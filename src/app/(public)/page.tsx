import Link from "next/link";
import { TestimonialsShowcase } from "@/components/sections/TestimonialsShowcase";
import Image from "next/image";
import {
  ArrowRight,
  ExternalLink,
  Download,
  Briefcase,
  Award,
  Code2,
  Sparkles,
} from "lucide-react";
import { serverPortfolio } from "@/services/serverPortfolio";
import { STATIC_SKILLS } from "@/data/skills";
import { SectionHeader } from "@/components/ui/SkeletonCard";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { SpinningBadge } from "@/components/animations/SpinningBadge";

export const revalidate = 60;

export default async function HomePage() {
  const [
    profile,
    projects,
    experience,
    services,
    testimonials,
    certifications,
  ] = await Promise.all([
    serverPortfolio.getProfile(),
    serverPortfolio.getProjects(),
    serverPortfolio.getExperience(),
    serverPortfolio.getFreelanceServices(),
    serverPortfolio.getTestimonials(),
    serverPortfolio.getCertifications(),
  ]);
  const skills = STATIC_SKILLS;

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);

  const stats = [
    profile?.years_of_experience != null && {
      label: "Years Experience",
      value: `${profile.years_of_experience}+`,
    },
    projects.length > 0 && {
      label: "Projects Completed",
      value: `${projects.length}`,
    },
    skills.length > 0 && {
      label: "Technologies Used",
      value: `${skills.length}`,
    },
    certifications.length > 0 && {
      label: "Certifications",
      value: `${certifications.length}`,
    },
  ].filter(Boolean) as Array<{ label: string; value: string }>;

  return (
    <div className="space-y-24 md:space-y-32 pb-24">
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-12 md:pt-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ocean-surface border border-slate-800 text-xs font-medium text-accent-cyan">
              <Sparkles className="w-3.5 h-3.5" />
              {profile?.professional_title ||
                "Full-Stack Developer & Freelance Web Developer"}
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-50 leading-[0.95] uppercase">
              CRAFTING <br />
              <span className="bg-gradient-to-r from-accent-cyan to-accent-teal bg-clip-text text-transparent">
                DIGITAL
              </span>{" "}
              <br />
              EXCELLENCE
            </h1>

            <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
              {profile?.short_bio ||
                "Full-Stack Developer with 2+ years of professional experience. Focused on building high-performance, visually stunning web experiences."}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <SpinningBadge
                text="HIRE ME • LET'S COLLABORATE • "
                href="/contact"
              />
              {profile?.resume_url && (
                <a
                  href={profile.resume_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-slate-300 hover:text-accent-cyan text-sm font-medium transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Resume
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual
              profileImage={profile?.profile_image}
              fullName={profile?.full_name}
              yearsOfExperience={profile?.years_of_experience}
            />
          </div>
        </div>

        {stats.length > 0 && (
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-ocean-surface/70 border border-slate-800/80 p-5 text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-accent-cyan">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Production-focused web applications and interfaces built with modern full-stack architecture."
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cyan hover:text-accent-teal mb-10"
          >
            All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {displayProjects.length === 0 ? (
          <div className="rounded-2xl bg-ocean-surface/60 border border-slate-800 p-10 text-center text-slate-400">
            No published projects yet. Add projects from the Admin Dashboard.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProjects.map((project) => (
              <article
                key={project.id}
                className="group rounded-2xl bg-ocean-surface border border-slate-800/80 overflow-hidden hover:border-accent-cyan/40 transition-all flex flex-col"
              >
                {project.thumbnail && (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative block overflow-hidden aspect-video bg-ocean-elevated"
                  >
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-medium text-accent-cyan uppercase tracking-wider mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-slate-50 mb-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-accent-cyan transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-400 line-clamp-3 mb-4 flex-1">
                    {project.short_description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {(project.technologies || []).slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 text-[11px] rounded-md bg-ocean-elevated text-slate-300 border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs font-medium">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-accent-cyan hover:text-accent-teal"
                    >
                      Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <div className="flex items-center gap-3 text-slate-400">
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Source Code"
                        >
                          <Code2 className="w-4 h-4 hover:text-white" />
                        </a>
                      )}
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Live Preview"
                        >
                          <ExternalLink className="w-4 h-4 hover:text-white" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {services.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeader
              eyebrow="Freelance Services"
              title="How I Can Help"
              description="Custom websites, React applications, and UI implementation tailored to your goals."
            />
            <Link
              href="/freelance"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cyan hover:text-accent-teal mb-10"
            >
              Explore Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.slice(0, 3).map((service) => (
              <div
                key={service.id}
                className="rounded-2xl bg-ocean-surface border border-slate-800/80 p-6"
              >
                <Briefcase className="w-6 h-6 text-accent-teal mb-4" />
                <h3 className="text-lg font-bold text-slate-50 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {service.short_description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {(experience.length > 0 || skills.length > 0) && (
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 grid lg:grid-cols-2 gap-12">
          {experience.length > 0 && (
            <div>
              <SectionHeader eyebrow="Career" title="Experience" />
              <div className="space-y-4">
                {experience.slice(0, 3).map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-2xl bg-ocean-surface border border-slate-800/80 p-5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-bold text-slate-50">{exp.role}</h3>
                      <span className="text-xs text-accent-cyan">
                        {exp.employment_type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 mb-2">{exp.company}</p>
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                href="/experience"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cyan mt-5"
              >
                Full Timeline <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {skills.length > 0 && (
            <div>
              <SectionHeader eyebrow="Stack" title="Core Skills" />
              <div className="flex flex-wrap gap-2.5">
                {skills.slice(0, 18).map((skill) => (
                  <span
                    key={skill.id}
                    className="px-3.5 py-2 rounded-xl bg-ocean-surface border border-slate-800 text-sm text-slate-200"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
              <Link
                href="/skills"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cyan mt-6"
              >
                All Skills <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <SectionHeader eyebrow="Client Feedback" title="Testimonials" />
          <TestimonialsShowcase testimonials={testimonials} />
        </section>
      )}

      {certifications.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex items-end justify-between mb-8">
            <SectionHeader eyebrow="Credentials" title="Certifications" />
            <Link
              href="/certifications"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cyan mb-10"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certifications.slice(0, 3).map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl bg-ocean-surface border border-slate-800/80 p-5 flex items-start gap-3"
              >
                <Award className="w-5 h-5 text-accent-cyan shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-slate-50 text-sm">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="rounded-3xl bg-gradient-to-br from-ocean-surface to-ocean-elevated border border-slate-700/70 p-10 md:p-16 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-50">
            Have an idea? Let&apos;s turn it into something exceptional.
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Available for freelance projects, full-stack architecture, and
            full-time opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-xl bg-accent-cyan text-ocean-bg font-semibold text-sm hover:bg-accent-teal transition-colors"
            >
              Hire Me
            </Link>
            <Link
              href="/freelance"
              className="px-7 py-3.5 rounded-xl bg-ocean-bg border border-slate-700 text-slate-100 font-semibold text-sm hover:border-accent-cyan/60 transition-colors"
            >
              View Freelance Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
