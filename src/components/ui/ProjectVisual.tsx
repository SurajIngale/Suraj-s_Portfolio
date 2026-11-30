import React from 'react';
import { Project } from '../../types';

interface ProjectVisualProps {
  type: Project['diagramType'];
  number: string;
}

/**
 * Conceptual architectural illustrations representing system domains without
 * implying actual application screenshots.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ type, number }) => {
  const renderDiagram = () => {
    switch (type) {
      case 'fintech':
        return (
          <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
            <rect x="16" y="20" width="56" height="32" rx="6" className="fill-surface stroke-accent/50" strokeWidth="1.5" />
            <rect x="92" y="20" width="56" height="32" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <rect x="168" y="20" width="56" height="32" rx="6" className="fill-surface stroke-accent/50" strokeWidth="1.5" />
            <rect x="54" y="72" width="132" height="30" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <path d="M72 36 H92 M148 36 H168 M44 52 V87 H54 M196 52 V87 H186" className="stroke-accent/60" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
            <text x="44" y="40" textAnchor="middle" className="fill-ink font-mono text-[9px]">LOANS</text>
            <text x="120" y="40" textAnchor="middle" className="fill-ink font-mono text-[9px]">EMI ENGINE</text>
            <text x="196" y="40" textAnchor="middle" className="fill-ink font-mono text-[9px]">LEDGER</text>
            <text x="120" y="90" textAnchor="middle" className="fill-ink-secondary font-mono text-[9px]">POSTGRES · PRISMA · REDIS</text>
          </svg>
        );
      case 'society':
        return (
          <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
            <circle cx="48" cy="60" r="22" className="fill-surface stroke-accent/60" strokeWidth="1.5" />
            <rect x="92" y="24" width="60" height="28" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <rect x="92" y="68" width="60" height="28" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <rect x="174" y="44" width="50" height="32" rx="6" className="fill-surface stroke-accent/50" strokeWidth="1.5" />
            <path d="M70 60 L92 38 M70 60 L92 82 M152 38 L174 56 M152 82 L174 64" className="stroke-accent/60" strokeWidth="1.5" fill="none" />
            <text x="48" y="63" textAnchor="middle" className="fill-ink font-mono text-[8px]">GATE</text>
            <text x="122" y="41" textAnchor="middle" className="fill-ink font-mono text-[8px]">JWT / OTP</text>
            <text x="122" y="85" textAnchor="middle" className="fill-ink font-mono text-[8px]">GOLANG API</text>
            <text x="199" y="63" textAnchor="middle" className="fill-ink-secondary font-mono text-[8px]">PGSQL</text>
          </svg>
        );
      case 'enterprise':
        return (
          <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
            <rect x="70" y="14" width="100" height="26" rx="6" className="fill-surface stroke-accent/60" strokeWidth="1.5" />
            <rect x="20" y="68" width="58" height="34" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <rect x="91" y="68" width="58" height="34" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <rect x="162" y="68" width="58" height="34" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <path d="M120 40 V68 M120 54 H49 V68 M120 54 H191 V68" className="stroke-accent/60" strokeWidth="1.5" fill="none" />
            <text x="120" y="30" textAnchor="middle" className="fill-ink font-mono text-[9px]">SUPER ADMIN · RBAC</text>
            <text x="49" y="88" textAnchor="middle" className="fill-ink-secondary font-mono text-[8px]">TENANT A</text>
            <text x="120" y="88" textAnchor="middle" className="fill-ink-secondary font-mono text-[8px]">TENANT B</text>
            <text x="191" y="88" textAnchor="middle" className="fill-ink-secondary font-mono text-[8px]">TENANT C</text>
          </svg>
        );
      case 'ai':
        return (
          <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
            <circle cx="120" cy="60" r="26" className="fill-surface stroke-accent/70" strokeWidth="1.5" />
            <circle cx="120" cy="60" r="38" className="fill-none stroke-accent/25" strokeWidth="1" strokeDasharray="4 4" />
            <rect x="18" y="24" width="54" height="24" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <rect x="18" y="72" width="54" height="24" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <rect x="168" y="48" width="54" height="24" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <path d="M72 36 L96 52 M72 84 L96 68 M146 60 H168" className="stroke-accent/60" strokeWidth="1.5" fill="none" />
            <text x="120" y="63" textAnchor="middle" className="fill-ink font-mono text-[9px]">GEMINI</text>
            <text x="45" y="39" textAnchor="middle" className="fill-ink-secondary font-mono text-[8px]">VOICE/VID</text>
            <text x="45" y="87" textAnchor="middle" className="fill-ink-secondary font-mono text-[8px]">THREE.JS</text>
            <text x="195" y="63" textAnchor="middle" className="fill-ink-secondary font-mono text-[8px]">IPC TOOLS</text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
            <rect x="24" y="36" width="60" height="48" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
            <rect x="156" y="36" width="60" height="48" rx="6" className="fill-surface stroke-accent/50" strokeWidth="1.5" />
            <path d="M84 60 H156" className="stroke-accent/60" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="54" y="63" textAnchor="middle" className="fill-ink font-mono text-[9px]">REACT UI</text>
            <text x="186" y="63" textAnchor="middle" className="fill-ink font-mono text-[9px]">MONGO API</text>
          </svg>
        );
    }
  };

  return (
    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-surface-secondary/70 p-3">
      <span className="pointer-events-none absolute left-3 top-2.5 font-mono text-[11px] font-medium text-ink-muted">
        ARCH // {number}
      </span>
      <span className="pointer-events-none absolute right-3 top-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
        Conceptual Diagram
      </span>
      <div className="mt-3 h-28 w-full max-w-[260px]">{renderDiagram()}</div>
    </div>
  );
};

