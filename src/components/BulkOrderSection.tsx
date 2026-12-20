import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Minus, Plus, Send } from 'lucide-react';
import { TinyBlossom } from './BrandMark';
import { ScrollReveal } from './MotionPrimitives';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

export const BulkOrderSection: React.FC = () => {
  const availableProducts = useMemo(
    () => SITE_CONFIG.products.filter((p) => p.available),
    []
  );

  const [customerName, setCustomerName] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(availableProducts.map((p) => [p.id, 0]))
  );
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const setProductQty = (id: string, nextValue: number) => {
    const safe = Number.isNaN(nextValue) ? 0 : Math.max(0, Math.min(999, Math.floor(nextValue)));
    setQuantities((prev) => ({ ...prev, [id]: safe }));
  };

  const adjustProductQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] ?? 0;
      return { ...prev, [id]: Math.max(0, Math.min(999, current + delta)) };
    });
  };

  const selectedItems = availableProducts
    .map((p) => ({ product: p, qty: quantities[p.id] ?? 0 }))
    .filter((item) => item.qty > 0);

  const totalCups = selectedItems.reduce((sum, item) => sum + item.qty, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!customerName.trim()) {
      setError('Please enter your name so we know who to reply to.');
      return;
    }
    if (!whatsappPhone.trim() || whatsappPhone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid WhatsApp number.');
      return;
    }
    if (selectedItems.length === 0 || totalCups <= 0) {
      setError('Please add a quantity for at least one flavour.');
      return;
    }

    const orderLines = selectedItems.map(
      ({ product, qty }) => `• ${qty} ${qty === 1 ? 'cup' : 'cups'} × ${product.name}`
    );

    const formattedText = [
      `Hi ${SITE_CONFIG.brandName}! Bulk Order Enquiry`,
      `Name: ${customerName.trim()}`,
      `WhatsApp: ${whatsappPhone.trim()}`,
      'Order Breakdown:',
      ...orderLines,
      `Total Cups: ${totalCups} ${totalCups === 1 ? 'cup' : 'cups'}`,
      `Event Date: ${eventDate || 'Flexible / To be decided'}`,
      `Note: ${message.trim() || 'None'}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(formattedText);
    setSubmittedText(formattedText);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure silently
    }
  };

  return (
    <section id="bulk-orders" className="border-t border-[#E7DDD0] bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2EBDD]/85 px-3.5 py-1 text-xs font-medium text-[#42593B]">
            <TinyBlossom className="h-2.5 w-2.5" />
            <span>Bulk &amp; Party Orders</span>
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,1.5rem+2vw,2.85rem)] font-medium tracking-tight text-[#30241E]">
            Planning a little <em className="font-normal italic text-[#65805B]">celebration?</em>
          </h2>
          <p className="mt-3 text-base text-[#6F5D52]">
            Birthdays, hangouts, or group gatherings — mix your favourite flavours and send your
            enquiry straight on WhatsApp.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 space-y-6 rounded-[2rem] border border-[#E7DDD0] bg-[#FFFDF9] p-6 shadow-[0_18px_46px_-26px_rgba(48,36,30,0.16)] sm:p-9"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bulk-name" className="mb-1.5 block text-sm font-medium text-[#30241E]">
                  Your name *
                </label>
                <input
                  id="bulk-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Riya Sen"
                  className="min-h-[46px] w-full rounded-xl border border-[#DFD3C3] bg-[#FAF6F0]/70 px-4 py-2 text-sm text-[#30241E] placeholder:text-[#A49488] transition-colors focus:border-[#65805B] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="bulk-phone" className="mb-1.5 block text-sm font-medium text-[#30241E]">
                  WhatsApp number *
                </label>
                <input
                  id="bulk-phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  value={whatsappPhone}
                  onChange={(e) => setWhatsappPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="min-h-[46px] w-full rounded-xl border border-[#DFD3C3] bg-[#FAF6F0]/70 px-4 py-2 text-sm text-[#30241E] placeholder:text-[#A49488] transition-colors focus:border-[#65805B] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>
            </div>

            <fieldset>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <legend className="text-sm font-medium text-[#30241E]">
                  Choose flavours &amp; cup counts *
                </legend>
                <span className="rounded-full bg-[#E2EBDD] px-3 py-0.5 text-xs font-semibold text-[#42593B]">
                  {totalCups} {totalCups === 1 ? 'cup' : 'cups'} selected
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {availableProducts.map((product) => {
                  const qty = quantities[product.id] ?? 0;
                  const active = qty > 0;

                  return (
                    <div
                      key={product.id}
                      className={`flex flex-col gap-3 rounded-2xl border p-3.5 transition-colors duration-200 ${
                        active
                          ? 'border-[#65805B]/45 bg-[#E2EBDD]/40'
                          : 'border-[#E7DDD0] bg-[#FAF6F0]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt=""
                          loading="lazy"
                          width={46}
                          height={46}
                          className="h-12 w-12 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-display text-base font-medium text-[#30241E]">
                            {product.shortName}
                          </p>
                          <p className="truncate text-xs text-[#6F5D52]">{product.flavorTag}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-[#DFD3C3] bg-[#FFFDF9] p-0.5">
                          <button
                            type="button"
                            onClick={() => adjustProductQty(product.id, -1)}
                            aria-label={`Decrease ${product.shortName} quantity`}
                            disabled={qty === 0}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#30241E] transition-colors hover:bg-[#F3ECE2] disabled:opacity-35"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          <input
                            type="number"
                            min={0}
                            max={999}
                            inputMode="numeric"
                            aria-label={`Cups of ${product.shortName}`}
                            value={qty === 0 ? '' : qty}
                            placeholder="0"
                            onChange={(e) => {
                              const raw = e.target.value;
                              setProductQty(product.id, raw === '' ? 0 : Number(raw));
                            }}
                            className="w-10 bg-transparent text-center text-sm font-semibold text-[#30241E] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          />

                          <button
                            type="button"
                            onClick={() => adjustProductQty(product.id, 1)}
                            aria-label={`Increase ${product.shortName} quantity`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E2EBDD] text-[#30241E] transition-colors hover:bg-[#65805B] hover:text-[#FAF6F0]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => adjustProductQty(product.id, 5)}
                          className="rounded-full border border-[#DFD3C3] bg-[#FFFDF9] px-3 py-1 text-xs font-medium text-[#6F5D52] transition-colors hover:border-[#65805B] hover:text-[#30241E]"
                        >
                          +5
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bulk-date" className="mb-1.5 block text-sm font-medium text-[#30241E]">
                  Event date
                </label>
                <input
                  id="bulk-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="min-h-[46px] w-full rounded-xl border border-[#DFD3C3] bg-[#FAF6F0]/70 px-4 py-2 text-sm text-[#30241E] transition-colors focus:border-[#65805B] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="bulk-message" className="mb-1.5 block text-sm font-medium text-[#30241E]">
                  Notes (optional)
                </label>
                <input
                  id="bulk-message"
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Occasion or preferred timing"
                  className="min-h-[46px] w-full rounded-xl border border-[#DFD3C3] bg-[#FAF6F0]/70 px-4 py-2 text-sm text-[#30241E] placeholder:text-[#A49488] transition-colors focus:border-[#65805B] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-[#F3ECE2] px-4 py-2.5 text-sm font-medium text-[#30241E] ring-1 ring-[#D6C8B6]"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
              <p className="text-xs text-[#806D60]">Opens directly in WhatsApp with your summary.</p>
              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#30241E] px-7 py-3 text-sm font-medium text-[#FAF6F0] shadow-[0_10px_24px_-12px_rgba(48,36,30,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#65805B] sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Enquiry</span>
              </button>
            </div>
          </form>
        </ScrollReveal>

        {submittedUrl && submittedText && (
          <div className="mt-6 rounded-3xl border border-[#E7DDD0] bg-[#FFFDF9] p-6 shadow-[0_12px_30px_-20px_rgba(48,36,30,0.14)]">
            <p className="font-display text-base font-medium text-[#30241E]">
              Your enquiry is ready for WhatsApp.
            </p>
            <pre className="mt-3 whitespace-pre-wrap rounded-2xl bg-[#FAF6F0] p-4 font-sans text-xs leading-relaxed text-[#30241E]">
              {submittedText}
            </pre>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#30241E] px-4 py-2 text-xs font-medium text-[#FAF6F0] transition-colors hover:bg-[#65805B]"
              >
                <span>Open WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DFD3C3] bg-[#FAF6F0] px-4 py-2 text-xs font-medium text-[#30241E] transition-colors hover:bg-[#F3ECE2]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy text'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
