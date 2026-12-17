"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail, Code2, Globe } from "lucide-react";
import { useProfile, useSiteSettings } from "@/hooks/usePortfolio";

export const Footer: React.FC = () => {
  const { data: profile } = useProfile();
  const { data: settings } = useSiteSettings();

  const email =
    settings?.contact_email || profile?.email || "hrutiknaik30@gmail.com";
  const rawSocial = Object.entries(settings?.social_links ?? {}).filter(
    ([, url]) => typeof url === "string" && url.trim().length > 0,
  );
  const socialEntries =
    rawSocial.length > 0
      ? rawSocial
      : [
          ["github", "https://github.com/hrutikkumar30"],
          ["linkedin", "https://www.linkedin.com/in/n-t-hrutikkumar"],
          ["instagram", "https://www.instagram.com/hrutik_nt/"],
        ];
  const isAvailable =
    (settings?.availability_status ||
      profile?.availability_status ||
      "available") === "available";

  return (
    <footer className="bg-ocean-secondary border-t border-slate-800/80 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-4">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-slate-50 inline-block"
            >
              HRUTIK<span className="text-accent-cyan">KUMAR</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Designed and developed with passion, creativity and modern web
              technologies. Building responsive, accessible, and high-performing
              digital products.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-ocean-surface border border-slate-800 text-slate-200">
              <span
                className={`w-2 h-2 rounded-full ${isAvailable ? "bg-accent-teal" : "bg-amber-400"}`}
              />
              {isAvailable
                ? "Available for freelance & full-time roles"
                : "Limited availability"}
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-5">
              {socialEntries.map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={platform}
                  title={platform}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-ocean-surface border border-slate-800 hover:border-accent-cyan/50 hover:text-accent-cyan transition-colors text-xs capitalize"
                >
                  {platform.toLowerCase().includes("git") ? (
                    <Code2 className="w-3.5 h-3.5" />
                  ) : (
                    <Globe className="w-3.5 h-3.5" />
                  )}
                  {platform}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-accent-cyan transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-accent-cyan transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-accent-cyan transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/experience"
                  className="hover:text-accent-cyan transition-colors"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/certifications"
                  className="hover:text-accent-cyan transition-colors"
                >
                  Certifications
                </Link>
              </li>
              <li>
                <Link
                  href="/education"
                  className="hover:text-accent-cyan transition-colors"
                >
                  Education
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Services & Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/freelance"
                  className="hover:text-accent-cyan transition-colors"
                >
                  Freelance Services
                </Link>
              </li>
              <li>
                <Link
                  href="/skills"
                  className="hover:text-accent-cyan transition-colors"
                >
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-accent-cyan transition-colors"
                >
                  Hire Me / Contact
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent-cyan transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Elaries Digital Studio — N T
            Hrutikkumar. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="p-2 rounded-lg bg-ocean-surface border border-slate-800 text-slate-300 hover:text-accent-cyan transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
