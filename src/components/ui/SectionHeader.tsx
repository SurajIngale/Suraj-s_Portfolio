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
      className={`mb-10 sm:mb-14 ${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-6 bg-accent/70" aria-hidden="true" />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
};
