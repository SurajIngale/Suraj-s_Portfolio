import React, { useState } from 'react';
import {
  Code2,
  Database,
  Layout,
  LayoutGrid,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { SkillItem } from '../types';
import { Reveal } from '../components/motion/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  Wrench,
  Sparkles,
};

const categoryAccents: Record<string, string> = {
  languages: '--accent-primary',
  frontend: '--domain-sky',
  backend: '--accent-primary',
  database: '--domain-indigo',
  security: '--domain-emerald',
  tools: '--domain-sky',
  'creative-ai': '--domain-amber',
};

const contextLabelMap: Record<NonNullable<SkillItem['context']>, string> = {
  professional: 'Production & Professional Experience',
  learning: 'Hands-on Backend & Active Specialization',
  personal: 'Personal & Creative Projects',
};

const brandHoverHint = (name: string): string => {
  const lower = name.toLowerCase();
  if (lower.includes('react') || lower.includes('tailwind') || lower.includes('docker')) {
    return 'hover:border-domain-sky/50 hover:text-domain-sky';
  }
  if (lower.includes('go') || lower.includes('fiber') || lower.includes('gorm')) {
    return 'hover:border-domain-amber/50 hover:text-domain-amber';
  }
  if (lower.includes('node') || lower.includes('mongo') || lower.includes('postgres')) {
    return 'hover:border-domain-emerald/50 hover:text-domain-emerald';
  }
  if (lower.includes('three') || lower.includes('spline') || lower.includes('gemini')) {
    return 'hover:border-domain-amber/50 hover:text-domain-amber';
  }
  if (lower.includes('typescript') || lower.includes('prisma') || lower.includes('jwt')) {
    return 'hover:border-domain-indigo/50 hover:text-domain-indigo';
  }
  return 'hover:border-accent/50 hover:text-accent';
};

