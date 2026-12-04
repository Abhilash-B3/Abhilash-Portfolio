import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const Navbar = memo(function Navbar() {
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const overDarkHero = !scrolled && !mobileOpen;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-200 ${
        overDarkHero
          ? 'border-b border-white/10 bg-[#0A1324]/92 backdrop-blur-md'
          : 'border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(10,19,36,0.05)]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-4 sm:gap-6 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className={`font-display text-[15.5px] font-bold tracking-[0.07em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
            overDarkHero
              ? 'text-white hover:text-[#8BB8F0]'
              : 'text-[#0A1324] hover:text-[#3B69B0]'
          }`}
        >
          {PROFILE.brandMark}
        </a>

        {/* Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 text-[13.5px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  overDarkHero
                    ? isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-300 hover:text-white'
                    : isActive
                    ? 'text-[#0A1324] font-semibold'
                    : 'text-[#5D697A] hover:text-[#0A1324]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'nav-active-line'}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full ${
                      overDarkHero ? 'bg-[#6EA0E6]' : 'bg-[#3B69B0]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
              overDarkHero
                ? 'bg-white text-[#0A1324] hover:bg-[#E2E8F0]'
                : 'bg-[#0A1324] text-white hover:bg-[#3B69B0]'
            }`}
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors xl:hidden ${
              overDarkHero
                ? 'border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10'
                : 'border-[#E2E8F0] bg-white text-[#0A1324] hover:border-[#3B69B0] hover:text-[#3B69B0]'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.9} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.9} />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#E2E8F0] bg-white px-5 pb-6 pt-4 shadow-[0_18px_36px_rgba(10,19,36,0.1)] xl:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="grid grid-cols-1 gap-1 sm:grid-cols-2"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-[14.5px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF4FC] text-[#0A1324] font-semibold'
                        : 'text-[#5D697A] hover:bg-[#F4F6FA] hover:text-[#0A1324]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#3B69B0]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-[#E2E8F0] pt-4 sm:hidden">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A1324] px-4 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#3B69B0]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
});
