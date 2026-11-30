import React from 'react';
import { GraduationCap, BookOpen } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/education';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/motion/Reveal';

export const Education: React.FC = () => {
  return (
    <section id="education" className="section-padding border-b border-line bg-surface-secondary/35">
      <div className="section-container">
        <SectionHeader
          eyebrow="Education & Training"
          title="Academic Background"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {EDUCATION_ITEMS.map((item, index) => {
            const Icon = item.type === 'degree' ? GraduationCap : BookOpen;
            return (
              <Reveal key={item.id} delay={index * 0.05}>
                <article className="card-surface flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-secondary text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-medium text-ink-muted">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-ink">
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
                    <div className="mt-5 border-t border-line pt-4">
                      {item.score && (
                        <span className="inline-flex items-center rounded-lg border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-xs font-semibold text-accent">
                          Academic Score: {item.score}
                        </span>
                      )}
                      {item.note && (
                        <p className="text-xs text-ink-muted">{item.note}</p>
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

