import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon, TinyBlossom } from './BrandMark';
import { ScrollReveal } from './MotionPrimitives';
import { SITE_CONFIG } from '../config/siteConfig';

export const GallerySection: React.FC = () => (
  <section id="gallery" className="border-t border-[#E7DDD0] bg-[#FFFDF9] py-20 sm:py-28">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <ScrollReveal>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2EBDD]/80 px-3.5 py-1 text-xs font-medium text-[#42593B]">
            <TinyBlossom className="h-2.5 w-2.5" />
            <span>Gallery</span>
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,1.5rem+2vw,3rem)] font-medium tracking-tight text-[#30241E]">
            Sweet moments <em className="font-normal italic text-[#65805B]">captured</em>
          </h2>
        </ScrollReveal>

        <a
          href={SITE_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#DFD3C3] bg-[#FAF6F0] px-5 py-2 text-sm font-medium text-[#30241E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#65805B]/50 hover:bg-[#E2EBDD]/60"
        >
          <InstagramIcon className="h-4 w-4 text-[#65805B]" />
          <span>{SITE_CONFIG.instagramHandle}</span>
          <ArrowUpRight className="h-4 w-4 text-[#958275]" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {SITE_CONFIG.galleryItems.map((item, idx) => (
          <ScrollReveal key={item.id} delay={idx * 0.05}>
            <figure className="group overflow-hidden rounded-3xl border border-[#E7DDD0] bg-[#FAF6F0] p-2.5 shadow-[0_10px_28px_-20px_rgba(48,36,30,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(48,36,30,0.2)]">
              <div className="overflow-hidden rounded-2xl bg-[#F3ECE2]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  width={540}
                  height={540}
                  className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-1.5 px-1.5 pb-1">
                <span className="text-[11px] leading-snug font-medium text-[#30241E] sm:truncate sm:text-sm">
                  {item.caption}
                </span>
                <TinyBlossom className="h-2.5 w-2.5 shrink-0 text-[#65805B]/60" />
              </figcaption>
            </figure>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);
