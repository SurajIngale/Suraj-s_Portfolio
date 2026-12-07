import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MOTION_EASE } from '../components/motion/constants';
import { MagneticWrap } from '../components/ui/MagneticWrap';
import { ResumeButton } from '../components/ui/ResumeButton';

const SPLINE_ROBOT_URL =
  'https://my.spline.design/nexbotrobotcharacterconcept-dnFogdApoL9C6M2nMe8in78Z/';

const HeroStaticFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-line bg-surface-secondary/75 p-6 sm:p-8">
    <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-70" />
    <div
      className="pointer-events-none absolute inset-0 opacity-50 dark:opacity-35"
      style={{
        backgroundImage:
          'radial-gradient(circle at 30% 30%, rgb(var(--accent-primary) / 0.18), transparent 62%)',
      }}
    />
    <div className="relative z-10 w-full max-w-sm space-y-4">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <span className="font-mono text-xs font-medium text-accent">SYSTEM // ARCHITECTURE</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
          <span className="h-2 w-2 rounded-full bg-domain-emerald" />
          Active
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 font-mono text-xs">
        <div className="rounded-xl border border-line bg-surface p-3.5 shadow-sm">
          <p className="text-ink-muted">Frontend</p>
          <p className="mt-1 font-semibold text-ink">React · TS</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3.5 shadow-sm">
          <p className="text-ink-muted">Backend</p>
          <p className="mt-1 font-semibold text-ink">Node · Golang</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3.5 shadow-sm">
          <p className="text-ink-muted">Database</p>
          <p className="mt-1 font-semibold text-ink">PostgreSQL · Redis</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3.5 shadow-sm">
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
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const decorParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) return;

    const timer = window.setTimeout(() => {
      setShouldLoad3D(true);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  const itemMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: MOTION_EASE },
        };

  const TextBlock = prefersReducedMotion ? 'div' : motion.div;

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className="relative overflow-x-clip border-b border-line pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Blueprint grid + grain + theme-aware ambient lighting */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_30%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none absolute inset-0 -z-20 opacity-[0.03] dark:opacity-[0.04]"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: decorParallaxY }}
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] opacity-70 dark:opacity-50"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(ellipse 68% 54% at 68% 22%, rgb(var(--accent-primary) / 0.14), transparent 68%), radial-gradient(ellipse 46% 42% at 20% 18%, rgb(var(--domain-sky) / 0.09), transparent 65%)',
          }}
        />
      </motion.div>

      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Developer Identity & Actions */}
          <div className="lg:col-span-7">
            <TextBlock {...itemMotion(0)} className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1 font-mono text-xs font-medium text-accent">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-domain-emerald opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-domain-emerald" />
                </span>
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {PROFILE.shortLocation}
              </span>
            </TextBlock>

            <TextBlock {...itemMotion(0.06)}>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent sm:text-sm">
                {PROFILE.heroIntro}
              </p>
            </TextBlock>

            <TextBlock {...itemMotion(0.12)}>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
                {PROFILE.name}
              </h1>
            </TextBlock>

            <TextBlock {...itemMotion(0.18)}>
              <p className="mt-3 font-display text-xl font-semibold text-ink-secondary sm:text-2xl">
                {PROFILE.title}
              </p>
            </TextBlock>

            <TextBlock {...itemMotion(0.24)}>
              <p className="mt-4 flex items-center gap-2 text-base font-medium text-accent sm:text-lg">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{PROFILE.tagline}</span>
              </p>
            </TextBlock>

            <TextBlock {...itemMotion(0.3)}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {PROFILE.heroDescription}
              </p>
            </TextBlock>

            {/* Primary Actions */}
            <TextBlock {...itemMotion(0.36)} className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticWrap>
                <a
                  href="#projects"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-hover hover:shadow-card dark:text-slate-950 sm:text-base"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </MagneticWrap>

              <ResumeButton variant="secondary" size="md" label="Download Resume" />
            </TextBlock>

            {/* Secondary Social / Contact Links */}
            <TextBlock
              {...itemMotion(0.42)}
              className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6 sm:gap-4"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-transparent px-2.5 py-1.5 text-sm font-medium text-ink-secondary transition-all hover:border-line hover:bg-surface hover:text-accent"
              >
                <Github
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-transparent px-2.5 py-1.5 text-sm font-medium text-ink-secondary transition-all hover:border-line hover:bg-surface hover:text-accent"
              >
                <Linkedin
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-transparent px-2.5 py-1.5 text-sm font-medium text-ink-secondary transition-all hover:border-line hover:bg-surface hover:text-accent"
              >
                <Mail
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>{PROFILE.email}</span>
              </a>
            </TextBlock>
          </div>

          {/* Right Column: Interactive 3D Robot Breakout (Desktop) / Clean Static Visual (Mobile & Fallback) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto h-[320px] w-full max-w-[460px] sm:h-[380px] lg:h-[460px] lg:max-w-none">
              {shouldLoad3D ? (
                <div className="relative h-full w-full">
                  {/* Minimal floating technology labels on spacious desktop */}
                  <div
                    aria-hidden="true"
                    className="hero-float pointer-events-none absolute -left-3 top-20 z-30 hidden rounded-lg border border-line-strong/80 bg-surface-elevated/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink shadow-card backdrop-blur-md xl:inline-flex xl:items-center xl:gap-1.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    TypeScript · React
                  </div>
                  <div
                    aria-hidden="true"
                    className="hero-float-delayed pointer-events-none absolute -right-2 top-36 z-30 hidden rounded-lg border border-line-strong/80 bg-surface-elevated/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink shadow-card backdrop-blur-md xl:inline-flex xl:items-center xl:gap-1.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-domain-sky" />
                    Golang · PostgreSQL
                  </div>

                  {/* Subtle Dark Mode Ambient Aura behind breakout silhouette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-6 -top-10 bottom-2 z-0 opacity-0 transition-opacity duration-300 dark:opacity-100"
                    style={{
                      background:
                        'radial-gradient(ellipse 65% 60% at 50% 42%, rgba(45, 212, 191, 0.22), rgba(56, 189, 248, 0.1) 46%, transparent 76%)',
                    }}
                  />

                  {/* Layer 1 (Back): Recessed Studio Frame — luminous center studio key-light in dark mode keeps multiply-blended robot crisp */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-0 top-12 z-10 overflow-hidden rounded-3xl border border-line-strong/70 bg-gradient-to-b from-slate-100/95 to-slate-200/75 shadow-card transition-colors duration-300 dark:from-slate-800/90 dark:via-slate-800/95 dark:to-slate-900 sm:inset-x-6 sm:top-14"
                  >
                    <div className="dot-matrix pointer-events-none absolute inset-0 opacity-25 dark:opacity-20" />
                    {/* Light mode studio glow */}
                    <div
                      className="absolute inset-0 opacity-85 transition-opacity duration-300 dark:opacity-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 40%, rgba(15, 118, 110, 0.14), transparent 72%)',
                      }}
                    />
                    {/* Dark mode calibrated studio spotlight to preserve multiply robot contrast */}
                    <div
                      className="absolute inset-0 opacity-0 transition-opacity duration-300 dark:opacity-100"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 42%, rgba(226, 232, 240, 0.42), rgba(45, 212, 191, 0.24) 40%, rgba(15, 23, 42, 0.6) 76%)',
                      }}
                    />
                  </div>

                  {/* Loading Fallback inside the frame until iframe finishes */}
                  {!isRobotLoaded && (
                    <div className="absolute inset-x-4 bottom-0 top-12 z-20 sm:inset-x-6 sm:top-14">
                      <HeroStaticFallback />
                    </div>
                  )}

                  {/* Layer 2 (Foreground Breakout): mix-blend-multiply keys out Spline light backdrop */}
                  <div className="pointer-events-none absolute -inset-x-6 -top-10 bottom-0 z-20 overflow-hidden rounded-b-3xl mix-blend-multiply sm:-inset-x-10 sm:-top-12">
                    <iframe
                      src={SPLINE_ROBOT_URL}
                      title="Interactive 3D Robot"
                      loading="lazy"
                      onLoad={() => setIsRobotLoaded(true)}
                      className={`h-full w-full origin-center border-0 scale-[1.28] translate-y-6 transition-opacity duration-500 ${
                        isRobotLoaded
                          ? 'pointer-events-auto opacity-100'
                          : 'pointer-events-none opacity-0'
                      }`}
                      allow="autoplay; fullscreen"
                    />
                  </div>

                  {/* Layer 3 (Front Lip): Bottom border depth lip so lower body tucks behind frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 bottom-0 z-30 h-7 rounded-b-3xl border-x border-b border-line-strong/80 bg-gradient-to-t from-slate-200/95 via-slate-100/45 to-transparent dark:from-slate-900 dark:via-slate-900/75 dark:to-transparent sm:inset-x-6"
                  />

                  <span className="pointer-events-none absolute bottom-3.5 right-8 z-30 rounded-full border border-line-strong/80 bg-surface-elevated/90 px-3 py-1 font-mono text-[11px] font-medium text-ink-secondary shadow-sm backdrop-blur-sm sm:right-10">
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
