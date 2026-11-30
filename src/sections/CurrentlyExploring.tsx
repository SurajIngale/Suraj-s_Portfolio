import React from 'react';
import { Compass } from 'lucide-react';
import { EXPLORING_TOPICS } from '../data/skills';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/motion/Reveal';

export const CurrentlyExploring: React.FC = () => {
  return (
    <section id="exploring" className="section-padding border-b border-line">
      <div className="section-container">
        <SectionHeader
          eyebrow="Currently Exploring"
          title="Always in Development"
          description="Active learning and technical exploration areas I am currently deepening alongside my day-to-day full-stack work."
        />

        <Reveal>
          <div className="card-surface p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2.5 text-sm font-medium text-ink-secondary">
              <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Current learning focus & architecture exploration</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {EXPLORING_TOPICS.map((topic) => (
                <span
                  key={topic}
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-secondary/70 px-3.5 py-2 font-mono text-xs font-medium text-ink sm:text-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

