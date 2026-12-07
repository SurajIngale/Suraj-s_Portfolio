import React from 'react';
import { Briefcase, GraduationCap, Layers, MapPin, type LucideIcon } from 'lucide-react';
import { HIGHLIGHTS } from '../data/profile';
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal';

const highlightIcons: LucideIcon[] = [Briefcase, GraduationCap, Layers, MapPin];

export const Highlights: React.FC = () => {
  return (
    <section
      aria-label="Professional highlights"
      className="relative border-b border-line bg-surface-secondary/55 py-8 sm:py-10"
    >
      <div className="section-container">
        <StaggerGroup
          staggerDelay={0.05}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line"
        >
          {HIGHLIGHTS.map((item, index) => {
            const Icon = highlightIcons[index] || Layers;
            return (
              <StaggerItem
                key={item.label}
                className="group flex items-start gap-3.5 rounded-xl border border-line/60 bg-surface/75 p-4 transition-colors hover:border-accent/35 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-6 lg:py-2 lg:first:pl-0 lg:last:pr-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-accent shadow-sm transition-transform duration-200 group-hover:scale-105"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <dl>
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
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
