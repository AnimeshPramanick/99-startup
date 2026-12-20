import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { TinyBlossom } from './BrandMark';

const ITEMS = [
  'Crafted Fresh Daily',
  'Maidan Evening Cart',
  'KitKat Choco Mousse',
  'Oreo Velvet Mousse',
  'Mango Vanilla Mousse',
  'Classic Tiramisu',
];

export const TickerBar: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="99 Startup menu highlights"
      className="relative w-full overflow-hidden border-y border-[#E7DDD0] bg-[#F3ECE2]/75"
    >
      <div className="soft-marquee-wrap w-full overflow-hidden py-3.5 pr-14">
        <div
          className="soft-marquee-track flex w-max flex-row flex-nowrap items-center gap-8 whitespace-nowrap"
          data-paused={paused ? 'true' : 'false'}
        >
          {[0, 1, 2, 3].map((repeatIdx) => (
            <div
              key={repeatIdx}
              className="flex shrink-0 flex-row flex-nowrap items-center gap-8 pr-8"
            >
              {ITEMS.map((text, idx) => (
                <React.Fragment key={`${repeatIdx}-${idx}`}>
                  <span className="shrink-0 whitespace-nowrap font-display text-sm font-medium tracking-wide text-[#5C4B41] sm:text-base">
                    {text}
                  </span>
                  <TinyBlossom className="h-2.5 w-2.5 shrink-0 text-[#65805B]/75" />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center bg-gradient-to-l from-[#F3ECE2] via-[#F3ECE2]/95 to-transparent pl-8 pr-4">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play highlights ticker' : 'Pause highlights ticker'}
          className="pointer-events-auto inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#FFFDF9] text-[#6F5D52] transition-colors hover:border-[#65805B] hover:text-[#30241E]"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
        </button>
      </div>
    </section>
  );
};
