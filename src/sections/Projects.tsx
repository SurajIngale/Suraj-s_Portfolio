import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Layers, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Project } from '../types';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProjectVisual } from '../components/ui/ProjectVisual';
import { Reveal } from '../components/motion/Reveal';

const categoryBadgeClass = (category: Project['category']) => {
  switch (category) {
    case 'Professional Project':
      return 'border-accent/30 bg-accent/10 text-accent';
    case 'Personal Project':
      return 'border-line bg-surface-secondary text-ink';
    case 'Internship Project':
      return 'border-line bg-surface-secondary text-ink-secondary';
  }
};

export const Projects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('smart-bachat-gat');

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const compactProjects = PROJECTS.filter((p) => !p.featured);

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="section-padding border-b border-line bg-surface-secondary/35">
      <div className="section-container">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Production Systems & Engineering Work"
          description="A selection of enterprise platforms, backend services, and personal engineering projects. Visuals below are conceptual architecture diagrams rather than application screenshots."
        />

        {/* Primary 4 Featured Projects */}
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            const panelId = `project-details-${project.id}`;

            return (
              <Reveal key={project.id} delay={index * 0.05}>
                <article className="card-surface flex h-full flex-col p-6 transition-all duration-200 hover:border-accent/40 sm:p-7">
                  {/* Top Meta Row */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-ink-muted">
                      PROJECT {project.number}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${categoryBadgeClass(
                        project.category
                      )}`}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Conceptual Visual */}
                  <ProjectVisual type={project.diagramType} number={project.number} />

                  {/* Title & Overview */}
                  <div className="mt-5">
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {project.title}
                      {project.subtitle ? ` — ${project.subtitle}` : ''}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {project.overview}
                    </p>
                    {project.note && (
                      <p className="mt-2.5 rounded-lg border border-line bg-surface-secondary/70 px-3 py-2 text-xs text-ink-muted">
                        Note: {project.note}
                      </p>
                    )}
                  </div>

                  {/* Engineering Focus */}
                  <div className="mt-5">
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Engineering Focus
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.engineeringFocus.map((focus) => (
                        <span
                          key={focus}
                          className="rounded-md bg-surface-secondary px-2.5 py-1 text-xs font-medium text-ink-secondary"
                        >
                          {focus}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-4">
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Technology Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Contributions */}
                  <div className="mt-6 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={() => toggleProject(project.id)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between rounded-lg py-1 text-left text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span>Key Contributions & Engineering Details</span>
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <div id={panelId} className="mt-3 space-y-2">
                        <ul className="space-y-2">
                          {project.contributions.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                            >
                              <CheckCircle2
                                className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Compact Internship Projects */}
        <div className="mt-12">
          <h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Additional Internship Projects
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {compactProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.05}>
                <article className="card-surface flex h-full flex-col justify-between p-6 transition-colors hover:border-accent/40">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-ink-muted">
                        PROJECT {project.number}
                      </span>
                      <span className="rounded-full border border-line bg-surface-secondary px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
                        {project.category}
                      </span>
                    </div>
                    <h4 className="font-display text-xl font-bold text-ink">
                      {project.name}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {project.overview}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
