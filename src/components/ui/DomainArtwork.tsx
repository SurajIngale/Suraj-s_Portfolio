import React from 'react';
import { ProjectDomain } from '../../types';
import { DOMAIN_THEME } from './domainTheme';

interface DomainArtworkProps {
  domain: ProjectDomain;
  className?: string;
}

/**
 * Purely abstract geometric domain artwork used as editorial texture on project cards.
 * Intentionally avoids architecture claims or mock UI screenshots.
 */
export const DomainArtwork: React.FC<DomainArtworkProps> = ({ domain, className = '' }) => {
  const { strokeClass } = DOMAIN_THEME[domain];

  const renderPattern = () => {
    switch (domain) {
      case 'fintech':
        return (
          <svg viewBox="0 0 280 96" className="h-full w-full" aria-hidden="true">
            <path
              d="M0 72 Q 55 32, 110 56 T 220 34 T 280 20"
              className={`${strokeClass}/45 fill-none transition-transform duration-500 group-hover:translate-x-1`}
              strokeWidth="1.5"
            />
            <path
              d="M0 84 Q 70 46, 140 66 T 280 38"
              className={`${strokeClass}/25 fill-none`}
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <circle cx="110" cy="56" r="3" className={`${strokeClass} fill-surface`} strokeWidth="1.5" />
            <circle cx="220" cy="34" r="3.5" className={`${strokeClass} fill-surface`} strokeWidth="1.5" />
          </svg>
        );
      case 'society':
        return (
          <svg viewBox="0 0 280 96" className="h-full w-full" aria-hidden="true">
            <circle cx="220" cy="48" r="38" className={`${strokeClass}/20 fill-none`} strokeWidth="1.2" />
            <circle
              cx="220"
              cy="48"
              r="26"
              className={`${strokeClass}/35 fill-none transition-transform duration-500 origin-[220px_48px] group-hover:scale-105`}
              strokeWidth="1.4"
              strokeDasharray="6 4"
            />
            <circle cx="220" cy="48" r="12" className={`${strokeClass}/55 fill-none`} strokeWidth="1.5" />
            <line x1="16" y1="48" x2="182" y2="48" className={`${strokeClass}/25`} strokeWidth="1.2" strokeDasharray="3 4" />
          </svg>
        );
      case 'enterprise':
        return (
          <svg viewBox="0 0 280 96" className="h-full w-full" aria-hidden="true">
            <rect x="132" y="14" width="44" height="28" rx="6" className={`${strokeClass}/30 fill-none`} strokeWidth="1.3" />
            <rect
              x="184"
              y="14"
              width="76"
              height="28"
              rx="6"
              className={`${strokeClass}/45 fill-none transition-transform duration-500 group-hover:-translate-y-0.5`}
              strokeWidth="1.4"
            />
            <rect x="156" y="52" width="104" height="30" rx="6" className={`${strokeClass}/25 fill-none`} strokeWidth="1.3" />
            <path d="M16 48 H120" className={`${strokeClass}/20`} strokeWidth="1.2" strokeDasharray="3 4" />
          </svg>
        );
      case 'ai':
        return (
          <svg viewBox="0 0 280 96" className="h-full w-full" aria-hidden="true">
            <ellipse
              cx="210"
              cy="48"
              rx="52"
              ry="20"
              transform="rotate(-16 210 48)"
              className={`${strokeClass}/35 fill-none transition-transform duration-700 origin-[210px_48px] group-hover:rotate-3`}
              strokeWidth="1.4"
            />
            <ellipse
              cx="210"
              cy="48"
              rx="52"
              ry="20"
              transform="rotate(24 210 48)"
              className={`${strokeClass}/25 fill-none`}
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <circle cx="210" cy="48" r="6" className={`${strokeClass}/65 fill-surface`} strokeWidth="1.6" />
          </svg>
        );
      case 'ecommerce':
        return (
          <svg viewBox="0 0 280 96" className="h-full w-full" aria-hidden="true">
            <path d="M16 68 H264 M16 44 H264" className={`${strokeClass}/15`} strokeWidth="1" />
            <rect x="176" y="24" width="32" height="44" rx="6" className={`${strokeClass}/35 fill-none`} strokeWidth="1.4" />
            <rect x="218" y="34" width="32" height="34" rx="6" className={`${strokeClass}/50 fill-none`} strokeWidth="1.4" />
          </svg>
        );
      case 'scheduling':
        return (
          <svg viewBox="0 0 280 96" className="h-full w-full" aria-hidden="true">
            <line x1="20" y1="34" x2="260" y2="34" className={`${strokeClass}/20`} strokeWidth="1.2" />
            <line x1="20" y1="62" x2="260" y2="62" className={`${strokeClass}/20`} strokeWidth="1.2" />
            <rect x="150" y="26" width="54" height="16" rx="8" className={`${strokeClass}/45 fill-surface`} strokeWidth="1.4" />
            <rect x="190" y="54" width="66" height="16" rx="8" className={`${strokeClass}/30 fill-surface`} strokeWidth="1.3" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative h-20 w-full overflow-hidden rounded-xl border border-line/80 bg-gradient-to-br ${DOMAIN_THEME[domain].stripBgClass} ${className}`}
    >
      <div className="dot-matrix pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative h-full w-full">{renderPattern()}</div>
    </div>
  );
};
