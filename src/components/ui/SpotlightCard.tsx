import React, { useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** CSS RGB triplet variable name without rgb(), e.g. '--accent-primary' or '--domain-indigo' */
  spotlightVar?: string;
  /** Intensity of radial spotlight */
  spotlightOpacity?: number;
  className?: string;
  as?: 'div' | 'article';
}

/**
 * Interactive card surface with cursor-following radial illumination on fine-pointer
 * hover devices. Mutates CSS variables directly on the DOM node to avoid re-renders.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  spotlightVar = '--accent-primary',
  spotlightOpacity = 0.11,
  className = '',
  as = 'div',
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (e.pointerType !== 'mouse') return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    node.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    node.style.setProperty('--spot-active', '1');
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty('--spot-active', '0');
  };

  const Component = as;

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`card-surface group relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-active, 0)',
          background: `radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(var(${spotlightVar}) / ${spotlightOpacity}), transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};

