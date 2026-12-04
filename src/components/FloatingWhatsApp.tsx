import { memo } from 'react';
import { MessageCircle } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { STUDIO_CONTACT } from '../data/studioData';

export const FloatingWhatsApp = memo(function FloatingWhatsApp() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.a
      href={STUDIO_CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with JD Studio on WhatsApp (${STUDIO_CONTACT.phoneDisplay})`}
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 8 }}
      animate={
        shouldReduceMotion
          ? { opacity: 1, scale: 1, y: 0 }
          : {
              opacity: [0.18, 1, 1, 0.18],
              scale: [0.9, 1.02, 1, 0.9],
              y: [8, 0, 0, 8],
            }
      }
      transition={
        shouldReduceMotion
          ? undefined
          : {
              duration: 3.8,
              times: [0, 0.22, 0.78, 1],
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
      whileHover={shouldReduceMotion ? undefined : { opacity: 1, scale: 1.04, y: 0 }}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 sm:left-5 z-40 group inline-flex items-center justify-center gap-2.5 min-w-[44px] min-h-[44px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#1C1917] text-[#FAF7F2] border border-[#C6A46E]/70 shadow-lg hover:bg-[#3D322B] hover:border-[#C6A46E] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
    >
      <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 text-[#C6A46E] shrink-0" />
      <span className="text-xs font-medium tracking-wide whitespace-nowrap hidden sm:inline">
        WhatsApp Studio
      </span>
    </m.a>
  );
});
