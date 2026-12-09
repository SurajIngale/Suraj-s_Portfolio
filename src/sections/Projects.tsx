import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Project, ProjectCategory } from '../types';
import { Reveal } from '../components/motion/Reveal';
import { DomainArtwork } from '../components/ui/DomainArtwork';
import { DOMAIN_THEME } from '../components/ui/domainTheme';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: { label: string; value: FilterOption }[] = [
  { label: 'All Work', value: 'All' },
  { label: 'Professional', value: 'Professional Project' },
  { label: 'Personal', value: 'Personal Project' },
  { label: 'Internship', value: 'Internship Project' },
];

const getBentoColSpan = (index: number, total: number, featured: boolean): string => {
  if (!featured) {
    return total === 1 ? 'lg:col-span-12' : 'lg:col-span-6';
  }
  if (total === 1) return 'lg:col-span-12';
  if (total === 2) return 'lg:col-span-6';
  if (total === 3) return index === 0 ? 'lg:col-span-12' : 'lg:col-span-6';
  return index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
};

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const compactProjects = filteredProjects.filter((p) => !p.featured);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      setSelectedProject(null);
    }
  };

  return (
    <section
      id="projects"
      className="section-padding relative border-b border-line bg-surface-secondary/40"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
          <SectionHeader
            eyebrow="Featured Projects"
            title="Production Systems & Engineering Work"
            description="Enterprise platforms, Golang backend services, and personal AI software covering financial computation, access security, multi-tenant workflows, and interactive experiences."
          />

          {/* Touch-friendly Category Filters — 2x2 on narrow mobile, inline pill bar from sm+ */}
          <Reveal className="mb-7 sm:mb-12 lg:shrink-0">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="grid w-full grid-cols-2 gap-1.5 rounded-2xl border border-line bg-surface p-1.5 shadow-sm sm:inline-flex sm:w-auto sm:flex-wrap"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setActiveFilter(option.value)}
                    aria-pressed={isActive}
                    className={`relative min-h-[40px] rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-colors active:scale-[0.98] sm:px-3.5 ${
                      isActive ? 'text-accent' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {isActive &&
                      (prefersReducedMotion ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-xl border border-accent/25 bg-accent/10"
                        />
                      ) : (
                        <motion.span
                          layoutId="project-filter-pill"
                          aria-hidden="true"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl border border-accent/25 bg-accent/10"
                        />
                      ))}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Bento Grid for Featured Projects */}
        {featuredProjects.length > 0 && (
          <div className="grid gap-5 sm:gap-6 lg:grid-cols-12">
            {featuredProjects.map((project, index) => {
              const theme = DOMAIN_THEME[project.domain];
              const colSpanClass = getBentoColSpan(index, featuredProjects.length, true);

              return (
                <Reveal key={project.id} delay={index * 0.04} className={colSpanClass}>
                  <SpotlightCard
                    as="article"
                    spotlightVar={theme.spotlightVar}
                    className={`flex h-full flex-col p-5 transition-transform active:scale-[0.995] hover:-translate-y-0.5 hover:shadow-card-hover sm:p-7 ${theme.borderHoverClass}`}
                  >
                    <div className="flex h-full flex-col">
                      {/* Top Meta Row */}
                      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 sm:mb-4">
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-ink-muted sm:text-xs">
                          PROJECT {project.number}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium sm:px-3 sm:py-1 sm:text-[11px] ${theme.badgeClass}`}
                        >
                          {project.category}
                        </span>
                      </div>

                      {/* Abstract Domain Artwork */}
                      <DomainArtwork domain={project.domain} className="h-16 sm:h-20" />

                      {/* Title & Overview */}
                      <div className="mt-4 sm:mt-5">
                        <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                          {project.name}
                        </h3>
                        <p className={`mt-1 text-sm font-medium ${theme.accentTextClass}`}>
                          {project.title}
                          {project.subtitle ? ` — ${project.subtitle}` : ''}
                        </p>
                        <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-secondary sm:mt-3 sm:text-base">
                          {project.overview}
                        </p>
                        {project.note && (
                          <p className="mt-3 rounded-xl border border-line bg-surface-secondary/75 px-3 py-2 text-xs text-ink-muted sm:px-3.5">
                            Note: {project.note}
                          </p>
                        )}
                      </div>

                      {/* Engineering Focus & Stack */}
                      <div className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4">
                        <div>
                          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted sm:mb-2 sm:text-[11px]">
                            Engineering Focus
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.engineeringFocus.map((focus) => (
                              <span
                                key={focus}
                                className="rounded-md bg-surface-secondary px-2.5 py-1 text-[11px] font-medium text-ink-secondary sm:text-xs"
                              >
                                {focus}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted sm:mb-2 sm:text-[11px]">
                            Technology Stack
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink sm:text-xs"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Drawer Trigger */}
                      <div className="mt-auto pt-5 sm:pt-6">
                        <div className="border-t border-line pt-4">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="group/btn flex min-h-[44px] w-full items-center justify-between rounded-xl border border-line bg-canvas/75 px-4 py-2 text-left text-sm font-semibold text-ink transition-all active:scale-[0.98] hover:border-accent/45 hover:bg-surface-secondary hover:text-accent"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Layers className={`h-4 w-4 ${theme.accentTextClass}`} aria-hidden="true" />
                              <span>Engineering Breakdown ({project.contributions.length})</span>
                            </span>
                            <ArrowUpRight
                              className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-accent"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Compact Internship Projects */}
        {compactProjects.length > 0 && (
          <div className={featuredProjects.length > 0 ? 'mt-10 sm:mt-12' : ''}>
            {featuredProjects.length > 0 && (
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted sm:mb-5">
                Foundational Internship Work
              </h3>
            )}
            <div className="grid gap-5 sm:gap-6 lg:grid-cols-12">
              {compactProjects.map((project, index) => {
                const theme = DOMAIN_THEME[project.domain];
                const colSpanClass = getBentoColSpan(index, compactProjects.length, false);
                return (
                  <Reveal key={project.id} delay={index * 0.05} className={colSpanClass}>
                    <SpotlightCard
                      as="article"
                      spotlightVar={theme.spotlightVar}
                      className={`flex h-full flex-col p-5 transition-transform active:scale-[0.995] hover:-translate-y-0.5 hover:shadow-card-hover sm:p-6 ${theme.borderHoverClass}`}
                    >
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold text-ink-muted sm:text-xs">
                              PROJECT {project.number}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] ${theme.badgeClass}`}
                            >
                              {project.category}
                            </span>
                          </div>
                          <DomainArtwork domain={project.domain} className="mb-4 h-14" />
                          <h4 className="font-display text-lg font-bold text-ink sm:text-xl">
                            {project.name}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                            {project.overview}
                          </p>
                        </div>

                        <div className="mt-5 space-y-3.5 border-t border-line pt-4">
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink sm:text-xs"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="group/btn inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-xs font-semibold text-ink transition-colors active:scale-[0.98] hover:border-accent/45 hover:text-accent sm:w-auto sm:justify-start sm:gap-1.5 sm:border-0 sm:bg-transparent sm:px-0 sm:py-1"
                          >
                            <span>View Contributions ({project.contributions.length})</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Responsive Native <dialog> Engineering Breakdown Drawer (near-fullscreen sheet on mobile) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-drawer-title"
        onClose={() => setSelectedProject(null)}
        onClick={handleDialogClick}
        className="project-drawer fixed inset-0 z-[80] h-full w-full"
      >
        {selectedProject && (
          <div className="flex h-full w-full items-end justify-end md:items-stretch">
            <div className="drawer-panel relative flex h-[92dvh] max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-line-strong bg-surface-elevated text-ink shadow-glass md:h-full md:max-h-none md:max-w-xl md:rounded-l-3xl md:rounded-tr-none md:border-l md:border-t-0">
              {/* Mobile drag handle visual indicator */}
              <div className="flex justify-center pt-2.5 md:hidden" aria-hidden="true">
                <span className="h-1 w-10 rounded-full bg-line-strong" />
              </div>

              {/* Drawer Header */}
              <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4 sm:px-8 sm:py-5">
                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-ink-muted">
                      PROJECT {selectedProject.number}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium sm:text-[11px] ${
                        DOMAIN_THEME[selectedProject.domain].badgeClass
                      }`}
                    >
                      {selectedProject.category}
                    </span>
                  </div>
                  <h3
                    id="project-drawer-title"
                    className="font-display text-xl font-bold text-ink sm:text-2xl"
                  >
                    {selectedProject.name}
                  </h3>
                  <p
                    className={`mt-0.5 text-xs font-medium sm:text-sm ${
                      DOMAIN_THEME[selectedProject.domain].accentTextClass
                    }`}
                  >
                    {selectedProject.title}
                    {selectedProject.subtitle ? ` — ${selectedProject.subtitle}` : ''}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-colors active:scale-95 hover:border-accent/50 hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5 pb-[max(1.75rem,env(safe-area-inset-bottom,0px))] sm:space-y-6 sm:px-8 sm:py-6">
                <DomainArtwork domain={selectedProject.domain} className="h-16 sm:h-20" />

                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Overview
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {selectedProject.overview}
                  </p>
                  {selectedProject.note && (
                    <p className="mt-3 rounded-xl border border-line bg-surface-secondary/75 px-3.5 py-2.5 text-xs text-ink-muted">
                      Note: {selectedProject.note}
                    </p>
                  )}
                </div>

                <div>
                  <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Key Contributions & Engineering Details
                  </p>
                  <ul className="space-y-2.5">
                    {selectedProject.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            DOMAIN_THEME[selectedProject.domain].accentTextClass
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Engineering Focus
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.engineeringFocus.map((focus) => (
                      <span
                        key={focus}
                        className="rounded-lg bg-surface-secondary px-3 py-1.5 text-xs font-medium text-ink-secondary"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
