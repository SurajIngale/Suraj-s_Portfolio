import React from 'react';
import {
  Landmark,
  ShieldCheck,
  Building2,
  Database,
  GitBranch,
  Bug,
  type LucideIcon,
} from 'lucide-react';
import { ENGINEERING_CAPABILITIES } from '../data/skills';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/motion/Reveal';

const iconMap: Record<string, LucideIcon> = {
  Landmark,
  ShieldCheck,
  Building2,
  Database,
  GitBranch,
  Bug,
};

export const EngineeringHighlights: React.FC = () => {
  return (
    <section id="highlights" className="section-padding border-b border-line bg-surface-secondary/35">
      <div className="section-container">
        <SectionHeader
          eyebrow="Engineering Highlights"
          title="Beyond Writing Code"
          description="Practical engineering capabilities built through production financial platforms, multi-tenant systems, and backend services."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_CAPABILITIES.map((item, index) => {
            const Icon = iconMap[item.iconName] || Database;
            return (
              <Reveal key={item.id} delay={index * 0.04}>
                <div className="card-surface flex h-full flex-col p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-secondary text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

