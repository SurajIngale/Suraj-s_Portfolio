import React, { useState, useEffect } from 'react';
import { Download, CheckCircle2, Info } from 'lucide-react';
import { downloadResume } from '../../utils/resume';

interface ResumeButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
}

export const ResumeButton: React.FC<ResumeButtonProps> = ({
  variant = 'secondary',
  size = 'md',
  label = 'Download Resume',
  className = '',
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

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60';

  const variantStyles = {
    primary: 'bg-accent text-white dark:text-slate-950 hover:bg-accent-hover shadow-sm',
    secondary:
      'border border-line bg-surface text-ink hover:border-accent/50 hover:bg-surface-secondary',
    ghost: 'text-ink-secondary hover:text-ink hover:bg-surface-secondary',
  }[variant];

  const sizeStyles = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-3 text-sm sm:text-base',
  }[size];

  return (
    <div className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={handleClick}
        disabled={status === 'checking'}
        aria-label={label}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{status === 'checking' ? 'Checking...' : label}</span>
      </button>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-2.5 rounded-xl border border-line bg-surface p-4 text-sm text-ink shadow-lg"
        >
          {status === 'available' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          )}
          <div className="space-y-1">
            <p className="font-medium leading-snug text-ink">{feedback}</p>
          </div>
        </div>
      )}
    </div>
  );
};

