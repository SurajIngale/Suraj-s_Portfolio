import React from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/motion/Reveal';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-padding border-b border-line">
      <div className="section-container">
        <SectionHeader
          eyebrow="Professional Experience"
          title="Career Timeline"
          description="Nearly 2 years of experience across full-stack web development, backend engineering, and production software delivery."
        />

        <div className="relative space-y-8 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-line sm:pl-10 sm:before:left-[11px]">
          {EXPERIENCES.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 0.06} className="relative">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-6 h-3.5 w-3.5 rounded-full border-2 sm:-left-10 sm:h-4 sm:w-4 ${
                  exp.current
                    ? 'border-accent bg-accent shadow-[0_0_0_4px_rgb(var(--accent-primary)/0.15)]'
                    : 'border-line bg-surface'
                }`}
              />

              <article
                className={`card-surface p-6 sm:p-7 ${
                  exp.current ? 'border-accent/40' : ''
                }`}
              >
                <div className="flex flex-col justify-between gap-3 border-b border-line pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-ink">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 inline-flex items-center gap-2 text-base font-medium text-ink-secondary">
                      <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="flex flex-col gap-1 text-sm text-ink-muted sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink">
                      <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-x-6">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

