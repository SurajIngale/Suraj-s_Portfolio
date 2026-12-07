import React from 'react';
import {
  Bug,
  Building2,
  Database,
  GitBranch,
  Landmark,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { ENGINEERING_CAPABILITIES } from '../data/skills';
import { Reveal } from '../components/motion/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const iconMap: Record<string, LucideIcon> = {
  Landmark,
  ShieldCheck,
  Building2,
  Database,
  GitBranch,
  Bug,
};

const capabilityStyles: Record<
  string,
  { spotlightVar: string; iconColor: string; strokeColor: string }
> = {
  'financial-systems': {
    spotlightVar: '--accent-primary',
    iconColor: 'text-accent',
    strokeColor: 'stroke-accent',
  },
  'auth-security': {
    spotlightVar: '--domain-emerald',
    iconColor: 'text-domain-emerald',
    strokeColor: 'stroke-domain-emerald',
  },
  'multi-tenant': {
    spotlightVar: '--domain-indigo',
    iconColor: 'text-domain-indigo',
    strokeColor: 'stroke-domain-indigo',
  },
  'database-engineering': {
    spotlightVar: '--domain-sky',
    iconColor: 'text-domain-sky',
    strokeColor: 'stroke-domain-sky',
  },
  'api-integration': {
    spotlightVar: '--accent-primary',
    iconColor: 'text-accent',
    strokeColor: 'stroke-accent',
  },
  'debugging-reliability': {
    spotlightVar: '--domain-amber',
    iconColor: 'text-domain-amber',
    strokeColor: 'stroke-domain-amber',
  },
};

const renderCornerMotif = (id: string, strokeClass: string) => {
  switch (id) {
    case 'financial-systems':
      return (
        <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-20 sm:w-20" aria-hidden="true">
          <path
            d="M8 62 L28 44 L44 52 L72 22"
            className={`${strokeClass}/25 fill-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
            strokeWidth="1.5"
          />
          <circle cx="72" cy="22" r="2.5" className={`${strokeClass}/40 fill-none`} strokeWidth="1.5" />
        </svg>
      );
    case 'auth-security':
      return (
        <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-20 sm:w-20" aria-hidden="true">
          <circle cx="58" cy="22" r="14" className={`${strokeClass}/20 fill-none`} strokeWidth="1.3" />
          <circle
            cx="58"
            cy="22"
            r="24"
            className={`${strokeClass}/15 fill-none transition-transform duration-500 origin-[58px_22px] group-hover:scale-105`}
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
        </svg>
      );
    case 'multi-tenant':
      return (
        <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-20 sm:w-20" aria-hidden="true">
          <rect x="34" y="10" width="16" height="16" rx="4" className={`${strokeClass}/25 fill-none`} strokeWidth="1.2" />
          <rect x="54" y="10" width="16" height="16" rx="4" className={`${strokeClass}/20 fill-none`} strokeWidth="1.2" />
          <rect x="44" y="30" width="26" height="16" rx="4" className={`${strokeClass}/20 fill-none`} strokeWidth="1.2" />
        </svg>
      );
    case 'database-engineering':
      return (
        <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-20 sm:w-20" aria-hidden="true">
          <ellipse cx="56" cy="18" rx="16" ry="6" className={`${strokeClass}/25 fill-none`} strokeWidth="1.2" />
          <path d="M40 18 V34 C40 37.3 47.2 40 56 40 C64.8 40 72 37.3 72 34 V18" className={`${strokeClass}/20 fill-none`} strokeWidth="1.2" />
        </svg>
      );
    case 'api-integration':
      return (
        <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-20 sm:w-20" aria-hidden="true">
          <circle cx="32" cy="24" r="4" className={`${strokeClass}/30 fill-none`} strokeWidth="1.3" />
          <circle cx="64" cy="24" r="4" className={`${strokeClass}/30 fill-none`} strokeWidth="1.3" />
          <circle cx="52" cy="48" r="4" className={`${strokeClass}/30 fill-none`} strokeWidth="1.3" />
          <path d="M36 24 H60 M34 27 L49 45" className={`${strokeClass}/20 fill-none`} strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-20 sm:w-20" aria-hidden="true">
          <path d="M22 18 H68 M34 30 H68 M46 42 H68" className={`${strokeClass}/20 fill-none`} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
};

export const EngineeringHighlights: React.FC = () => {
  return (
    <section
      id="highlights"
      className="section-padding relative border-b border-line bg-surface-secondary/40"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Engineering Highlights"
          title="Beyond Writing Code"
          description="Practical engineering capabilities built through production financial platforms, multi-tenant systems, and backend services."
        />

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_CAPABILITIES.map((item, index) => {
            const Icon = iconMap[item.iconName] || Database;
            const style = capabilityStyles[item.id] || capabilityStyles['financial-systems'];

            return (
              <Reveal key={item.id} delay={index * 0.03}>
                <SpotlightCard
                  spotlightVar={style.spotlightVar}
                  className="flex h-full flex-col p-4 transition-transform active:scale-[0.995] hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover sm:p-6"
                >
                  <div className="pointer-events-none absolute right-2 top-2 opacity-75">
                    {renderCornerMotif(item.id, style.strokeColor)}
                  </div>

                  <div className="relative z-10 flex h-full flex-col">
                    <div
                      className={`mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-secondary transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 sm:mb-4 sm:h-11 sm:w-11 ${style.iconColor}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-[1.05rem] font-bold text-ink sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:mt-2.5">
                      {item.description}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
