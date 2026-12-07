import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from '../components/motion/Reveal';
import { MagneticWrap } from '../components/ui/MagneticWrap';
import { ResumeButton } from '../components/ui/ResumeButton';
import { SectionHeader } from '../components/ui/SectionHeader';

const legacyCopy = (text: string): boolean => {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
};

export const Contact: React.FC = () => {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [liveMessage, setLiveMessage] = useState('');
  const timerRef = useRef<number | null>(null);
  const lastAnnouncementRef = useRef('');

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const announce = (msg: string) => {
    const nextMsg = msg === lastAnnouncementRef.current ? `${msg}\u00A0` : msg;
    lastAnnouncementRef.current = msg;
    setLiveMessage('');
    window.requestAnimationFrame(() => setLiveMessage(nextMsg));
  };

  const handleCopyEmail = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    let ok = false;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      ok = true;
    } catch {
      ok = legacyCopy(PROFILE.email);
    }

    setCopyState(ok ? 'copied' : 'failed');
    announce(ok ? 'Email copied to clipboard' : 'Copy failed');

    timerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      setLiveMessage('');
    }, 2400);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        <div className="card-surface relative overflow-hidden p-5 sm:p-10 lg:p-14">
          {/* Subtle theme-aware ambient glow + blueprint grid */}
          <div
            aria-hidden="true"
            className="blueprint-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_75%_at_80%_20%,#000_25%,transparent_85%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 85% 15%, rgb(var(--accent-primary) / 0.12), transparent 52%), radial-gradient(circle at 12% 88%, rgb(var(--domain-sky) / 0.08), transparent 48%)',
            }}
          />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent sm:mb-5 sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-domain-emerald opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-domain-emerald" />
                </span>
                <span>{PROFILE.availability}</span>
              </div>

              <SectionHeader
                eyebrow="Get in Touch"
                title="Let's Build Something Meaningful."
                description="I'm open to exciting software development opportunities, challenging engineering problems, meaningful collaborations, and professional connections."
              />

              {/* Target Roles */}
              <Reveal>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted sm:mb-2.5 sm:text-xs">
                  Target Roles
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {PROFILE.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-line bg-surface-secondary px-2.5 py-1.5 text-xs font-medium text-ink sm:px-3"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Action Buttons — full-width stacked on narrow phones, inline wrap on sm+ */}
              <Reveal
                delay={0.05}
                className="mt-6 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center sm:mt-8 sm:gap-3.5"
              >
                <MagneticWrap className="w-full min-[460px]:w-auto">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white shadow-sm transition-all active:scale-[0.98] hover:bg-accent-hover hover:shadow-card dark:text-slate-950 min-[460px]:w-auto sm:text-base"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send an Email</span>
                  </a>
                </MagneticWrap>

                <ResumeButton
                  variant="secondary"
                  size="md"
                  label="Download Resume"
                  className="w-full min-[460px]:w-auto"
                />

                {/* Accessible Copy Email Button + Separate Live Region */}
                <div className="relative inline-flex w-full items-center min-[460px]:w-auto">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-line-strong bg-canvas/85 px-4 py-2.5 font-mono text-xs font-medium text-ink transition-colors active:scale-[0.98] hover:border-accent/55 hover:text-accent min-[460px]:w-auto sm:text-sm"
                  >
                    {copyState === 'copied' ? (
                      <Check className="h-4 w-4 text-domain-emerald" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                    )}
                    <span>
                      {copyState === 'copied'
                        ? 'Copied'
                        : copyState === 'failed'
                          ? 'Copy failed'
                          : 'Copy Email'}
                    </span>
                  </button>
                  <span role="status" aria-live="polite" className="sr-only">
                    {liveMessage}
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Direct Links Card */}
            <div className="min-w-0 lg:col-span-5">
              <Reveal
                delay={0.1}
                className="space-y-2.5 rounded-2xl border border-line bg-surface-secondary/70 p-3.5 backdrop-blur-sm sm:space-y-3 sm:p-6"
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3.5 transition-all active:scale-[0.99] hover:border-accent/50 hover:shadow-sm sm:p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-secondary text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase text-ink-muted sm:text-[11px]">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-ink">{PROFILE.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3.5 transition-all active:scale-[0.99] hover:border-accent/50 hover:shadow-sm sm:p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-secondary text-accent">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase text-ink-muted sm:text-[11px]">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-ink">Connect on LinkedIn</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3.5 transition-all active:scale-[0.99] hover:border-accent/50 hover:shadow-sm sm:p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-secondary text-accent">
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase text-ink-muted sm:text-[11px]">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-medium text-ink">Explore GitHub</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <div className="flex items-center gap-2.5 px-2 pt-1.5 text-xs text-ink-muted">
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
