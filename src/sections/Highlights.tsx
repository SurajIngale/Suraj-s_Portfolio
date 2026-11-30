import React from 'react';
import { HIGHLIGHTS } from '../data/profile';
import { Reveal } from '../components/motion/Reveal';

export const Highlights: React.FC = () => {
  return (
    <section
      aria-label="Professional highlights"
      className="border-b border-line bg-surface-secondary/50 py-10 sm:py-12"
    >
      <div className="section-container">
        <Reveal>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="lg:px-6 lg:first:pl-0 lg:last:pr-0">
                <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {item.label}
                </dt>
                <dd className="mt-1.5 font-display text-xl font-bold text-ink sm:text-2xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
};

