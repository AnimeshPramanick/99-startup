import React from 'react';
import { Heart, MapPin, Smile, Sparkles } from 'lucide-react';
import { ScrollReveal } from './MotionPrimitives';
import { SITE_CONFIG } from '../config/siteConfig';

const HIGHLIGHTS = [
  {
    id: 'care',
    title: 'Crafted in small batches',
    description: 'Prepared fresh so every cup keeps its soft, airy texture and balanced sweetness.',
    icon: Heart,
  },
  {
    id: 'layers',
    title: 'Creamy, playful layers',
    description: 'Silky mousse paired with crisp biscuit crunch, mango swirls, or rich cocoa dusting.',
    icon: Sparkles,
  },
  {
    id: 'moments',
    title: 'Made for little moments',
    description: 'Easy, comforting cups sized right for evening strolls, hangouts, and celebrations.',
    icon: Smile,
  },
  {
    id: 'maidan',
    title: 'Around Maidan, Kolkata',
    description: 'Find our little mobile cart out in the open air during calm Kolkata evenings.',
    icon: MapPin,
  },
];

export const BenefitsSection: React.FC = () => (
  <section className="border-y border-[#E7DDD0] bg-[#F3ECE2]/60 py-20 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <ScrollReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#65805B]">
            Why {SITE_CONFIG.brandName}
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,1.4rem+1.6vw,2.6rem)] font-medium tracking-tight text-[#30241E]">
            Simple ingredients, warm care
          </h2>
        </div>
        <p className="max-w-[36ch] text-sm text-[#6F5D52]">
          Thoughtful touches that turn an everyday sweet craving into something quietly memorable.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map(({ id, title, description, icon: Icon }, index) => (
          <ScrollReveal key={id} delay={index * 0.06}>
            <div className="flex h-full flex-col rounded-3xl border border-[#E7DDD0]/90 bg-[#FFFDF9] p-6 shadow-[0_10px_26px_-18px_rgba(48,36,30,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6C8B6]">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E2EBDD] text-[#4F6846]">
                <Icon className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-medium text-[#30241E]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6F5D52]">{description}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);
