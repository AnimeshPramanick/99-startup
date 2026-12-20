import React from 'react';
import { MessageCircle } from 'lucide-react';
import { TinyBlossom } from './BrandMark';
import { ScrollReveal } from './MotionPrimitives';
import { buildWhatsAppUrl, SITE_CONFIG, type DessertProduct } from '../config/siteConfig';

const ProductCard: React.FC<{ product: DessertProduct; index: number }> = ({ product, index }) => {
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.brandName}! I'd love to check if ${product.name} is available today at Maidan and its price.`
  );

  return (
    <ScrollReveal delay={index * 0.06} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E7DDD0] bg-[#FFFDF9] p-3 shadow-[0_12px_32px_-20px_rgba(48,36,30,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6C8B6] hover:shadow-[0_22px_44px_-22px_rgba(48,36,30,0.2)]">
        <div className="overflow-hidden rounded-2xl bg-[#F3ECE2]">
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            width={600}
            height={600}
            className="aspect-[4/4.2] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        <header className="mt-4 px-2">
          <span className="inline-flex items-center rounded-full bg-[#E2EBDD]/75 px-2.5 py-0.5 text-[11px] font-medium text-[#4A6242]">
            {product.flavorTag}
          </span>
          <h3 className="mt-2.5 font-display text-xl font-medium tracking-tight text-[#30241E]">
            {product.name}
          </h3>
        </header>

        <p className="mb-5 mt-2 px-2 text-sm leading-relaxed text-[#6F5D52]">
          {product.description}
        </p>

        <footer className="mt-auto flex items-center justify-between gap-2 border-t border-[#F0E8DC] px-2 pb-1.5 pt-3.5">
          <div>
            <span className="block text-[10px] font-medium uppercase tracking-wider text-[#958275]">
              Price
            </span>
            <span className="text-sm font-semibold text-[#30241E]">{product.priceLabel}</span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#F3ECE2] px-4 py-1.5 text-xs font-semibold text-[#30241E] transition-colors duration-200 hover:bg-[#30241E] hover:text-[#FAF6F0]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ask today</span>
          </a>
        </footer>
      </article>
    </ScrollReveal>
  );
};

export const MenuSection: React.FC = () => {
  const products = SITE_CONFIG.products.filter((p) => p.available);

  return (
    <section id="menu" className="bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2EBDD]/80 px-3.5 py-1 text-xs font-medium text-[#42593B]">
            <TinyBlossom className="h-2.5 w-2.5" />
            <span>Our Menu</span>
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,1.5rem+2vw,3rem)] font-medium tracking-tight text-[#30241E]">
            Signature <em className="font-normal italic text-[#65805B]">mousse</em> cups
          </h2>
          <p className="mt-3 text-base text-[#6F5D52]">
            Four thoughtfully layered flavours, chilled and ready for every evening at Maidan.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
