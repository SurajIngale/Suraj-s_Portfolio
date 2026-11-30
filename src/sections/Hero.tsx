import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ResumeButton } from '../components/ui/ResumeButton';

const SPLINE_ROBOT_URL =
  'https://my.spline.design/nexbotrobotcharacterconcept-dnFogdApoL9C6M2nMe8in78Z/';

const HeroStaticFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-line bg-surface-secondary/70 p-8">
    <div
      className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
      style={{
        backgroundImage:
          'radial-gradient(circle at 30% 30%, rgb(var(--accent-primary) / 0.18), transparent 60%)',
      }}
    />
    <div className="relative z-10 w-full max-w-sm space-y-4">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <span className="font-mono text-xs text-accent">SYSTEM // ARCHITECTURE</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Active
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 font-mono text-xs">
        <div className="rounded-xl border border-line bg-surface p-3.5">
          <p className="text-ink-muted">Frontend</p>
          <p className="mt-1 font-semibold text-ink">React · TS</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3.5">
          <p className="text-ink-muted">Backend</p>
          <p className="mt-1 font-semibold text-ink">Node · Golang</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3.5">
          <p className="text-ink-muted">Database</p>
          <p className="mt-1 font-semibold text-ink">PostgreSQL · Redis</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3.5">
          <p className="text-ink-muted">Security</p>
          <p className="mt-1 font-semibold text-ink">JWT · RBAC</p>
        </div>
      </div>
    </div>
  </div>
);

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [isRobotLoaded, setIsRobotLoaded] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) return;

    const timer = window.setTimeout(() => {
      setShouldLoad3D(true);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  const Container = prefersReducedMotion ? 'div' : motion.div;

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative overflow-x-clip border-b border-line pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] opacity-60 dark:opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 65% 20%, rgb(var(--accent-primary) / 0.12), transparent 70%)',
        }}
      />

      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Developer Identity & Actions */}
          <Container
            {...(!prefersReducedMotion && {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
            })}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1 font-mono text-xs font-medium text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {PROFILE.shortLocation}
              </span>
            </div>

            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm">
              {PROFILE.heroIntro}
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-display text-xl font-semibold text-ink-secondary sm:text-2xl">
              {PROFILE.title}
            </p>

            <p className="mt-4 flex items-center gap-2 text-base font-medium text-accent sm:text-lg">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{PROFILE.tagline}</span>
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-accent-hover dark:text-slate-950 sm:text-base"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <ResumeButton variant="secondary" size="md" label="Download Resume" />
            </div>

            {/* Secondary Social / Contact Links */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-line pt-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </Container>

          {/* Right Column: Interactive 3D Robot Breakout (Desktop) / Clean Static Visual (Mobile & Fallback) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto h-[320px] w-full max-w-[460px] sm:h-[380px] lg:h-[460px] lg:max-w-none">
              {shouldLoad3D ? (
                <div className="relative h-full w-full">
                  {/* Subtle Dark Mode Ambient Aura behind breakout silhouette for contrast */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-4 -top-8 bottom-4 z-0 opacity-0 transition-opacity duration-300 dark:opacity-100"
                    style={{
                      background:
                        'radial-gradient(ellipse 62% 58% at 50% 42%, rgba(45, 212, 191, 0.2), rgba(148, 163, 184, 0.12) 48%, transparent 76%)',
                    }}
                  />

                  {/* Layer 1 (Back): Recessed Background Frame with theme-adaptive studio backdrop */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-0 top-12 z-10 overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-slate-100/95 to-slate-200/70 shadow-sm transition-colors duration-300 dark:from-slate-700/75 dark:via-slate-800/90 dark:to-slate-900/95 sm:inset-x-6 sm:top-14"
                  >
                    <div
                      className="absolute inset-0 opacity-80 transition-opacity duration-300 dark:opacity-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 40%, rgba(15, 118, 110, 0.16), transparent 72%)',
                      }}
                    />
                    <div
                      className="absolute inset-0 opacity-0 transition-opacity duration-300 dark:opacity-100"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 42%, rgba(45, 212, 191, 0.34), rgba(148, 163, 184, 0.28) 54%, transparent 80%)',
                      }}
                    />
                  </div>

                  {/* Loading Fallback inside the frame until iframe finishes */}
                  {!isRobotLoaded && (
                    <div className="absolute inset-x-4 bottom-0 top-12 z-20 sm:inset-x-6 sm:top-14">
                      <HeroStaticFallback />
                    </div>
                  )}

                  {/* Layer 2 (Foreground Breakout): mix-blend-multiply on the z-20 layer so white blends out against Layer 1 & page */}
                  <div className="pointer-events-none absolute -inset-x-6 -top-10 bottom-0 z-20 overflow-hidden rounded-b-3xl mix-blend-multiply sm:-inset-x-10 sm:-top-12">
                    <iframe
                      src={SPLINE_ROBOT_URL}
                      title="Interactive 3D Robot"
                      loading="lazy"
                      onLoad={() => setIsRobotLoaded(true)}
                      className={`pointer-events-auto h-full w-full origin-center border-0 scale-[1.28] translate-y-6 transition-opacity duration-500 ${
                        isRobotLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      allow="autoplay; fullscreen"
                    />
                  </div>

                  {/* Layer 3 (Front Lip): Bottom border depth lip so lower body tucks behind frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 bottom-0 z-30 h-6 rounded-b-3xl border-x border-b border-line bg-gradient-to-t from-slate-200/95 via-slate-100/40 to-transparent dark:from-slate-900 dark:via-slate-900/70 dark:to-transparent sm:inset-x-6"
                  />

                  <span className="pointer-events-none absolute bottom-3.5 right-8 z-30 rounded-full border border-line bg-surface/85 px-3 py-1 font-mono text-[11px] text-ink-secondary backdrop-blur-sm sm:right-10">
                    Interactive 3D
                  </span>
                </div>
              ) : (
                <HeroStaticFallback />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
