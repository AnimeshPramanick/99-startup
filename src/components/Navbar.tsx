import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Find Us', href: '#find-us' },
  { label: 'Bulk Orders', href: '#bulk-orders' },
];

export const Navbar: React.FC = () => {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E7DDD0]/90 bg-[#FAF6F0]/90 shadow-[0_6px_24px_-18px_rgba(48,36,30,0.18)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#FAF6F0]/80 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="group inline-flex items-center gap-2.5 text-[#30241E]"
        >
          <BrandMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-display text-lg font-semibold tracking-tight sm:text-xl">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="rounded-full px-4 py-2 text-sm font-medium text-[#6F5D52] transition-colors duration-200 hover:bg-[#F3ECE2] hover:text-[#30241E]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href="#find-us"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#find-us');
            }}
            className="hidden items-center gap-1.5 rounded-full bg-[#30241E] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] shadow-[0_6px_16px_-8px_rgba(48,36,30,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#65805B] md:inline-flex"
          >
            <span>Visit Maidan</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E7DDD0] bg-[#FFFDF9] text-[#30241E] transition-colors hover:bg-[#F3ECE2] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-[#E7DDD0] bg-[#FFFDF9]/98 px-4 pb-5 pt-2 shadow-[0_14px_30px_-18px_rgba(48,36,30,0.16)] backdrop-blur-md md:hidden"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-[#30241E] transition-colors hover:bg-[#F3ECE2]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#958275]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#find-us"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#find-us');
              }}
              className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#30241E] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#65805B]"
            >
              <span>Visit Maidan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
