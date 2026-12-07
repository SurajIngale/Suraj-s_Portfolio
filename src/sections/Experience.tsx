import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';
import { Reveal } from '../components/motion/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 55%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.floor(clamped * EXPERIENCES.length);
    setActiveIndex(idx);
  });

  return (
    <section id="experience" className="section-padding relative border-b border-line">
      <div className="section-container">
        <SectionHeader
          eyebrow="Professional Experience"
          title="Career Timeline"
          description="Nearly 2 years of experience across full-stack web development, backend engineering, and production software delivery."
        />

        <div ref={timelineRef} className="relative pl-7 sm:pl-11">
          {/* Static background timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[9px] top-4 w-px bg-line sm:left-[13px]"
          />

          {/* Scroll-driven animated progress spine */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
              className="absolute bottom-4 left-[9px] top-4 w-[2px] -translate-x-[0.5px] rounded-full bg-gradient-to-b from-accent via-domain-sky to-accent/60 sm:left-[13px]"
            />
          )}

          <div className="space-y-7">
            {EXPERIENCES.map((exp, index) => {
              const isHighlighted = exp.current || activeIndex === index;
              return (
                <Reveal key={exp.id} delay={index * 0.05} className="relative">
                  {/* Interactive milestone node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-300 sm:-left-11 sm:h-7 sm:w-7 ${
                      exp.current
                        ? 'border-accent bg-accent text-white shadow-[0_0_0_5px_rgb(var(--accent-primary)/0.16)] dark:text-slate-950'
                        : isHighlighted
                          ? 'border-accent bg-surface shadow-[0_0_0_4px_rgb(var(--accent-primary)/0.12)]'
                          : 'border-line-strong bg-surface'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        exp.current
                          ? 'bg-current'
                          : isHighlighted
                            ? 'bg-accent'
                            : 'bg-ink-muted/60'
                      }`}
                    />
                  </span>

                  <SpotlightCard
                    as="article"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    spotlightVar={exp.current ? '--accent-primary' : '--domain-sky'}
                    className={`p-6 sm:p-7 ${
                      exp.current
                        ? 'border-accent/45 shadow-card-hover'
                        : isHighlighted
                          ? 'border-line-strong'
                          : ''
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 border-b border-line pb-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl font-bold text-ink">
                            {exp.role}
                          </h3>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                              <span className="h-1.5 w-1.5 rounded-full bg-domain-emerald" aria-hidden="true" />
                              Current Role
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-ink-secondary">
                          <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
                          <span>{exp.company}</span>
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 text-sm text-ink-muted sm:items-end">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-2.5 py-1 font-mono text-xs font-medium text-ink">
                          <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              exp.current ? 'bg-accent' : 'bg-ink-muted'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
