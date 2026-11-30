import React from 'react';
import { Compass, ShieldCheck, BookOpen } from 'lucide-react';
import { ABOUT_PARAGRAPHS, PHILOSOPHY_PRINCIPLES } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/motion/Reveal';

const principleIcons = [Compass, ShieldCheck, BookOpen];

export const About: React.FC = () => {
  return (
    <section id="about" className="section-padding border-b border-line">
      <div className="section-container">
        <SectionHeader
          eyebrow="About Me"
          title="The Developer Behind the Code"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <Reveal className="space-y-4 lg:col-span-7">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Engineering Philosophy */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1} className="card-surface p-6 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Engineering Philosophy
              </p>
              <div className="mt-6 space-y-6">
                {PHILOSOPHY_PRINCIPLES.map((principle, index) => {
                  const Icon = principleIcons[index] || Compass;
                  return (
                    <div key={principle.title} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-secondary text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-ink">
                          {principle.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
