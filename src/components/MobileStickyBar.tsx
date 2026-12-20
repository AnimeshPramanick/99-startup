import React, { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

export const MobileStickyBar: React.FC = () => {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 400);
  });

  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.brandName}! Where around Maidan are you today?`
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-4 z-40 px-4 md:hidden"
        >
          <div className="mx-auto flex max-w-[320px] items-center gap-2 rounded-full border border-[#E7DDD0] bg-[#FFFDF9] p-1.5 shadow-[0_14px_34px_-12px_rgba(48,36,30,0.28)]">
            <a
              href="#menu"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-full bg-[#F3ECE2] px-4 text-xs font-semibold text-[#30241E]"
            >
              Menu
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#30241E] px-4 text-xs font-semibold text-[#FAF6F0]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Today&apos;s Spot</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
