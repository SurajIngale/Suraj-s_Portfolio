import React from 'react';
import { Compass } from 'lucide-react';
import { EXPLORING_TOPICS } from '../data/skills';
import { Reveal } from '../components/motion/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const TOPIC_TRACKS = [
  {
    label: 'Systems & Concurrency',
    topics: EXPLORING_TOPICS.slice(0, 2),
  },
  {
    label: 'Distributed Backend & Architecture',
    topics: EXPLORING_TOPICS.slice(2, 6),
  },
  {
    label: 'Infrastructure & AI Systems',
    topics: EXPLORING_TOPICS.slice(6),
  },
];

export const CurrentlyExploring: React.FC = () => {
  return (
    <section id="exploring" className="section-padding relative border-b border-line">
      <div className="section-container">
        <SectionHeader
          eyebrow="Currently Exploring"
          title="Always in Development"
          description="Architecture investigation and active learning tracks I am deepening alongside production full-stack software engineering."
        />

        <Reveal>
          <SpotlightCard spotlightVar="--domain-amber" className="p-4 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b border-line pb-3.5 sm:mb-6 sm:gap-3 sm:pb-4">
              <div className="flex items-center gap-2 text-xs font-medium text-ink-secondary sm:gap-2.5 sm:text-sm">
                <Compass className="h-4 w-4 shrink-0 text-domain-amber" aria-hidden="true" />
                <span>Architecture investigation & active engineering study</span>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-domain-amber/30 bg-domain-amber/10 px-2.5 py-1 font-mono text-[10px] font-medium text-domain-amber sm:px-3 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-domain-amber" aria-hidden="true" />
                Active Learning · Non-Production Track
              </span>
            </div>

            <div className="grid gap-3.5 sm:gap-6 md:grid-cols-3">
              {TOPIC_TRACKS.map((track) => (
                <div
                  key={track.label}
                  className="rounded-xl border border-line bg-canvas/70 p-3.5 sm:p-5"
                >
                  <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted sm:mb-3 sm:text-[11px]">
                    {track.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {track.topics.map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex max-w-full items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-domain-amber/50 sm:px-3 sm:text-xs"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-domain-amber"
                          aria-hidden="true"
                        />
                        <span className="break-words">{topic}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};
