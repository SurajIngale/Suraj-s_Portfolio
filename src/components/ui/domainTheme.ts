import { ProjectDomain } from '../../types';

export interface DomainTheme {
  spotlightVar: string;
  badgeClass: string;
  accentTextClass: string;
  borderHoverClass: string;
  stripBgClass: string;
  strokeClass: string;
}

export const DOMAIN_THEME: Record<ProjectDomain, DomainTheme> = {
  fintech: {
    spotlightVar: '--accent-primary',
    badgeClass: 'border-accent/30 bg-accent/10 text-accent',
    accentTextClass: 'text-accent',
    borderHoverClass: 'hover:border-accent/50',
    stripBgClass: 'from-accent/10 via-accent/5 to-transparent',
    strokeClass: 'stroke-accent',
  },
  society: {
    spotlightVar: '--domain-sky',
    badgeClass: 'border-domain-sky/30 bg-domain-sky/10 text-domain-sky',
    accentTextClass: 'text-domain-sky',
    borderHoverClass: 'hover:border-domain-sky/50',
    stripBgClass: 'from-domain-sky/10 via-domain-sky/5 to-transparent',
    strokeClass: 'stroke-domain-sky',
  },
  enterprise: {
    spotlightVar: '--domain-indigo',
    badgeClass: 'border-domain-indigo/30 bg-domain-indigo/10 text-domain-indigo',
    accentTextClass: 'text-domain-indigo',
    borderHoverClass: 'hover:border-domain-indigo/50',
    stripBgClass: 'from-domain-indigo/10 via-domain-indigo/5 to-transparent',
    strokeClass: 'stroke-domain-indigo',
  },
  ai: {
    spotlightVar: '--domain-amber',
    badgeClass: 'border-domain-amber/30 bg-domain-amber/10 text-domain-amber',
    accentTextClass: 'text-domain-amber',
    borderHoverClass: 'hover:border-domain-amber/50',
    stripBgClass: 'from-domain-amber/10 via-domain-amber/5 to-transparent',
    strokeClass: 'stroke-domain-amber',
  },
  ecommerce: {
    spotlightVar: '--domain-emerald',
    badgeClass: 'border-domain-emerald/30 bg-domain-emerald/10 text-domain-emerald',
    accentTextClass: 'text-domain-emerald',
    borderHoverClass: 'hover:border-domain-emerald/50',
    stripBgClass: 'from-domain-emerald/10 via-domain-emerald/5 to-transparent',
    strokeClass: 'stroke-domain-emerald',
  },
  scheduling: {
    spotlightVar: '--accent-primary',
    badgeClass: 'border-accent/25 bg-accent/10 text-accent',
    accentTextClass: 'text-accent',
    borderHoverClass: 'hover:border-accent/45',
    stripBgClass: 'from-accent/10 via-transparent to-transparent',
    strokeClass: 'stroke-accent',
  },
};

