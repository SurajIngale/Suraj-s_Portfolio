import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, CheckCircle2, Info } from 'lucide-react';
import { downloadResume } from '../../utils/resume';

interface ResumeButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
  compactMobile?: boolean;
}

export const ResumeButton: React.FC<ResumeButtonProps> = ({
  variant = 'secondary',
  size = 'md',
  label = 'Download Resume',
  className = '',
  compactMobile = false,
}) => {
  const [status, setStatus] = useState<'idle' | 'checking' | 'available' | 'unavailable'>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => {
      setFeedback(null);
      setStatus('idle');
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const handleClick = async () => {
    if (status === 'checking') return;
    setStatus('checking');
    const result = await downloadResume();
    setStatus(result.available ? 'available' : 'unavailable');
    setFeedback(result.message);
  };

  const baseStyles = `group inline-flex min-h-[44px] items-center justify-center rounded-xl font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60 ${
    compactMobile ? 'gap-1.5 sm:gap-2' : 'gap-2'
  }`;

  const variantStyles = {
    primary: 'bg-accent text-white dark:text-slate-950 hover:bg-accent-hover shadow-sm hover:shadow-card',
    secondary:
      'border border-line-strong bg-surface text-ink hover:border-accent/55 hover:bg-surface-secondary',
    ghost: 'text-ink-secondary hover:text-ink hover:bg-surface-secondary',
  }[variant];

  const sizeStyles = {
    sm: 'px-3.5 py-2 text-sm',
    md: compactMobile
      ? 'whitespace-nowrap px-2.5 py-2.5 text-[12px] min-[375px]:px-3.5 min-[375px]:text-[13px] sm:px-5 sm:py-3 sm:text-base'
      : 'px-5 py-3 text-sm sm:text-base',
  }[size];

  const toastNode =
    feedback && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom,0px))] left-4 right-4 z-[70] flex items-start gap-2.5 rounded-xl border border-line-strong bg-surface-elevated p-4 text-sm text-ink shadow-glass sm:left-auto sm:right-5 sm:max-w-sm"
          >
            {status === 'available' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            )}
            <div className="space-y-1">
              <p className="font-medium leading-snug text-ink">{feedback}</p>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={status === 'checking'}
        aria-label={label}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
      >
        <Download
          className={`shrink-0 transition-transform duration-200 ${
            compactMobile ? 'h-3.5 w-3.5 sm:h-4 sm:w-4' : 'h-4 w-4'
          } ${
            status === 'checking'
              ? 'animate-bounce'
              : 'group-hover:translate-y-0.5'
          }`}
          aria-hidden="true"
        />
        <span>{status === 'checking' ? 'Checking...' : label}</span>
      </button>
      {toastNode}
    </>
  );
};
