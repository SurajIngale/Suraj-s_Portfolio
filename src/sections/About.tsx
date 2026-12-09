import React from 'react';
import { BookOpen, Compass, ShieldCheck } from 'lucide-react';
import { ABOUT_PARAGRAPHS, PHILOSOPHY_PRINCIPLES, PROFILE } from '../data/profile';
import { Reveal, StaggerGroup, StaggerItem } from '../components/motion/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const principleIcons = [Compass, ShieldCheck, BookOpen];
const principleAccents = ['--accent-primary', '--domain-sky', '--domain-amber'];
const principleIconColors = ['text-accent', 'text-domain-sky', 'text-domain-amber'];

export const About: React.FC = () => {
  return (
    <section id="about" className="section-padding relative border-b border-line">
      <div className="section-container">
        <SectionHeader
          eyebrow="About Me"
          title="The Engineer Behind the Systems"
        />

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-12">
          {/* Primary Editorial Narrative Bento Card */}
          <Reveal className="lg:col-span-7">
            <SpotlightCard className="h-full p-5 sm:p-8 lg:p-10">
              <div className="dot-matrix pointer-events-none absolute right-0 top-0 h-28 w-36 opacity-35 [mask-image:radial-gradient(ellipse_at_top_right,#000_20%,transparent_75%)]" />

              <blockquote className="mb-5 border-l-2 border-accent pl-3.5 font-display text-base font-semibold leading-snug text-ink sm:mb-6 sm:pl-4 sm:text-xl">
                “{PROFILE.tagline}”
              </blockquote>

              <div className="space-y-3 sm:space-y-4">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[0.9375rem] leading-[1.65] text-ink-secondary sm:text-[1.035rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right Bento Column: Minimal Engineering Stack Artwork + Philosophy Cards */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-5">
            {/* Minimal Abstract Engineering Stack Card */}
            <Reveal delay={0.05}>
              <div className="card-surface relative overflow-hidden p-5 sm:p-6">
                <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-45" />
                <div className="relative z-10">
                  <div className="mb-3 flex items-center justify-between gap-2 sm:mb-4">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                      Full-Stack Orientation
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {PROFILE.shortLocation}
                    </span>
                  </div>

                  {/* Purely abstract layered geometry representing full-stack scope */}
                  <svg
                    viewBox="0 0 320 112"
                    className="h-20 w-full sm:h-24"
                    aria-hidden="true"
                  >
                    <rect
                      x="6"
                      y="10"
                      width="308"
                      height="24"
                      rx="7"
                      className="fill-canvas/85 stroke-accent/35"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="22"
                      y="44"
                      width="276"
                      height="24"
                      rx="7"
                      className="fill-canvas/85 stroke-domain-sky/40"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="40"
                      y="78"
                      width="240"
                      height="24"
                      rx="7"
                      className="fill-canvas/85 stroke-domain-indigo/40"
                      strokeWidth="1.2"
                    />
                    <circle cx="24" cy="22" r="3" className="fill-accent" />
                    <circle cx="40" cy="56" r="3" className="fill-domain-sky" />
                    <circle cx="58" cy="90" r="3" className="fill-domain-indigo" />
                    <text x="36" y="25" className="fill-ink font-mono text-[10px]">
                      FRONTEND · REACT & TYPESCRIPT
                    </text>
                    <text x="52" y="59" className="fill-ink font-mono text-[10px]">
                      BACKEND · NODE.JS & GOLANG APIS
                    </text>
                    <text x="70" y="93" className="fill-ink font-mono text-[10px]">
                      DATA & CACHE · POSTGRESQL & REDIS
                    </text>
                  </svg>
                </div>
              </div>
            </Reveal>

            {/* Interactive Philosophy Cards */}
            <StaggerGroup staggerDelay={0.05} className="grid gap-3.5 sm:gap-4">
              {PHILOSOPHY_PRINCIPLES.map((principle, index) => {
                const Icon = principleIcons[index] || Compass;
                const spotlightVar = principleAccents[index] || '--accent-primary';
                const iconColor = principleIconColors[index] || 'text-accent';
                return (
                  <StaggerItem key={principle.title}>
                    <SpotlightCard
                      spotlightVar={spotlightVar}
                      className="p-4 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover sm:p-5"
                    >
                      <div className="flex items-start gap-3.5 sm:gap-4">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-secondary transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10 ${iconColor}`}
                        >
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-[0.98rem] font-bold text-ink sm:text-base">
                            {principle.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                            {principle.description}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
};
