import React from 'react';

interface MonogramLogoProps {
  showName?: boolean;
  className?: string;
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({
  showName = true,
  className = '',
}) => {
  return (
    <span className={`group inline-flex items-center gap-2 sm:gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line-strong bg-surface font-display text-xs font-bold tracking-tight text-ink shadow-sm transition-all duration-300 group-hover:border-accent/60 group-hover:shadow-card sm:h-9 sm:w-9 sm:text-sm"
      >
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="relative transition-transform duration-300 group-hover:scale-105">
          SI<span className="text-accent">.</span>
        </span>
      </span>
      {showName && (
        <span className="whitespace-nowrap font-display text-[0.95rem] font-semibold tracking-tight text-ink transition-colors group-hover:text-accent sm:text-lg">
          Suraj Ingale
        </span>
      )}
    </span>
  );
};
