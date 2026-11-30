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
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface font-display text-sm font-bold tracking-tight text-ink shadow-sm transition-colors"
      >
        SI<span className="text-accent">.</span>
      </span>
      {showName && (
        <span className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
          Suraj Ingale
        </span>
      )}
    </span>
  );
};

