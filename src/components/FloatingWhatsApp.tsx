import { MessageCircle } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

export function FloatingWhatsApp() {
  return (
    <a
      href={STUDIO_CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with JD Studio on WhatsApp (${STUDIO_CONTACT.phoneDisplay})`}
      className="fixed bottom-5 left-5 z-40 group inline-flex items-center gap-2.5 px-4 py-3 bg-[#1C1917] text-[#FAF7F2] border border-[#C6A46E]/60 shadow-lg hover:bg-[#3D322B] hover:border-[#C6A46E] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
    >
      <MessageCircle className="w-4 h-4 text-[#C6A46E] shrink-0" />
      <span className="text-xs font-medium tracking-wide whitespace-nowrap hidden sm:inline">
        WhatsApp Studio
      </span>
    </a>
  );
}
