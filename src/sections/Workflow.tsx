import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { WORKFLOW_PHASES } from '../data/skills';
import { Theme } from '../types';
import { SectionHeader } from '../components/ui/SectionHeader';

const ThreeDWave = lazy(() =>
  import('../components/three/ThreeDWave').then((m) => ({ default: m.ThreeDWave }))
);

interface WorkflowProps {
  theme: Theme;
}

export const Workflow: React.FC<WorkflowProps> = ({ theme }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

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
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: '150px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const useStickyDesktop = isDesktop && !prefersReducedMotion;

  return (
    <section
      id="workflow"
      ref={sectionRef}
      aria-label="Engineering workflow"
      className={`relative border-b border-line ${
        useStickyDesktop ? 'lg:h-[170vh]' : 'section-padding'
      }`}
    >
      <div
        className={
          useStickyDesktop
            ? 'sticky top-0 flex h-screen items-center overflow-hidden pt-16'
            : 'relative'
        }
      >
        {/* Subtle 3D particle wave background on desktop when visible */}
        {isDesktop && !prefersReducedMotion && isInView && (
          <div className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-55">
            <Suspense fallback={null}>
              <ThreeDWave isDark={theme === 'dark'} active={isInView} />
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

          {/* Desktop scroll progress bar */}
          {useStickyDesktop && (
            <div className="mb-8 h-1 w-full overflow-hidden rounded-full bg-line">
              <motion.div
                style={{ width: progressWidth }}
                className="h-full rounded-full bg-accent"
              />
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="card-surface flex flex-col justify-between p-6 backdrop-blur-sm transition-colors hover:border-accent/40"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-accent">
                    PHASE {phase.step}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

