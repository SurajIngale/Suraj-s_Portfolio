import React from 'react';
import { Mail, Linkedin, Github, MapPin, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ResumeButton } from '../components/ui/ResumeButton';
import { Reveal } from '../components/motion/Reveal';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        <div className="card-surface p-8 sm:p-12 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Get in Touch"
                title="Let's Build Something Meaningful."
                description="I'm open to exciting software development opportunities, challenging engineering problems, meaningful collaborations, and professional connections."
              />

              {/* Target Roles */}
              <Reveal>
                <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Target Roles
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-line bg-surface-secondary px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Action Buttons */}
              <Reveal delay={0.05} className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-accent-hover dark:text-slate-950 sm:text-base"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <ResumeButton variant="secondary" size="md" label="Download Resume" />
              </Reveal>
            </div>

            {/* Direct Links Card */}
            <div className="lg:col-span-5">
              <Reveal delay={0.1} className="space-y-3 rounded-2xl border border-line bg-surface-secondary/60 p-6">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-accent/50"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[11px] uppercase text-ink-muted">Email</p>
                      <p className="text-sm font-medium text-ink">{PROFILE.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-accent/50"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[11px] uppercase text-ink-muted">LinkedIn</p>
                      <p className="text-sm font-medium text-ink">Connect on LinkedIn</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-accent/50"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[11px] uppercase text-ink-muted">GitHub</p>
                      <p className="text-sm font-medium text-ink">Explore GitHub</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-3 px-2 pt-2 text-xs text-ink-muted">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
