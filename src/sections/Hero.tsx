import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDownRight,
  Code2,
  Compass,
  Database,
  Github,
  Hand,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Server,
  Sparkles,
} from 'lucide-react';
import type { Application as SplineApplication } from '@splinetool/runtime';
import { PROFILE } from '../data/profile';
import { MOTION_EASE } from '../components/motion/constants';
import { MagneticWrap } from '../components/ui/MagneticWrap';
import { SplineRobotCanvas } from '../components/three/SplineRobotCanvas';
import {
  preloadSplineAssets,
  type SceneLoadStatus,
  type SceneRenderStatus,
  type SplineCanvasDiagnostics,
} from '../components/three/splineUtils';
import { useDeviceOrientationRobot } from '../hooks/useDeviceOrientationRobot';

const RobotDebugPanel = lazy(() =>
  import('../components/debug/RobotDebugPanel').then((m) => ({ default: m.RobotDebugPanel }))
);

const SPLINE_SCENE_PATH = `${import.meta.env.BASE_URL}scenes/nexbot.splinecode`;
const SPLINE_WASM_PATH = `${import.meta.env.BASE_URL}wasm`;
const MAX_RECOVERY_ATTEMPTS = 1;

const isDebugQueryEnabled = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    return new URLSearchParams(window.location.search).get('debug') === 'true';
  } catch {
    return false;
  }
};

const supportsWebGL = (): boolean => {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
};

// Start fetching the Spline runtime, scene binary, and WASM decoder immediately on module load
if (typeof window !== 'undefined' && supportsWebGL()) {
  preloadSplineAssets(SPLINE_SCENE_PATH, SPLINE_WASM_PATH);
}

