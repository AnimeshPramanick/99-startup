import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { TinyBlossom } from './BrandMark';
import { SITE_CONFIG } from '../config/siteConfig';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#FAF6F0] to-[#F3ECE2]/55 pb-16 pt-8 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* Subtle organic atmospheric washes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#E2EBDD]/45 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -right-24 bottom-6 h-80 w-80 rounded-full bg-[#EDE3D5]/70 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E2EBDD]/85 px-4 py-1.5 text-xs font-medium tracking-wide text-[#42593B] ring-1 ring-[#65805B]/15">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_CONFIG.cityLabel}</span>
          </span>

          <h1 className="mt-6 font-display text-[clamp(2.75rem,1.8rem+3.4vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#30241E]">
            Good mood.
            <br />
            Great <em className="font-normal italic text-[#65805B]">mousse.</em>
          </h1>

          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#6F5D52] sm:text-lg">
            {SITE_CONFIG.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('#menu')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#30241E] px-7 py-3 text-sm font-medium text-[#FAF6F0] shadow-[0_10px_24px_-12px_rgba(48,36,30,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#65805B]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('#find-us')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[#DFD3C3] bg-[#FFFDF9] px-7 py-3 text-sm font-medium text-[#30241E] shadow-[0_6px_16px_-12px_rgba(48,36,30,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#65805B]/45 hover:bg-[#F3ECE2]/60"
            >
              <span>Find Our Cart</span>
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E7DDD0] pt-6 text-xs font-medium text-[#806D60] sm:text-sm">
            <span>4 Signature Flavours</span>
            <span className="inline-flex items-center gap-2">
              <TinyBlossom className="h-2.5 w-2.5 text-[#65805B]/70" />
              <span>Crafted Fresh Daily</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <TinyBlossom className="h-2.5 w-2.5 text-[#65805B]/70" />
              <span>4:00 PM – 8:30 PM</span>
            </span>
          </div>
        </motion.div>

        {/* Right Featured Image Card */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="rounded-[2rem] border border-[#E7DDD0] bg-[#FFFDF9] p-3 shadow-[0_24px_60px_-24px_rgba(48,36,30,0.18)] sm:p-4">
            <div className="group overflow-hidden rounded-[1.5rem] bg-[#F3ECE2]">
              <img
                src="/images/gallery-flatlay.jpg"
                alt="Overhead flatlay of all four 99 Startup mousse cups with pastel spoons"
                fetchPriority="high"
                width={960}
                height={780}
                className="aspect-[5/4.2] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-3 px-1.5 pb-1">
              <div className="flex items-center gap-2 text-sm font-medium text-[#30241E]">
                <TinyBlossom className="h-3 w-3 text-[#65805B]" />
                <span>{SITE_CONFIG.tagline}</span>
              </div>
              <span className="shrink-0 rounded-full bg-[#F3ECE2] px-3 py-1 text-xs font-medium text-[#6F5D52]">
                Evening Cart
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
