import React from 'react';
import { Reveal } from '../motion/Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  const isCentered = align === 'center';

  return (
    <Reveal
      className={`mb-7 sm:mb-12 ${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-2.5 inline-flex items-center gap-2.5 sm:mb-3 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-5 bg-accent/70 sm:w-6" aria-hidden="true" />
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs sm:tracking-[0.2em]">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-display text-[clamp(1.65rem,1.25rem+1.8vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-secondary sm:mt-4 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
};
