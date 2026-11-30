import React from 'react';
import {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  Wrench,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/motion/Reveal';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  Wrench,
  Sparkles,
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="section-padding border-b border-line bg-surface-secondary/35">
      <div className="section-container">
        <SectionHeader
          eyebrow="Technical Expertise"
          title="My Engineering Toolkit"
          description="Technologies used across production full-stack applications, hands-on Golang backend services, and personal AI/3D projects."
        />

        {/* Context Legend */}
        <div className="mb-8 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>Production & Professional Experience</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
            <span>Hands-on Backend & Active Specialization (Golang)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-ink-muted" aria-hidden="true" />
            <span>Personal & Creative Engineering Projects</span>
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = iconMap[category.iconName] || Code2;
            const isFullWidth = category.id === 'creative-ai';

            return (
              <Reveal
                key={category.id}
                delay={index * 0.04}
                className={isFullWidth ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <div className="card-surface flex h-full flex-col p-6 transition-colors hover:border-accent/40">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-secondary text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {category.title}
                        </h3>
                      </div>
                    </div>
                    {category.badge && (
                      <span className="rounded-full border border-line bg-surface-secondary px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                        {category.badge}
                      </span>
                    )}
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-ink-secondary">
                    {category.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const dotColor =
                        skill.context === 'learning'
                          ? 'bg-amber-500'
                          : skill.context === 'personal'
                            ? 'bg-ink-muted'
                            : 'bg-accent';

                      return (
                        <span
                          key={skill.name}
                          className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink"
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${dotColor}`}
                            aria-hidden="true"
                          />
                          <span>{skill.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
