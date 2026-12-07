import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { WORKFLOW_PHASES } from '../data/skills';
import { Theme } from '../types';
import { Reveal } from '../components/motion/Reveal';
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
    if (!isDesktop) return;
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
  }, [isDesktop]);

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
        {/* Subtle 3D particle wave kept desktop-only for mobile GPU & battery efficiency */}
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

          {/* Mobile/Tablet: Connected vertical step flow; Desktop: 4-column sticky grid */}
          <div className="relative grid gap-4 pl-4 before:absolute before:bottom-6 before:left-[5px] before:top-6 before:w-px before:bg-line sm:grid-cols-2 sm:gap-5 sm:pl-0 sm:before:hidden lg:grid-cols-4">
            {WORKFLOW_PHASES.map((phase, index) => {
              const isActive = useStickyDesktop ? activePhaseIndex === index : false;
              const styleSet = phaseAccentStyles[index] || phaseAccentStyles[0];

              const cardContent = (
                <div
                  onMouseEnter={() => {
                    if (isDesktop) setActivePhaseIndex(index);
                  }}
                  className={`card-surface relative flex h-full flex-col justify-between p-4 backdrop-blur-sm transition-all duration-300 sm:p-6 ${
                    isActive
                      ? `${styleSet.border} -translate-y-1 shadow-card-hover`
                      : 'hover:border-accent/40'
                  }`}
                >
                  {/* Mobile timeline step dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[15px] top-5 h-2.5 w-2.5 rounded-full border border-surface sm:hidden ${styleSet.bar}`}
                  />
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
                    <h3 className="mt-2.5 font-display text-lg font-bold text-ink sm:mt-3 sm:text-xl">
                      {phase.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:mt-3">
                      {phase.description}
                    </p>
                  </div>
                </div>
              );

              return isDesktop ? (
                <div key={phase.step}>{cardContent}</div>
              ) : (
                <Reveal key={phase.step} delay={index * 0.04}>
                  {cardContent}
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
