import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/education';
import { Reveal } from '../components/motion/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="section-padding relative border-b border-line bg-surface-secondary/40"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Education & Training"
          title="Academic Background"
        />

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {EDUCATION_ITEMS.map((item, index) => {
            const Icon = item.type === 'degree' ? GraduationCap : BookOpen;
            const spotlightVar = item.type === 'degree' ? '--accent-primary' : '--domain-sky';

            return (
              <Reveal key={item.id} delay={index * 0.04}>
                <SpotlightCard
                  as="article"
                  spotlightVar={spotlightVar}
                  className="flex h-full flex-col justify-between p-5 hover:border-line-strong hover:shadow-card-hover sm:p-7"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-secondary text-accent sm:h-10 sm:w-10">
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                        </div>
                        <span className="rounded-lg border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-ink-muted sm:text-xs">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accent">
                        {item.field}
                      </p>
                      <p className="mt-2 text-sm text-ink-secondary">
                        {item.institution}
                      </p>
                    </div>

                    {(item.score || item.note) && (
                      <div className="mt-5 border-t border-line pt-3.5 sm:mt-6 sm:pt-4">
                        {item.score && (
                          <span className="inline-flex items-center rounded-lg border border-accent/25 bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
                            Academic Score: {item.score}
                          </span>
                        )}
                        {item.note && (
                          <p className="text-xs leading-relaxed text-ink-muted">{item.note}</p>
                        )}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