export const Skills: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'constellation'>('grid');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(SKILL_CATEGORIES[0].id);

  const selectedCategory =
    SKILL_CATEGORIES.find((c) => c.id === selectedCategoryId) || SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      className="section-padding relative border-b border-line bg-surface-secondary/40"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
          <SectionHeader
            eyebrow="Technical Expertise"
            title="Engineering Stack & Systems Toolkit"
            description="Backend, database, security, and frontend technologies applied across production enterprise software, Golang backend services, and personal AI projects."
          />

          {/* View switcher: Grid (default primary) vs Ecosystem Constellation */}
          <Reveal className="mb-6 sm:mb-12 lg:shrink-0">
            <div
              role="group"
              aria-label="Skills view mode"
              className="inline-flex rounded-xl border border-line bg-surface p-1 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors active:scale-[0.98] ${
                  viewMode === 'grid'
                    ? 'bg-accent/10 text-accent'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('constellation')}
                aria-pressed={viewMode === 'constellation'}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors active:scale-[0.98] ${
                  viewMode === 'constellation'
                    ? 'bg-accent/10 text-accent'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <Network className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ecosystem</span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Context Legend */}
        <div className="mb-6 flex flex-col gap-2 text-xs text-ink-muted sm:mb-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>Production & Professional Experience</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-domain-amber" aria-hidden="true" />
            <span>Hands-on Backend & Active Specialization (Golang)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-ink-muted" aria-hidden="true" />
            <span>Personal & Creative Engineering Projects</span>
          </span>
        </div>

        {viewMode === 'constellation' ? (
          <Reveal>
            <div className="card-surface overflow-hidden p-4 sm:p-8">
              <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
                {/* Interactive SVG Constellation Map */}
                <div className="lg:col-span-7">
                  <div className="relative rounded-2xl border border-line bg-canvas/80 p-2.5 sm:p-4">
                    <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-45" />
                    <svg
                      viewBox="0 0 520 360"
                      className="relative z-10 h-auto w-full"
                      role="img"
                      aria-label="Engineering ecosystem constellation diagram"
                    >
                      {SKILL_CATEGORIES.map((category, idx) => {
                        const angle = (idx / SKILL_CATEGORIES.length) * Math.PI * 2 - Math.PI / 2;
                        const cx = 260 + Math.cos(angle) * 128;
                        const cy = 180 + Math.sin(angle) * 116;
                        const isSelected = category.id === selectedCategory.id;
                        return (
                          <g key={category.id}>
                            <line
                              x1="260"
                              y1="180"
                              x2={cx}
                              y2={cy}
                              className={
                                isSelected
                                  ? 'stroke-accent transition-all duration-300'
                                  : 'stroke-line-strong transition-all duration-300'
                              }
                              strokeWidth={isSelected ? '2' : '1.2'}
                              strokeDasharray={isSelected ? undefined : '4 4'}
                            />
                            <g
                              onClick={() => setSelectedCategoryId(category.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setSelectedCategoryId(category.id);
                                }
                              }}
                              tabIndex={0}
                              role="button"
                              aria-label={`Select ${category.title}`}
                              aria-pressed={isSelected}
                              className="cursor-pointer focus:outline-none"
                            >
                              <circle
                                cx={cx}
                                cy={cy}
                                r={isSelected ? 28 : 22}
                                className={`transition-all duration-300 ${
                                  isSelected
                                    ? 'fill-accent/15 stroke-accent'
                                    : 'fill-surface stroke-line-strong hover:stroke-accent/60'
                                }`}
                                strokeWidth={isSelected ? '2' : '1.4'}
                              />
                              <text
                                x={cx}
                                y={cy + 3}
                                textAnchor="middle"
                                className={`font-mono text-[9px] font-semibold ${
                                  isSelected ? 'fill-accent' : 'fill-ink'
                                }`}
                              >
                                {category.badge || category.title.split(' ')[0]}
                              </text>
                            </g>
                          </g>
                        );
                      })}

                      <circle
                        cx="260"
                        cy="180"
                        r="36"
                        className="fill-surface stroke-accent"
                        strokeWidth="2"
                      />
                      <text
                        x="260"
                        y="177"
                        textAnchor="middle"
                        className="fill-ink font-display text-[11px] font-bold"
                      >
                        FULL STACK
                      </text>
                      <text
                        x="260"
                        y="191"
                        textAnchor="middle"
                        className="fill-accent font-mono text-[9px]"
                      >
                        ENGINEER
                      </text>
                    </svg>
                  </div>
                </div>

                {/* Selected Node Details */}
                <div className="space-y-4 sm:space-y-5 lg:col-span-5">
                  <div className="flex flex-wrap gap-1.5">
                    {SKILL_CATEGORIES.map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setSelectedCategoryId(category.id)}
                        className={`min-h-[36px] rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors active:scale-95 ${
                          category.id === selectedCategory.id
                            ? 'border-accent/40 bg-accent/10 text-accent'
                            : 'border-line bg-canvas text-ink-secondary hover:text-ink'
                        }`}
                      >
                        {category.title.split(' ')[0]}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-line bg-canvas p-4 sm:p-5">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                        {selectedCategory.title}
                      </h3>
                      {selectedCategory.badge && (
                        <span className="rounded-full border border-line bg-surface-secondary px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                          {selectedCategory.badge}
                        </span>
                      )}
                    </div>
                    <p className="mb-4 text-sm leading-relaxed text-ink-secondary">
                      {selectedCategory.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {selectedCategory.skills.map((skill) => {
                        const ctx = skill.context || 'professional';
                        const dotColor =
                          ctx === 'learning'
                            ? 'bg-domain-amber'
                            : ctx === 'personal'
                              ? 'bg-ink-muted'
                              : 'bg-accent';
                        return (
                          <span
                            key={skill.name}
                            className={`inline-flex max-w-full items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium leading-snug text-ink transition-colors sm:px-3 ${brandHoverHint(
                              skill.name
                            )}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
                              aria-hidden="true"
                            />
                            <span className="break-words">{skill.name}</span>
                            <span className="sr-only">({contextLabelMap[ctx]})</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category, index) => {
              const Icon = iconMap[category.iconName] || Code2;
              const isFullWidth = category.id === 'creative-ai';
              const spotlightVar = categoryAccents[category.id] || '--accent-primary';

              return (
                <Reveal
                  key={category.id}
                  delay={index * 0.03}
                  className={isFullWidth ? 'md:col-span-2 lg:col-span-3' : ''}
                >
                  <SpotlightCard
                    spotlightVar={spotlightVar}
                    className="flex h-full flex-col p-4 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover sm:p-6"
                  >
                    <div className="flex h-full flex-col">
                      <div className="mb-3.5 flex items-start justify-between gap-2.5 sm:mb-4 sm:gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-secondary text-accent transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
                            <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                          </div>
                          <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                            {category.title}
                          </h3>
                        </div>
                        {category.badge && (
                          <span className="shrink-0 rounded-full border border-line bg-surface-secondary px-2.5 py-0.5 font-mono text-[10px] text-ink-muted sm:text-[11px]">
                            {category.badge}
                          </span>
                        )}
                      </div>

                      <p className="mb-4 text-sm leading-relaxed text-ink-secondary sm:mb-5">
                        {category.description}
                      </p>

                      <div className="mt-auto flex flex-wrap gap-1.5 sm:gap-2">
                        {category.skills.map((skill) => {
                          const ctx = skill.context || 'professional';
                          const dotColor =
                            ctx === 'learning'
                              ? 'bg-domain-amber'
                              : ctx === 'personal'
                                ? 'bg-ink-muted'
                                : 'bg-accent';

                          return (
                            <span
                              key={skill.name}
                              className={`inline-flex max-w-full items-center gap-2 rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs font-medium leading-snug text-ink transition-transform active:scale-95 sm:px-3 ${brandHoverHint(
                                skill.name
                              )}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
                                aria-hidden="true"
                              />
                              <span className="break-words">{skill.name}</span>
                              <span className="sr-only">({contextLabelMap[ctx]})</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
