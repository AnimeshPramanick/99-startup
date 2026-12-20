import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BrandMark, InstagramIcon, TinyBlossom } from './BrandMark';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

const FOOTER_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Find Us', href: '#find-us' },
  { label: 'Bulk Orders', href: '#bulk-orders' },
];

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.brandName}! Reaching out from your website.`
  );

  return (
    <footer className="border-t border-[#E7DDD0] bg-[#F3ECE2]/85 pb-24 pt-14 text-[#30241E] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-9 w-9" />
              <span className="font-display text-xl font-semibold tracking-tight text-[#30241E]">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[#6F5D52]">
              {SITE_CONFIG.tagline} Serving fresh, small-batch mousse cups around{' '}
              {SITE_CONFIG.cityLabel}.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#65805B]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#6F5D52] transition-colors hover:text-[#30241E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#65805B]">
              Connect
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#6F5D52] transition-colors hover:text-[#30241E]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#65805B]" />
                <span>Instagram ({SITE_CONFIG.instagramHandle})</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#6F5D52] transition-colors hover:text-[#30241E]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#65805B]" aria-hidden="true" />
                <span>{SITE_CONFIG.displayPhone}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-[#E2D6C7] pt-6 text-xs text-[#806D60] sm:flex-row">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <TinyBlossom className="h-2.5 w-2.5 text-[#65805B]" />
            <span>Made with care at Maidan, Kolkata</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
