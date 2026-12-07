import React from 'react';
import { Briefcase, GraduationCap, Layers, MapPin, type LucideIcon } from 'lucide-react';
import { HIGHLIGHTS } from '../data/profile';
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal';

const highlightIcons: LucideIcon[] = [Briefcase, GraduationCap, Layers, MapPin];

export const Highlights: React.FC = () => {
  return (
    <section
      aria-label="Professional highlights"
      className="relative border-b border-line bg-surface-secondary/55 py-7 sm:py-10"
    >
      <div className="section-container">
        <StaggerGroup
          staggerDelay={0.04}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line"
        >
          {HIGHLIGHTS.map((item, index) => {
            const Icon = highlightIcons[index] || Layers;
            return (
              <StaggerItem
                key={item.label}
                className="group flex flex-col gap-2.5 rounded-xl border border-line/75 bg-surface/80 p-3.5 transition-colors hover:border-accent/35 sm:flex-row sm:items-start sm:gap-3.5 sm:p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-6 lg:py-2 lg:first:pl-0 lg:last:pr-0"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-accent shadow-sm transition-transform duration-200 group-hover:scale-105 sm:mt-0.5 sm:h-9 sm:w-9"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <dl className="min-w-0">
                  <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted sm:text-[11px] sm:tracking-[0.14em]">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 font-display text-[0.95rem] font-bold leading-snug tracking-tight text-ink sm:mt-1 sm:text-xl">
                    {item.value}
                  </dd>
                </dl>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
};
