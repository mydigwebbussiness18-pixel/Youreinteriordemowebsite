import { memo, useCallback } from 'react';
import { ArrowUpRight, Instagram, MessageCircle, Phone } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { STUDIO_CONTACT, STUDIO_IMAGES } from '../data/studioData';
import { SafeImage } from './SafeImage';

export const FounderSection = memo(function FounderSection() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToConsultation = useCallback(() => {
    const target = document.querySelector('#consultation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <section
      id="founder"
      className="section-optimize py-16 sm:py-20 lg:py-26 bg-[#F3EDE3]/55"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
          {/* Left: Medium-Sized Founder Portrait with Architectural Mat Frame */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 min-w-0 flex justify-center"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[330px] lg:max-w-[360px] bg-[#FAF7F2] p-2.5 sm:p-3.5 border border-[#3D322B]/15 shadow-sm">
              <div className="relative aspect-square overflow-hidden bg-[#E8DFD1]">
                <SafeImage
                  src={STUDIO_IMAGES.founderPortrait}
                  alt="Jinal Desai, Founder and Principal Designer of JD Studio"
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 330px, 360px"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                  fallbackTitle="Jinal Desai — Founder, JD Studio"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/65 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 text-[#FAF7F2]">
                  <p className="text-[10px] sm:text-[11px] tracking-[0.18em] text-[#E8DFD1]">
                    Founder · {STUDIO_CONTACT.businessName}
                  </p>
                  <p className="font-serif text-lg sm:text-xl mt-0.5">
                    {STUDIO_CONTACT.founder}
                  </p>
                </div>
              </div>
            </div>
          </m.div>

          {/* Right: Editorial Biography & Direct Verified Founder Channels */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              Meet the Founder
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-[#1C1917]">
              {STUDIO_CONTACT.founder}
            </h2>
            <p className="mt-2 text-sm sm:text-base font-medium text-[#3D322B]">
              Founder &amp; Principal Designer · JD Studio (Women-Owned Design Studio)
            </p>

            <p className="mt-5 sm:mt-6 text-sm sm:text-base leading-[1.75] text-[#3D322B]/90 max-w-2xl">
              Guiding JD Studio with personal creative stewardship, Jinal Desai shapes
              residential and commercial spaces rooted in warmth, proportion, and quiet
              everyday elegance—working closely with homeowners and business founders across
              Ahmedabad, Rajkot, and Gujarat.
            </p>

            {/* Structured Founder Directory Card */}
            <dl className="mt-7 sm:mt-8 border-y border-[#3D322B]/14 divide-y divide-[#3D322B]/10 text-sm">
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 items-baseline">
                <dt className="text-xs tracking-wide text-[#3D322B]/70">
                  Founder Name
                </dt>
                <dd className="sm:col-span-2 font-medium text-[#1C1917]">
                  {STUDIO_CONTACT.founder}
                </dd>
              </div>

              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 items-baseline">
                <dt className="text-xs tracking-wide text-[#3D322B]/70">
                  Studio Leadership
                </dt>
                <dd className="sm:col-span-2 text-[#1C1917]">
                  Founder &amp; Principal Designer, {STUDIO_CONTACT.businessName}
                </dd>
              </div>

              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 items-baseline">
                <dt className="text-xs tracking-wide text-[#3D322B]/70">
                  Direct Contact
                </dt>
                <dd className="sm:col-span-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    href={STUDIO_CONTACT.phoneTel}
                    className="font-medium text-[#1C1917] hover:text-[#A6834D] transition-colors tabular-nums underline underline-offset-4 decoration-[#3D322B]/25 hover:decoration-[#A6834D]"
                  >
                    {STUDIO_CONTACT.phoneRaw}
                  </a>
                  <span className="text-xs text-[#3D322B]/65">
                    Mon – Sat · 11 AM – 7 PM
                  </span>
                </dd>
              </div>

              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 items-baseline">
                <dt className="text-xs tracking-wide text-[#3D322B]/70">
                  Personal Instagram
                </dt>
                <dd className="sm:col-span-2 min-w-0">
                  <a
                    href={STUDIO_CONTACT.personalInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] hover:text-[#A6834D] transition-colors underline underline-offset-4 decoration-[#3D322B]/25 hover:decoration-[#A6834D] break-all sm:break-normal"
                  >
                    <span>{STUDIO_CONTACT.personalInstagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#A6834D]" />
                  </a>
                </dd>
              </div>
            </dl>

            {/* Founder Direct Action Buttons */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={STUDIO_CONTACT.phoneTel}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#1C1917] text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#3D322B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
              >
                <Phone className="w-4 h-4 text-[#C6A46E] shrink-0" />
                <span>Call {STUDIO_CONTACT.phoneRaw}</span>
              </a>

              <a
                href={STUDIO_CONTACT.personalInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#FAF7F2] border border-[#3D322B]/25 text-[#1C1917] text-xs font-medium tracking-wider hover:border-[#A6834D] hover:text-[#A6834D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
              >
                <Instagram className="w-4 h-4 text-[#A6834D] shrink-0" />
                <span>Instagram ({STUDIO_CONTACT.personalInstagramHandle})</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>

              <button
                type="button"
                onClick={scrollToConsultation}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 border border-[#A6834D]/60 text-[#1C1917] text-xs font-medium tracking-wider hover:bg-[#A6834D]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
              >
                <MessageCircle className="w-4 h-4 text-[#A6834D] shrink-0" />
                <span>Schedule with Founder</span>
              </button>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
});
