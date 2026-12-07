import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { PROFILE } from '../../data/profile';
import { MonogramLogo } from '../ui/MonogramLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-line bg-surface-secondary/55 pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom,0px))] sm:py-12">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center md:gap-8">
          <div>
            <a
              href="#hero"
              aria-label="Suraj Ingale — Back to top"
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <MonogramLogo />
            </a>
            <p className="mt-2.5 text-sm font-medium text-ink-secondary">
              {PROFILE.title}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-muted">{PROFILE.footerQuote}</p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-3 gap-x-4 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-6"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[36px] items-center text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-all active:scale-95 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent sm:h-10 sm:w-10"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-all active:scale-95 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent sm:h-10 sm:w-10"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-all active:scale-95 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent sm:h-10 sm:w-10"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group ml-auto inline-flex h-11 items-center gap-1.5 rounded-xl border border-line bg-surface px-4 text-xs font-semibold text-ink-secondary transition-all active:scale-95 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent sm:ml-0 sm:h-10 sm:px-3.5"
            >
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-2 border-t border-line pt-5 text-xs text-ink-muted sm:mt-8 sm:flex-row sm:items-center sm:pt-6">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </span>
          <span className="font-mono text-[11px]">{PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
};
