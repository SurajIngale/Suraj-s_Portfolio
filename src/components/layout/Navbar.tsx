import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { Theme } from '../../types';
import { MonogramLogo } from '../ui/MonogramLogo';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [supportsNativeScrollTimeline, setSupportsNativeScrollTimeline] = useState(true);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setSupportsNativeScrollTimeline(
      typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('animation-timeline', 'scroll()')
    );
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      if (!supportsNativeScrollTimeline && !prefersReducedMotion) {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0);
      }

      const triggerY = scrollY + window.innerHeight * 0.34;
      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;

      if (atBottom) {
        setActiveHref('#contact');
        return;
      }

      let current = NAV_ITEMS[0].href;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.href.slice(1));
        if (el && el.offsetTop <= triggerY) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [supportsNativeScrollTimeline, prefersReducedMotion]);

  // Background scroll lock + focus management + Escape/outside-click handling for mobile menu
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      firstMenuLinkRef.current?.focus();
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    setActiveHref(href);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'px-3 pt-[max(0.5rem,env(safe-area-inset-top,0px))] sm:px-6 sm:pt-[max(0.75rem,env(safe-area-inset-top,0px))] lg:px-8'
          : 'px-0 pt-[env(safe-area-inset-top,0px)]'
      }`}
    >
      {/* Dimmed mobile backdrop behind open drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? undefined : { opacity: 0 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setIsMobileMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
            className="fixed inset-0 -z-10 bg-slate-950/35 backdrop-blur-[2px] md:hidden"
          />
        )}
      </AnimatePresence>

      <div
        className={`relative mx-auto overflow-hidden transition-all duration-300 ${
          isScrolled
            ? 'max-w-portfolio rounded-2xl border border-line-strong/80 bg-surface-elevated/90 shadow-glass backdrop-blur-xl'
            : 'max-w-full border-b border-line/60 bg-canvas/80 backdrop-blur-md'
        }`}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-portfolio items-center justify-between gap-2 transition-all duration-300 ${
            isScrolled
              ? 'h-14 px-3.5 sm:h-16 sm:px-6'
              : 'h-14 px-4 sm:h-20 sm:px-6 lg:px-8'
          }`}
        >
          <a
            href="#hero"
            onClick={() => handleNavClick('#hero')}
            className="min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label="Suraj Ingale — Back to top"
          >
            <MonogramLogo />
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex items-center rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-accent' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {isActive &&
                      (prefersReducedMotion ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-xl border border-accent/20 bg-accent/10"
                        />
                      ) : (
                        <motion.span
                          layoutId="navbar-active-pill"
                          aria-hidden="true"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-xl border border-accent/20 bg-accent/10"
                        />
                      ))}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink"
            >
              <span
                className={`inline-flex transition-transform duration-300 ${
                  prefersReducedMotion ? '' : 'hover:rotate-12'
                }`}
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-domain-amber" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            <a
              href="#contact"
              onClick={() => handleNavClick('#contact')}
              className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-hover hover:shadow-card dark:text-slate-950"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Mobile Controls — 44x44 minimum comfortable touch targets */}
          <div className="flex shrink-0 items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-colors active:scale-95 hover:text-ink"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-domain-amber" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors active:scale-95 hover:bg-surface-secondary"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Thin Page Scroll Progress Bar */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-line/40"
          >
            <div
              className={`h-full bg-gradient-to-r from-accent via-domain-sky to-accent ${
                supportsNativeScrollTimeline ? 'scroll-progress-native' : 'origin-left'
              }`}
              style={
                supportsNativeScrollTimeline
                  ? undefined
                  : { transform: `scaleX(${scrollProgress})` }
              }
            />
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-line-strong bg-surface-elevated/95 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] pt-3 shadow-glass backdrop-blur-xl md:hidden ${
              isScrolled ? 'mx-auto max-w-portfolio' : 'mx-3'
            }`}
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <a
                      ref={idx === 0 ? firstMenuLinkRef : undefined}
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors active:bg-surface-secondary ${
                        isActive
                          ? 'border border-accent/25 bg-accent/10 text-accent'
                          : 'text-ink-secondary hover:bg-surface-secondary hover:text-ink'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-line pt-4">
              <a
                href="#contact"
                onClick={() => handleNavClick('#contact')}
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 active:scale-[0.98] hover:bg-accent-hover dark:text-slate-950"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
