import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { WORKFLOW_PHASES } from '../data/skills';
import { Theme } from '../types';
import { SectionHeader } from '../components/ui/SectionHeader';

const ThreeDWave = lazy(() =>
  import('../components/three/ThreeDWave').then((m) => ({ default: m.ThreeDWave }))
);

interface WorkflowProps {
  theme: Theme;
}

const phaseAccentStyles = [
  { border: 'border-accent/55', pill: 'bg-accent/15 text-accent border-accent/35', bar: 'bg-accent' },
  { border: 'border-domain-sky/55', pill: 'bg-domain-sky/15 text-domain-sky border-domain-sky/35', bar: 'bg-domain-sky' },
  { border: 'border-domain-indigo/55', pill: 'bg-domain-indigo/15 text-domain-indigo border-domain-indigo/35', bar: 'bg-domain-indigo' },
  { border: 'border-domain-emerald/55', pill: 'bg-domain-emerald/15 text-domain-emerald border-domain-emerald/35', bar: 'bg-domain-emerald' },
];

export const Workflow: React.FC<WorkflowProps> = ({ theme }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(false);
  const [hasMountedWave, setHasMountedWave] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasMountedWave(true);
        }
      },
      { rootMargin: '180px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const useStickyDesktop = isDesktop && !prefersReducedMotion;

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!useStickyDesktop) return;
    const clamped = Math.max(0, Math.min(0.999, latest));
    setActivePhaseIndex(Math.floor(clamped * WORKFLOW_PHASES.length));
  });

  return (
    <section
      id="workflow"
      ref={sectionRef}
      aria-label="Engineering workflow"
      className={`relative border-b border-line ${
        useStickyDesktop ? 'lg:h-[135vh]' : 'section-padding'
      }`}
    >
      <div
        className={
          useStickyDesktop
            ? 'sticky top-0 flex h-screen items-center overflow-hidden pt-14'
            : 'relative'
        }
      >
        {/* Subtle 3D particle wave kept mounted once loaded and paused when out of view */}
        {isDesktop && !prefersReducedMotion && hasMountedWave && (
          <div className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-55">
            <Suspense fallback={null}>
              <ThreeDWave
                isDark={theme === 'dark'}
                active={isInView}
                phaseIndex={activePhaseIndex}
              />
            </Suspense>
            <div className="absolute inset-0 bg-gradient-to-b from-canvas via-canvas/70 to-canvas" />
          </div>
        )}

        <div className="section-container relative z-10 w-full">
          <SectionHeader
            eyebrow="Engineering Workflow"
            title="How I Approach Software Delivery"
            description="A structured four-phase process focused on clarity, architecture, maintainable implementation, and reliable releases."
          />

          {/* Interactive Desktop Phase Tracker + Scroll Progress */}
          {useStickyDesktop && (
            <div className="mb-6 space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                <span>
                  ACTIVE PHASE:{' '}
                  <strong className="text-ink">
                    {WORKFLOW_PHASES[activePhaseIndex]?.step} ·{' '}
                    {WORKFLOW_PHASES[activePhaseIndex]?.title.toUpperCase()}
                  </strong>
                </span>
                <span>{activePhaseIndex + 1} / {WORKFLOW_PHASES.length}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
                <motion.div
                  style={{ scaleX: progressScaleX, transformOrigin: 'left' }}
                  className={`h-full w-full rounded-full transition-colors duration-300 ${
                    phaseAccentStyles[activePhaseIndex]?.bar || 'bg-accent'
                  }`}
                />
              </div>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_PHASES.map((phase, index) => {
              const isActive = useStickyDesktop ? activePhaseIndex === index : false;
              const styleSet = phaseAccentStyles[index] || phaseAccentStyles[0];

              return (
                <div
                  key={phase.step}
                  onMouseEnter={() => {
                    if (isDesktop) setActivePhaseIndex(index);
                  }}
                  className={`card-surface relative flex flex-col justify-between p-6 backdrop-blur-sm transition-all duration-300 ${
                    isActive
                      ? `${styleSet.border} -translate-y-1 shadow-card-hover`
                      : 'hover:border-accent/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                          isActive
                            ? styleSet.pill
                            : 'border-line bg-surface-secondary text-accent'
                        }`}
                      >
                        PHASE {phase.step}
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full ${styleSet.bar}`}
                        />
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {phase.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