const HeroStaticFallback: React.FC = () => (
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
          <span className="h-2 w-2 rounded-full bg-domain-emerald" />
          Active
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
  const [shouldLoad3D, setShouldLoad3D] = useState(
    () => typeof window !== 'undefined' && supportsWebGL()
  );
  const [sceneLoadStatus, setSceneLoadStatus] = useState<SceneLoadStatus>('idle');
  const [sceneRenderStatus, setSceneRenderStatus] = useState<SceneRenderStatus>('idle');
  const [isRobotLoaded, setIsRobotLoaded] = useState(false);
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  const [recoveryAttempt, setRecoveryAttempt] = useState(0);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState(false);
  const [isTabletViewport, setIsTabletViewport] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isTouchOrbitActive, setIsTouchOrbitActive] = useState(false);
  const [debugEnabled] = useState<boolean>(isDebugQueryEnabled);
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const splineAppRef = useRef<SplineApplication | null>(null);
  const canvasDiagnosticsRef = useRef<(() => SplineCanvasDiagnostics) | null>(null);
  const recoveryTimerRef = useRef<number | null>(null);
  const contextLossTimerRef = useRef<number | null>(null);
  const tapStartRef = useRef<{ x: number; y: number } | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const decorParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const cardBackendY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isDesktopViewport ? -14 : -5]
  );
  const cardFrontendY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isDesktopViewport ? -22 : -7]
  );
  const cardDatabaseY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isDesktopViewport ? -10 : -4]
  );

  // Shared motion controller: desktop mouse, mobile gyroscope, or touch/idle fallback
  const useOrientationController = isTouchDevice;
  const {
    permissionStatus,
    requiresPermission,
    requestMotionPermission,
    recalibrate,
    handlePointerMove,
    handlePointerLeave,
    motionX,
    motionY,
    getDiagnosticsSnapshot,
  } = useDeviceOrientationRobot({
    enabled: useOrientationController,
    isHeroVisible,
    prefersReducedMotion: !!prefersReducedMotion,
    splineAppRef,
    isRobotLoaded,
  });

  // Scale parallax amplitude by viewport size so mobile stays subtle without edge exposure
  const depthScale = isDesktopViewport ? 1 : isTabletViewport ? 0.9 : 0.78;

  // Multi-layer depth parallax derived from the single shared normalized motion controller:
  // 1) Distant background (grain texture): 3-5px
  const distantBgX = useTransform(motionX, (v) => -v * 4 * depthScale);
  const distantBgY = useTransform(motionY, (v) => -v * 3 * depthScale);
  // 2) Background grids & patterns: 5-8px
  const gridBgX = useTransform(motionX, (v) => -v * 6.5 * depthScale);
  const gridBgY = useTransform(motionY, (v) => -v * 5.5 * depthScale);
  const stagePatternX = useTransform(motionX, (v) => -v * 7.5 * depthScale);
  const stagePatternY = useTransform(motionY, (v) => -v * 6 * depthScale);
  // 3) Ambient gradient & lighting: 6-10px
  const ambientBgX = useTransform(motionX, (v) => -v * 8.5 * depthScale);
  const ambientBgY = useTransform(motionY, (v) => -v * 7.5 * depthScale);
  const stageGlowX = useTransform(motionX, (v) => -v * 9.5 * depthScale);
  const stageGlowY = useTransform(motionY, (v) => -v * 8 * depthScale);
  // 4) Recessed hero stage container 3D rotation: 1-2 degrees
  const stageRotateY = useTransform(motionX, (v) => v * 1.6 * depthScale);
  const stageRotateX = useTransform(motionY, (v) => -v * 1.3 * depthScale);
  // 5) Floating & foreground decorative skill cards (closer = stronger, same-direction depth):
  //    Frontend (mid floating): 8-15px | Backend & Database (foreground): 12-20px
  const cardBackendX = useTransform(motionX, (v) => v * 13 * depthScale);
  const cardBackendParallaxY = useTransform(motionY, (v) => v * 10 * depthScale);
  const cardFrontendX = useTransform(motionX, (v) => v * 10 * depthScale);
  const cardFrontendParallaxY = useTransform(motionY, (v) => v * 8 * depthScale);
  const cardDatabaseX = useTransform(motionX, (v) => v * 16 * depthScale);
  const cardDatabaseParallaxY = useTransform(motionY, (v) => v * 12 * depthScale);

  useEffect(() => {
    const touchMq = window.matchMedia('(hover: none), (pointer: coarse)');
    const tabletMq = window.matchMedia('(min-width: 640px)');
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const update = () => {
      setIsTouchDevice(touchMq.matches);
      setIsTabletViewport(tabletMq.matches);
      setIsDesktopViewport(desktopMq.matches);
    };
    update();
    touchMq.addEventListener('change', update);
    tabletMq.addEventListener('change', update);
    desktopMq.addEventListener('change', update);
    return () => {
      touchMq.removeEventListener('change', update);
      tabletMq.removeEventListener('change', update);
      desktopMq.removeEventListener('change', update);
    };
  }, []);

  // Load interactive 3D robot across mobile, tablet, and desktop when WebGL is supported
  useEffect(() => {
    if (!supportsWebGL()) {
      setHasLoadFailed(true);
      return;
    }

    if (!shouldLoad3D) {
      setShouldLoad3D(true);
    }
  }, [shouldLoad3D]);

  // Graceful timeout safeguard if Spline fails or stalls on mobile networks
  useEffect(() => {
    if (!shouldLoad3D || isRobotLoaded || hasLoadFailed) return;
    const timeout = window.setTimeout(() => {
      setHasLoadFailed(true);
    }, 25000);
    return () => window.clearTimeout(timeout);
  }, [shouldLoad3D, isRobotLoaded, hasLoadFailed, recoveryAttempt]);

  useEffect(() => {
    return () => {
      if (recoveryTimerRef.current !== null) {
        window.clearTimeout(recoveryTimerRef.current);
      }
      if (contextLossTimerRef.current !== null) {
        window.clearTimeout(contextLossTimerRef.current);
      }
    };
  }, []);

  // Track Hero viewport visibility to pause Spline & orientation RAF loops off-screen
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Release touch orbit lock automatically when scrolling away or tapping outside the stage
  useEffect(() => {
    if (!isTouchOrbitActive) return;

    const handleOutsidePointerDown = (e: PointerEvent) => {
      if (stageRef.current && !stageRef.current.contains(e.target as Node)) {
        setIsTouchOrbitActive(false);
      }
    };

    window.addEventListener('pointerdown', handleOutsidePointerDown);

    const el = heroRef.current;
    let observer: IntersectionObserver | null = null;
    if (el) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            setIsTouchOrbitActive(false);
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
    }

    return () => {
      window.removeEventListener('pointerdown', handleOutsidePointerDown);
      observer?.disconnect();
    };
  }, [isTouchOrbitActive]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || useOrientationController || !heroRef.current) {
      return;
    }
    handlePointerMove(
      e.clientX,
      e.clientY,
      heroRef.current.getBoundingClientRect(),
      e.pointerType
    );
  };

  const handleHeroPointerLeave = () => {
    if (!useOrientationController) {
      handlePointerLeave();
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !useOrientationController || !stageRef.current) {
      return;
    }
    handlePointerMove(
      e.clientX,
      e.clientY,
      stageRef.current.getBoundingClientRect(),
      e.pointerType
    );
  };

  const handleSplineLoad = useCallback((app: SplineApplication) => {
    if (recoveryTimerRef.current !== null) {
      window.clearTimeout(recoveryTimerRef.current);
      recoveryTimerRef.current = null;
    }
    if (contextLossTimerRef.current !== null) {
      window.clearTimeout(contextLossTimerRef.current);
      contextLossTimerRef.current = null;
    }
    splineAppRef.current = app;
    setHasLoadFailed(false);
    setIsRobotLoaded(true);
  }, []);

  const handleSplineError = useCallback(() => {
    splineAppRef.current = null;
    setIsRobotLoaded(false);
    if (recoveryAttempt < MAX_RECOVERY_ATTEMPTS && supportsWebGL()) {
      if (recoveryTimerRef.current !== null) {
        window.clearTimeout(recoveryTimerRef.current);
      }
      recoveryTimerRef.current = window.setTimeout(() => {
        recoveryTimerRef.current = null;
        setRecoveryAttempt((prev) => prev + 1);
      }, 650);
      return;
    }
    setHasLoadFailed(true);
  }, [recoveryAttempt]);

  const handleWebGLContextLost = useCallback(() => {
    if (contextLossTimerRef.current !== null) {
      window.clearTimeout(contextLossTimerRef.current);
    }
    // Wait for browser context restoration before attempting recovery or fallback
    contextLossTimerRef.current = window.setTimeout(() => {
      contextLossTimerRef.current = null;
      if (recoveryAttempt < MAX_RECOVERY_ATTEMPTS && supportsWebGL()) {
        setIsRobotLoaded(false);
        setRecoveryAttempt((prev) => prev + 1);
      } else {
        setHasLoadFailed(true);
      }
    }, 3000);
  }, [recoveryAttempt]);

  const handleWebGLContextRestored = useCallback(() => {
    if (contextLossTimerRef.current !== null) {
      window.clearTimeout(contextLossTimerRef.current);
      contextLossTimerRef.current = null;
    }
  }, []);

  const handleTouchGuardDown = (e: React.PointerEvent<HTMLDivElement>) => {
    tapStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleTouchGuardUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = tapStartRef.current;
    tapStartRef.current = null;
    if (!start) return;
    const dx = Math.abs(e.clientX - start.x);
    const dy = Math.abs(e.clientY - start.y);
    // Activate direct 3D interaction on tap without hijacking vertical scroll swipes
    if (dx < 10 && dy < 10) {
      setIsTouchOrbitActive(true);
    }
  };

  const itemMotion = (delay: number) => {
    if (prefersReducedMotion) return {};
    return {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.45,
        delay,
        ease: MOTION_EASE,
      },
    };
  };

  const TextBlock = prefersReducedMotion ? 'div' : motion.div;
  const allowIframePointer = isRobotLoaded && (!isTouchDevice || isTouchOrbitActive);

  const skillCards = [
    {
      id: 'backend',
      title: 'Backend Engineering',
      stack: 'Go · Node.js',
      Icon: Server,
      iconBg: 'bg-accent/12 text-accent border-accent/25',
      hoverBorder: 'hover:border-accent/55',
      floatClass: 'hero-float-a',
      positionClass: 'left-1 top-1 sm:left-1 sm:top-3 lg:-left-6 lg:top-8',
      scrollY: cardBackendY,
      px: cardBackendX,
      py: cardBackendParallaxY,
    },
    {
      id: 'frontend',
      title: 'Frontend Engineering',
      stack: 'React · TypeScript',
      Icon: Code2,
      iconBg: 'bg-domain-sky/12 text-domain-sky border-domain-sky/25',
      hoverBorder: 'hover:border-domain-sky/55',
      floatClass: 'hero-float-b',
      positionClass: 'right-1 top-[14%] sm:right-1 sm:top-[18%] lg:-right-5 lg:top-[35%]',
      scrollY: cardFrontendY,
      px: cardFrontendX,
      py: cardFrontendParallaxY,
    },
    {
      id: 'database',
      title: 'Database Engineering',
      stack: 'PostgreSQL · Redis',
      Icon: Database,
      iconBg: 'bg-domain-indigo/12 text-domain-indigo border-domain-indigo/25',
      hoverBorder: 'hover:border-domain-indigo/55',
      floatClass: 'hero-float-c',
      positionClass:
        'right-2 bottom-2.5 sm:right-3 sm:bottom-3.5 lg:left-[-1.25rem] lg:right-auto lg:bottom-16',
      scrollY: cardDatabaseY,
      px: cardDatabaseX,
      py: cardDatabaseParallaxY,
    },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative overflow-x-clip border-b border-line pb-12 pt-[calc(4.75rem+env(safe-area-inset-top,0px))] sm:pb-20 sm:pt-28 lg:pb-28 lg:pt-36"
    >

      {/* Overscanned background container prevents exposed edges during multi-layer parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        {/* Background grid pattern (5-8px depth layer) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: gridBgX, y: gridBgY }}
          className="blueprint-grid absolute -inset-5 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_30%,#000_45%,transparent_100%)]"
        />
        {/* Distant grain texture (3-5px depth layer) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: distantBgX, y: distantBgY }}
          className="grain-overlay absolute -inset-4 opacity-[0.03] dark:opacity-[0.04]"
        />
        {/* Ambient gradient & lighting (6-10px depth layer + scroll parallax) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: decorParallaxY }}
          className="absolute inset-x-0 top-0 h-[540px] opacity-70 dark:opacity-50"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? {
                    background:
                      'radial-gradient(ellipse 68% 54% at 68% 22%, rgb(var(--accent-primary) / 0.14), transparent 68%), radial-gradient(ellipse 46% 42% at 20% 18%, rgb(var(--domain-sky) / 0.09), transparent 65%)',
                  }
                : {
                    x: ambientBgX,
                    y: ambientBgY,
                    background:
                      'radial-gradient(ellipse 68% 54% at 68% 22%, rgb(var(--accent-primary) / 0.14), transparent 68%), radial-gradient(ellipse 46% 42% at 20% 18%, rgb(var(--domain-sky) / 0.09), transparent 65%)',
                  }
            }
            className="absolute -inset-5"
          />
        </motion.div>
      </div>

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

              <a
                href="#contact"
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-line-strong bg-surface px-2.5 py-2.5 text-[12px] font-medium text-ink transition-all duration-200 active:scale-[0.98] hover:border-accent/55 hover:bg-surface-secondary min-[375px]:px-3.5 min-[375px]:text-[13px] sm:w-auto sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
              >
                <Mail
                  className="h-3.5 w-3.5 shrink-0 text-accent transition-transform duration-200 group-hover:scale-105 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <span>Get in Touch</span>
              </a>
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

          {/* Right Column: Interactive 3D Robot Breakout + Floating Skill Cards */}
          <div className="lg:col-span-5">
            <div
              ref={stageRef}
              onPointerMove={handleStagePointerMove}
              className="relative mx-auto h-[310px] w-full max-w-[340px] sm:h-[370px] sm:max-w-[430px] lg:h-[460px] lg:max-w-none"
            >
              {shouldLoad3D && !hasLoadFailed ? (
                <div className="relative h-full w-full">
                  {/* Subtle Dark Mode Ambient Aura behind upper breakout silhouette (ambient depth) */}
                  <motion.div
                    aria-hidden="true"
                    style={prefersReducedMotion ? undefined : { x: stageGlowX, y: stageGlowY }}
                    className="pointer-events-none absolute -inset-x-4 -top-10 bottom-2 z-0 sm:-inset-x-6 sm:-top-10"
                  >
                    <div
                      className="h-full w-full opacity-0 transition-opacity duration-300 dark:opacity-100"
                      style={{
                        background:
                          'radial-gradient(ellipse 68% 64% at 50% 38%, rgba(45, 212, 191, 0.22), rgba(148, 163, 184, 0.16) 44%, transparent 76%)',
                      }}
                    />
                  </motion.div>

                  {/* Layer 1 (Back): Recessed Studio Frame with 1-2deg 3D container tilt & multi-depth backdrop */}
                  <motion.div
                    aria-hidden="true"
                    style={
                      prefersReducedMotion
                        ? undefined
                        : {
                            rotateX: stageRotateX,
                            rotateY: stageRotateY,
                            transformPerspective: 1000,
                          }
                    }
                    className={`absolute inset-x-3 bottom-0 top-10 z-10 overflow-hidden rounded-2xl border bg-gradient-to-b from-slate-100/95 to-slate-200/75 shadow-card transition-colors duration-300 dark:from-slate-800/90 dark:via-slate-800/95 dark:to-slate-900 sm:inset-x-4 sm:top-12 sm:rounded-3xl lg:inset-x-6 lg:top-14 ${
                      isTouchOrbitActive
                        ? 'border-accent/60 ring-1 ring-accent/25'
                        : 'border-line-strong/80'
                    }`}
                  >
                    {/* Pattern layer (5-8px) */}
                    <motion.div
                      style={prefersReducedMotion ? undefined : { x: stagePatternX, y: stagePatternY }}
                      className="pointer-events-none absolute -inset-5"
                    >
                      <div className="dot-matrix absolute inset-0 opacity-25 dark:opacity-20" />
                    </motion.div>
                    {/* Lighting layer (6-10px) */}
                    <motion.div
                      style={prefersReducedMotion ? undefined : { x: stageGlowX, y: stageGlowY }}
                      className="pointer-events-none absolute -inset-5"
                    >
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
                    </motion.div>

                    {/* Seamless studio silhouette placeholder until the first 3D frame renders */}
                    <div
                      className={`pointer-events-none absolute inset-0 flex items-end justify-center transition-opacity duration-300 ${
                        isRobotLoaded ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <svg
                        viewBox="0 0 220 240"
                        className="h-[88%] w-auto translate-y-2 text-slate-400/35 dark:text-slate-300/20"
                        fill="currentColor"
                      >
                        <rect x="64" y="34" width="92" height="68" rx="28" />
                        <rect x="78" y="52" width="64" height="30" rx="14" className="opacity-45" />
                        <rect x="96" y="102" width="28" height="14" rx="6" />
                        <path d="M52 146c0-20 16-34 36-34h44c20 0 36 14 36 34v78H52v-78z" />
                      </svg>
                    </div>
                  </motion.div>

                  {/* Layer 2 (Foreground Breakout): 3D Spline Canvas */}
                  <div
                    className={`pointer-events-none absolute -inset-x-2 -top-8 bottom-0 z-20 origin-center mix-blend-multiply [clip-path:inset(-160px_-80px_0px_-80px)] sm:-inset-x-4 sm:-top-10 lg:-inset-x-10 lg:-top-12 lg:overflow-hidden lg:rounded-b-3xl lg:[clip-path:none] ${
                      isTouchDevice && isTouchOrbitActive ? 'touch-none' : ''
                    }`}
                  >
                    <SplineRobotCanvas
                      sceneUrl={SPLINE_SCENE_PATH}
                      recoveryKey={recoveryAttempt}
                      interactive={allowIframePointer}
                      onLoad={handleSplineLoad}
                      onError={handleSplineError}
                      onLoadStatusChange={setSceneLoadStatus}
                      onRenderStatusChange={setSceneRenderStatus}
                      onContextLost={handleWebGLContextLost}
                      onContextRestored={handleWebGLContextRestored}
                      diagnosticsRef={canvasDiagnosticsRef}
                      className={`block h-full w-full origin-center outline-none scale-[1.32] translate-y-7 transition-opacity duration-300 sm:scale-[1.3] sm:translate-y-7 lg:scale-[1.28] lg:translate-y-6 ${
                        isRobotLoaded ? 'opacity-100' : 'opacity-0'
                      } ${allowIframePointer ? 'pointer-events-auto' : 'pointer-events-none'}`}
                    />
                  </div>

                  {/* Touch-safe tap-to-interact layer on mobile/tablet: vertical swipes scroll natively, tap activates direct 3D touch */}
                  {isTouchDevice && isRobotLoaded && !isTouchOrbitActive && (
                    <div
                      aria-hidden="true"
                      onPointerDown={handleTouchGuardDown}
                      onPointerUp={handleTouchGuardUp}
                      className="absolute inset-x-2 -top-4 bottom-12 z-20 touch-pan-y bg-transparent"
                    />
                  )}

                  {/* Layer 3 (Front Lip): Matches 3D container tilt while robot emerges in front */}
                  <motion.div
                    aria-hidden="true"
                    style={
                      prefersReducedMotion
                        ? undefined
                        : {
                            rotateX: stageRotateX,
                            rotateY: stageRotateY,
                            transformPerspective: 1000,
                          }
                    }
                    className="pointer-events-none absolute inset-x-3 bottom-0 z-30 h-5 rounded-b-2xl border-x border-b border-line-strong/85 bg-transparent sm:inset-x-4 sm:h-6 sm:rounded-b-3xl lg:inset-x-6 lg:h-7 lg:bg-gradient-to-t lg:from-slate-200/95 lg:via-slate-100/45 lg:to-transparent lg:dark:from-slate-900 lg:dark:via-slate-900/75 lg:dark:to-transparent"
                  />

                  {/* Asymmetric Floating Skill Cards positioned around the robot perimeter */}
                  {skillCards.map((card, index) => {
                    const CardIcon = card.Icon;

                    return (
                      <motion.div
                        key={card.id}
                        aria-hidden="true"
                        initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                        animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.15 + index * 0.06, ease: MOTION_EASE }}
                        style={prefersReducedMotion ? undefined : { y: card.scrollY }}
                        className={`absolute z-30 ${card.positionClass} ${
                          isTouchDevice ? 'pointer-events-none' : 'pointer-events-auto'
                        }`}
                      >
                        <motion.div
                          style={
                            prefersReducedMotion
                              ? undefined
                              : { x: card.px, y: card.py }
                          }
                        >
                          <div
                            className={`${card.floatClass} flex items-center gap-1.5 rounded-lg border border-line-strong/75 bg-surface-elevated/85 px-1.5 py-1 shadow-card backdrop-blur-md transition-all duration-300 sm:gap-2 sm:rounded-xl sm:px-2.5 sm:py-1.5 lg:gap-2.5 lg:rounded-2xl lg:px-3 lg:py-2 lg:hover:-translate-y-0.5 lg:hover:shadow-card-hover ${card.hoverBorder}`}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-md border sm:h-6 sm:w-6 sm:rounded-lg lg:h-7 lg:w-7 ${card.iconBg}`}
                            >
                              <CardIcon
                                className="h-2.5 w-2.5 sm:h-3 sm:w-3 lg:h-3.5 lg:w-3.5"
                                aria-hidden="true"
                              />
                            </span>
                            <div className="min-w-0 leading-tight">
                              <p className="whitespace-nowrap font-display text-[9px] font-semibold leading-[1.15] text-ink sm:text-[11px] lg:text-xs">
                                {card.title}
                              </p>
                              <p className="whitespace-nowrap font-mono text-[8px] leading-[1.15] text-ink-muted sm:text-[9px] lg:text-[10px]">
                                {card.stack}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    );
                  })}

                  {/* Scroll-safe Touch Interaction & iOS Motion Permission Controls positioned bottom-left */}
                  {isTouchDevice && isRobotLoaded ? (
                    <div className="absolute bottom-2.5 left-4 z-30 flex flex-col items-start gap-1.5 sm:bottom-3.5 sm:left-6">
                      {requiresPermission && permissionStatus === 'needs-permission' && (
                        <button
                          type="button"
                          onClick={() => void requestMotionPermission()}
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-accent/45 bg-surface-elevated/95 px-2.5 py-1 font-mono text-[10px] font-medium text-accent shadow-sm backdrop-blur-sm transition-colors active:scale-[0.98] hover:border-accent hover:bg-accent hover:text-white dark:hover:text-slate-950 sm:min-h-[36px] sm:px-3 sm:text-[11px]"
                        >
                          <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>Enable Motion</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setIsTouchOrbitActive((prev) => !prev)}
                        aria-pressed={isTouchOrbitActive}
                        className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium shadow-sm transition-colors sm:min-h-[36px] sm:px-3 sm:text-[11px] ${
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
                    </div>
                  ) : isRobotLoaded ? (
                    <span className="pointer-events-none absolute bottom-2.5 right-5 z-30 rounded-full border border-line-strong/80 bg-surface-elevated/90 px-3 py-1 font-mono text-[11px] font-medium text-ink-secondary shadow-sm backdrop-blur-sm sm:bottom-3.5 sm:right-7 lg:right-10">
                      Interactive 3D
                    </span>
                  ) : null}
                </div>
              ) : (
                <HeroStaticFallback />
              )}
            </div>
          </div>
        </div>
      </div>

      {debugEnabled && (
        <Suspense fallback={null}>
          <RobotDebugPanel
            introPhase="direct"
            shouldLoad3D={shouldLoad3D}
            isRobotLoaded={isRobotLoaded}
            hasLoadFailed={hasLoadFailed}
            isTouchDevice={isTouchDevice}
            isDesktopViewport={isDesktopViewport}
            isHeroVisible={isHeroVisible}
            prefersReducedMotion={!!prefersReducedMotion}
            getCanvasDiagnostics={() =>
              canvasDiagnosticsRef.current
                ? canvasDiagnosticsRef.current()
                : {
                    loadStatus: sceneLoadStatus,
                    renderStatus: sceneRenderStatus,
                    loadDurationMs: null,
                    lastError: null,
                    canvasCssWidth: 0,
                    canvasCssHeight: 0,
                    canvasBufferWidth: 0,
                    canvasBufferHeight: 0,
                    devicePixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
                    rendererPixelRatio: null,
                    webglVersion: supportsWebGL() ? 'supported' : 'unavailable',
                    webglRenderer: null,
                    webgpuAvailable: typeof navigator !== 'undefined' && 'gpu' in navigator,
                    contextLossCount: 0,
                    contextRestoredCount: 0,
                    recoveryAttempts: recoveryAttempt,
                  }
            }
            getOrientationDiagnostics={getDiagnosticsSnapshot}
            onRequestPermission={() => void requestMotionPermission()}
            onRecalibrate={recalibrate}
          />
        </Suspense>
      )}
    </section>
  );
};
