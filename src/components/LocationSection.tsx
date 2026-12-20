import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { TinyBlossom } from './BrandMark';
import { ScrollReveal } from './MotionPrimitives';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

export const LocationSection: React.FC = () => {
  const checkLocationWhatsApp = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.brandName}! Where around Maidan are you parked today, and what cups are available?`
  );

  return (
    <section id="find-us" className="border-t border-[#E7DDD0] bg-[#F3ECE2]/55 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2EBDD]/85 px-3.5 py-1 text-xs font-medium text-[#42593B]">
            <TinyBlossom className="h-2.5 w-2.5" />
            <span>Find Us</span>
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,1.5rem+2vw,3rem)] font-medium tracking-tight text-[#30241E]">
            Catch the cart at <em className="font-normal italic text-[#65805B]">Maidan</em>
          </h2>
          <p className="mt-3 text-base text-[#6F5D52]">
            {SITE_CONFIG.availabilityNote}
          </p>
        </ScrollReveal>

        <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-12">
          {/* Soft Illustrated Maidan Map */}
          <ScrollReveal className="lg:col-span-7">
            <div className="h-full overflow-hidden rounded-[2rem] border border-[#E7DDD0] bg-[#FFFDF9] p-3 shadow-[0_16px_40px_-24px_rgba(48,36,30,0.16)] sm:p-4">
              <div className="relative h-full min-h-[290px] overflow-hidden rounded-[1.45rem] bg-[#E3EAD9]">
                <svg
                  viewBox="0 0 640 390"
                  fill="none"
                  className="h-full w-full object-cover"
                  role="img"
                  aria-label="Soft illustrated map showing 99 Startup roaming around Maidan, Kolkata"
                >
                  <rect width="640" height="390" fill="#E3EAD9" />
                  <ellipse cx="185" cy="200" rx="150" ry="112" fill="#D5E0CA" />
                  <ellipse cx="470" cy="170" rx="140" ry="100" fill="#D5E0CA" />
                  <path
                    d="M-20 265 C150 245, 260 188, 370 208 C480 228, 560 176, 660 148"
                    stroke="#FAF6F0"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M220 -10 C235 110, 290 190, 260 400"
                    stroke="#FAF6F0"
                    strokeWidth="15"
                    strokeLinecap="round"
                  />
                  <path
                    d="M445 -10 C435 130, 480 250, 435 400"
                    stroke="#FAF6F0"
                    strokeWidth="13"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="320"
                    cy="190"
                    r="78"
                    fill="#FFFDF9"
                    fillOpacity="0.45"
                    stroke="#65805B"
                    strokeWidth="1.5"
                    strokeDasharray="5 6"
                  />
                  {/* Soft trees */}
                  {[
                    [92, 92],
                    [536, 94],
                    [558, 286],
                    [114, 318],
                  ].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r="18" fill="#C4D4B6" />
                  ))}
                  <text
                    x="320"
                    y="354"
                    textAnchor="middle"
                    fill="#42593B"
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                    letterSpacing="2"
                  >
                    MAIDAN GREENS · KOLKATA
                  </text>
                </svg>

                <div className="pointer-events-none absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2">
                  <div className="flex flex-col items-center">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E7DDD0] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#30241E] shadow-[0_10px_24px_-8px_rgba(48,36,30,0.2)] sm:text-sm">
                      <MapPin className="h-3.5 w-3.5 text-[#65805B]" aria-hidden="true" />
                      <span>{SITE_CONFIG.brandName}</span>
                    </span>
                    <span className="mt-1.5 h-3 w-3 rounded-full bg-[#65805B] ring-4 ring-[#65805B]/25" />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Calm Info Panel */}
          <ScrollReveal delay={0.1} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[2rem] border border-[#E7DDD0] bg-[#FFFDF9] p-7 shadow-[0_16px_40px_-24px_rgba(48,36,30,0.16)] sm:p-8">
              <dl className="divide-y divide-[#F0E8DC]">
                <div className="flex gap-4 pb-6">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F3ECE2] text-[#65805B]">
                    <Clock className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-display text-base font-medium text-[#30241E]">
                      Evening hours
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#6F5D52]">
                      {SITE_CONFIG.sellingHours}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4 py-6">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E2EBDD] text-[#4F6846]">
                    <MapPin className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-display text-base font-medium text-[#30241E]">
                      Current spot
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#6F5D52]">
                      {SITE_CONFIG.currentLocationUpdate}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F3ECE2] text-[#65805B]">
                    <Phone className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-display text-base font-medium text-[#30241E]">
                      Quick ping / WhatsApp
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#30241E]">
                      {SITE_CONFIG.displayPhone}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#30241E] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#65805B]"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={checkLocationWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#DFD3C3] bg-[#FAF6F0] px-5 py-2.5 text-sm font-medium text-[#30241E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#65805B]/45 hover:bg-[#E2EBDD]/60"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Today&apos;s Spot</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
