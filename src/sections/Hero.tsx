import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Github, Hand, Linkedin, Lock, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MOTION_EASE } from '../components/motion/constants';
import { MagneticWrap } from '../components/ui/MagneticWrap';
import { ResumeButton } from '../components/ui/ResumeButton';

const SPLINE_ROBOT_URL =
  'https://my.spline.design/nexbotrobotcharacterconcept-dnFogdApoL9C6M2nMe8in78Z/';

const supportsWebGL = (): boolean => {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
};

const HeroStaticFallback: React.FC<{ isLoading?: boolean }> = ({ isLoading = false }) => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface-secondary/75 p-5 sm:rounded-3xl sm:p-8">
    <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-70" />
    <div
      className="pointer-events-none absolute inset-0 opacity-50 dark:opacity-35"
      style={{
        backgroundImage:
          'radial-gradient(circle at 30% 30%, rgb(var(--accent-primary) / 0.18), transparent 62%)',
      }}
    />
    <div className="relative z-10 w-full max-w-sm space-y-3.5 sm:space-y-4">
      <div className="flex items-center justify-between border-b border-line pb-2.5 sm:pb-3">
        <span className="font-mono text-[11px] font-medium text-accent sm:text-xs">
          SYSTEM // ARCHITECTURE
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted sm:text-xs">
          <span
            className={`h-2 w-2 rounded-full ${
              isLoading ? 'bg-domain-amber motion-safe:animate-pulse' : 'bg-domain-emerald'
            }`}
          />
          {isLoading ? 'Loading 3D...' : 'Active'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 font-mono text-[11px] sm:gap-3 sm:text-xs">
        <div className="rounded-xl border border-line bg-surface p-3 shadow-sm sm:p-3.5">
          <p className="text-ink-muted">Frontend</p>
          <p className="mt-1 font-semibold text-ink">React · TS</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3 shadow-sm sm:p-3.5">
          <p className="text-ink-muted">Backend</p>
          <p className="mt-1 font-semibold text-ink">Node · Golang</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3 shadow-sm sm:p-3.5">
          <p className="text-ink-muted">Database</p>
          <p className="mt-1 font-semibold text-ink">PostgreSQL · Redis</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3 shadow-sm sm:p-3.5">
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
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isTouchOrbitActive, setIsTouchOrbitActive] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const decorParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const update = () => setIsTouchDevice(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Load interactive 3D robot across mobile, tablet, and desktop when WebGL is supported
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!supportsWebGL()) {
      setHasLoadFailed(true);
      return;
    }

    const isNarrow = window.matchMedia('(max-width: 1023px)').matches;
    const loadDelay = isNarrow ? 240 : 120;

    const timer = window.setTimeout(() => {
      setShouldLoad3D(true);
    }, loadDelay);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  // Graceful timeout safeguard if Spline fails or stalls on mobile networks
  useEffect(() => {
    if (!shouldLoad3D || isRobotLoaded) return;
    const timeout = window.setTimeout(() => {
      setHasLoadFailed(true);
    }, 10000);
    return () => window.clearTimeout(timeout);
  }, [shouldLoad3D, isRobotLoaded]);

  // Release touch orbit lock automatically when scrolling away from Hero
  useEffect(() => {
    if (!isTouchOrbitActive || !heroRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setIsTouchOrbitActive(false);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, [isTouchOrbitActive]);

  const itemMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.44, delay, ease: MOTION_EASE },
        };

  const TextBlock = prefersReducedMotion ? 'div' : motion.div;
  const allowIframePointer = isRobotLoaded && (!isTouchDevice || isTouchOrbitActive);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className="relative overflow-x-clip border-b border-line pb-12 pt-[calc(4.75rem+env(safe-area-inset-top,0px))] sm:pb-20 sm:pt-28 lg:pb-28 lg:pt-36"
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
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] opacity-70 dark:opacity-50"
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
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Developer Identity & Actions */}
          <div className="lg:col-span-7">
            <TextBlock
              {...itemMotion(0)}
              className="mb-4 flex flex-wrap items-center gap-2.5 sm:mb-5 sm:gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-domain-emerald opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-domain-emerald" />
                </span>
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted sm:text-sm">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {PROFILE.shortLocation}
              </span>
            </TextBlock>

            <TextBlock {...itemMotion(0.05)}>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm sm:tracking-[0.22em]">
                {PROFILE.heroIntro}
              </p>
            </TextBlock>

            <TextBlock {...itemMotion(0.1)}>
              <h1 className="mt-2.5 font-display text-[clamp(2.15rem,1.6rem+2.8vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-ink sm:mt-3">
                {PROFILE.name}
              </h1>
            </TextBlock>

            <TextBlock {...itemMotion(0.15)}>
              <p className="mt-2.5 font-display text-lg font-semibold text-ink-secondary sm:mt-3 sm:text-2xl">
                {PROFILE.title}
              </p>
            </TextBlock>

            <TextBlock {...itemMotion(0.2)}>
              <p className="mt-3 flex items-start gap-2 text-sm font-medium text-accent sm:mt-4 sm:items-center sm:text-lg">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
                <span>{PROFILE.tagline}</span>
              </p>
            </TextBlock>

            <TextBlock {...itemMotion(0.25)}>
              <p className="mt-3.5 max-w-2xl text-[0.95rem] leading-relaxed text-ink-secondary sm:mt-4 sm:text-lg">
                {PROFILE.heroDescription}
              </p>
            </TextBlock>

            {/* Primary Actions — equal-width single row on mobile, inline flex on desktop */}
            <TextBlock
              {...itemMotion(0.3)}
              className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <MagneticWrap className="w-full sm:w-auto">
                <a
                  href="#projects"
                  className="group inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-accent px-2.5 py-2.5 text-[12px] font-medium text-white shadow-sm transition-all duration-200 active:scale-[0.98] hover:bg-accent-hover hover:shadow-card dark:text-slate-950 min-[375px]:px-3.5 min-[375px]:text-[13px] sm:w-auto sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </a>
              </MagneticWrap>

              <ResumeButton
                variant="secondary"
                size="md"
                label="Download Resume"
                compactMobile
                className="w-full sm:w-auto"
              />
            </TextBlock>

            {/* Secondary Social / Contact Links — compact 3-up single row on mobile, full inline on sm+ */}
            <TextBlock
              {...itemMotion(0.35)}
              className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4 sm:pt-6"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-line/70 bg-surface/60 px-2 py-2 text-[12px] font-medium text-ink-secondary transition-all active:scale-[0.98] hover:border-line-strong hover:bg-surface hover:text-accent min-[375px]:text-[13px] sm:min-h-[40px] sm:justify-start sm:gap-2 sm:border-transparent sm:bg-transparent sm:px-2.5 sm:py-1.5 sm:text-sm"
              >
                <Github
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-line/70 bg-surface/60 px-2 py-2 text-[12px] font-medium text-ink-secondary transition-all active:scale-[0.98] hover:border-line-strong hover:bg-surface hover:text-accent min-[375px]:text-[13px] sm:min-h-[40px] sm:justify-start sm:gap-2 sm:border-transparent sm:bg-transparent sm:px-2.5 sm:py-1.5 sm:text-sm"
              >
                <Linkedin
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                title={PROFILE.email}
                className="group inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-line/70 bg-surface/60 px-2 py-2 text-[12px] font-medium text-ink-secondary transition-all active:scale-[0.98] hover:border-line-strong hover:bg-surface hover:text-accent min-[375px]:text-[13px] sm:min-h-[40px] sm:justify-start sm:gap-2 sm:border-transparent sm:bg-transparent sm:px-2.5 sm:py-1.5 sm:text-sm"
              >
                <Mail
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <span className="sm:hidden">Email</span>
                <span className="hidden sm:inline">{PROFILE.email}</span>
              </a>
            </TextBlock>
          </div>

          {/* Right Column: Interactive 3D Robot Breakout across Mobile, Tablet, and Desktop */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto h-[310px] w-full max-w-[340px] sm:h-[370px] sm:max-w-[430px] lg:h-[460px] lg:max-w-none">
              {shouldLoad3D && !hasLoadFailed ? (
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

                  {/* Subtle Dark Mode Ambient Aura behind upper breakout silhouette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-4 -top-10 bottom-2 z-0 opacity-0 transition-opacity duration-300 dark:opacity-100 sm:-inset-x-6 sm:-top-10"
                    style={{
                      background:
                        'radial-gradient(ellipse 68% 64% at 50% 38%, rgba(45, 212, 191, 0.22), rgba(148, 163, 184, 0.16) 44%, transparent 76%)',
                    }}
                  />

                  {/* Layer 1 (Back): Recessed Studio Frame */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 top-10 z-10 overflow-hidden rounded-2xl border border-line-strong/80 bg-gradient-to-b from-slate-100/95 to-slate-200/75 shadow-card transition-colors duration-300 dark:from-slate-800/90 dark:via-slate-800/95 dark:to-slate-900 sm:inset-x-4 sm:top-12 sm:rounded-3xl lg:inset-x-6 lg:top-14"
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
                          'radial-gradient(circle at 50% 42%, rgba(226, 232, 240, 0.44), rgba(45, 212, 191, 0.24) 40%, rgba(15, 23, 42, 0.6) 76%)',
                      }}
                    />
                  </div>

                  {/* Loading Preview inside the frame until Spline iframe finishes */}
                  {!isRobotLoaded && (
                    <div className="absolute inset-x-3 bottom-0 top-10 z-20 sm:inset-x-4 sm:top-12 lg:inset-x-6 lg:top-14">
                      <HeroStaticFallback isLoading />
                    </div>
                  )}

                  {/* Layer 2 (Foreground Breakout): bottom-only clipping on mobile/tablet keeps head, shoulders, arms & hands unclipped */}
                  <div
                    className={`pointer-events-none absolute -inset-x-2 -top-8 bottom-0 z-20 mix-blend-multiply [clip-path:inset(-120px_-80px_0px_-80px)] sm:-inset-x-4 sm:-top-10 lg:-inset-x-10 lg:-top-12 lg:overflow-hidden lg:rounded-b-3xl lg:[clip-path:none] ${
                      isTouchDevice && isTouchOrbitActive ? 'touch-none' : ''
                    }`}
                  >
                    <iframe
                      src={SPLINE_ROBOT_URL}
                      title="Interactive 3D Robot"
                      loading="eager"
                      onLoad={() => setIsRobotLoaded(true)}
                      onError={() => setHasLoadFailed(true)}
                      className={`h-full w-full origin-center border-0 scale-[1.32] translate-y-7 transition-opacity duration-500 sm:scale-[1.3] sm:translate-y-7 lg:scale-[1.28] lg:translate-y-6 ${
                        isRobotLoaded ? 'opacity-100' : 'opacity-0'
                      } ${allowIframePointer ? 'pointer-events-auto' : 'pointer-events-none'}`}
                      allow="autoplay; fullscreen"
                    />
                  </div>

                  {/* Layer 3 (Front Lip): Clean crisp border on mobile/tablet without bottom blur; preserves desktop lip */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 bottom-0 z-30 h-5 rounded-b-2xl border-x border-b border-line-strong/85 bg-transparent sm:inset-x-4 sm:h-6 sm:rounded-b-3xl lg:inset-x-6 lg:h-7 lg:bg-gradient-to-t lg:from-slate-200/95 lg:via-slate-100/45 lg:to-transparent lg:dark:from-slate-900 lg:dark:via-slate-900/75 lg:dark:to-transparent"
                  />

                  {/* Scroll-safe Touch Interaction Toggle positioned bottom-left on touch devices to avoid robot/Spline badge overlap */}
                  {isTouchDevice && isRobotLoaded ? (
                    <button
                      type="button"
                      onClick={() => setIsTouchOrbitActive((prev) => !prev)}
                      aria-pressed={isTouchOrbitActive}
                      className={`absolute bottom-2.5 left-5 z-30 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium shadow-sm transition-colors sm:bottom-3.5 sm:left-7 ${
                        isTouchOrbitActive
                          ? 'border-accent/50 bg-accent text-white dark:text-slate-950'
                          : 'border-line-strong/85 bg-surface-elevated/95 text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {isTouchOrbitActive ? (
                        <>
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Lock to Scroll</span>
                        </>
                      ) : (
                        <>
                          <Hand className="h-3 w-3 text-accent" aria-hidden="true" />
                          <span>Interact 3D</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="pointer-events-none absolute bottom-2.5 right-5 z-30 rounded-full border border-line-strong/80 bg-surface-elevated/90 px-3 py-1 font-mono text-[11px] font-medium text-ink-secondary shadow-sm backdrop-blur-sm sm:bottom-3.5 sm:right-7 lg:right-10">
                      Interactive 3D
                    </span>
                  )}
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
