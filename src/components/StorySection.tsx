import React from 'react';
import { TinyBlossom } from './BrandMark';
import { ScrollReveal } from './MotionPrimitives';
import { SITE_CONFIG } from '../config/siteConfig';

export const StorySection: React.FC = () => (
  <section id="story" className="bg-[#FAF6F0] py-20 sm:py-28">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 rounded-[2.25rem] border border-[#E7DDD0] bg-[#FFFDF9] p-5 shadow-[0_20px_50px_-28px_rgba(48,36,30,0.16)] sm:p-8 lg:grid-cols-12 lg:gap-14 lg:p-12">
        <ScrollReveal className="lg:col-span-6">
          <div className="group overflow-hidden rounded-[1.75rem] bg-[#F3ECE2]">
            <img
              src="/images/story-picnic.jpg"
              alt="Mousse cups arranged on a picnic cloth in sunlit park grass"
              loading="lazy"
              width={760}
              height={600}
              className="aspect-[4/3.2] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2EBDD]/80 px-3.5 py-1 text-xs font-medium text-[#42593B]">
            <TinyBlossom className="h-2.5 w-2.5" />
            <span>Our Story</span>
          </span>

          <h2 className="mt-4 font-display text-[clamp(1.9rem,1.4rem+1.8vw,2.85rem)] leading-[1.12] font-medium tracking-tight text-[#30241E]">
            Started small, built <em className="font-normal italic text-[#65805B]">one cup</em> at a
            time.
          </h2>

          <div className="mt-6 max-w-[52ch] space-y-4 text-base leading-relaxed text-[#6F5D52]">
            <p>
              Some of the sweetest ideas begin simply.{' '}
              <strong className="font-semibold text-[#30241E]">{SITE_CONFIG.brandName}</strong> is
              our independent dessert cart bringing creamy, layered mousse cups to the open evenings
              of Maidan, Kolkata.
            </p>
            <p>
              No big storefront, no fuss — just four comforting flavours crafted to make an ordinary
              afternoon feel a little softer and sweeter.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-medium text-[#6F5D52]">
            <span className="rounded-full bg-[#F3ECE2] px-3.5 py-1.5 text-[#30241E]">
              {SITE_CONFIG.cityLabel}
            </span>
            <span className="rounded-full bg-[#E2EBDD]/70 px-3.5 py-1.5 text-[#42593B]">
              {SITE_CONFIG.tagline}
            </span>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);
