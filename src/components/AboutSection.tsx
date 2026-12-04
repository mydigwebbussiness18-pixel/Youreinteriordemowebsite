import { memo } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { STUDIO_IMAGES } from '../data/studioData';
import { SafeImage } from './SafeImage';

const ABOUT_HIGHLIGHTS = [
  {
    title: 'Women-Owned Design Studio',
    detail:
      'Founded on thoughtful creative leadership, collaborative transparency, and meticulous spatial discipline.',
  },
  {
    title: 'Founder & Principal Designer: Jinal Desai',
    detail:
      'Every project receives direct design stewardship—from first spatial sketch to final surface curation.',
  },
  {
    title: 'Residential & Commercial Interiors',
    detail:
      'Crafting soulful private residences, 3BHK homes, boutique salons, and composed executive workplaces.',
  },
  {
    title: 'Featured in Leading Publications',
    detail:
      'Recognized for refined aesthetics, warm materiality, and functional spatial clarity.',
  },
];

export const AboutSection = memo(function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="section-optimize pt-6 sm:pt-8 lg:pt-10 pb-14 sm:pb-18 lg:pb-24 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
          {/* Left Architectural Photography Composition (Matched Portrait Aspect) */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 min-w-0 flex flex-col justify-between"
          >
            <div
              className="relative overflow-hidden bg-[#E8DFD1] aspect-[3/4] sm:aspect-[4/4.2] lg:aspect-auto lg:h-full min-h-[340px] sm:min-h-[380px] lg:min-h-[520px] animate-float-gentle-alt"
              style={
                {
                  '--float-duration': '4.6s',
                  '--float-delay': '0.8s',
                } as React.CSSProperties
              }
            >
              <SafeImage
                src={STUDIO_IMAGES.livingBlushWainscot}
                alt="Living room designed by JD Studio featuring two-tone wall molding, fluted blush seating, and marble coffee tables"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                fallbackTitle="JD Studio Living Room"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/38 to-transparent text-[#FAF7F2]">
                <p className="text-xs tracking-[0.16em] text-[#E8DFD1]">
                  JD Studio Signature · Bespoke Living Space
                </p>
                <p className="font-serif text-lg sm:text-xl mt-1">
                  Sculpted moldings, soft upholstery, and warm everyday harmony.
                </p>
              </div>
            </div>
          </m.div>

          {/* Right Storytelling & Highlights */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 min-w-0 flex flex-col justify-center"
          >
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              About JD Studio
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#1C1917]">
              Where Warm Materiality Meets Tailored Everyday Living
            </h2>

            <p className="mt-5 sm:mt-6 text-base sm:text-[17px] leading-[1.7] text-[#3D322B]">
              JD Studio is a women-owned interior design studio led by{' '}
              <span className="font-medium text-[#1C1917]">Jinal Desai</span>, Founder
              &amp; Principal Designer. With a passion for thoughtful spaces and refined
              aesthetics, the studio creates residential and commercial interiors that
              balance functionality, individuality, and timeless design.
            </p>

            {/* Material Swatch Palette Strip */}
            <div className="mt-7 sm:mt-8 pt-6 border-t border-[#3D322B]/12 flex flex-wrap items-center gap-6">
              <span className="text-xs text-[#3D322B]/70 tracking-wide">
                Signature Palette
              </span>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 border border-[#3D322B]/20 bg-[#FAF7F2]" title="Warm Ivory" />
                <span className="w-5 h-5 border border-[#3D322B]/20 bg-[#E8DFD1]" title="Champagne Beige" />
                <span className="w-5 h-5 border border-[#3D322B]/20 bg-[#A6834D]" title="Brushed Champagne Gold" />
                <span className="w-5 h-5 border border-[#3D322B]/20 bg-[#3D322B]" title="Earthy Walnut" />
                <span className="w-5 h-5 border border-[#3D322B]/20 bg-[#1C1917]" title="Deep Charcoal" />
              </div>
            </div>

            {/* 4 Key Studio Highlights */}
            <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-[#3D322B]/12 pt-7 sm:pt-8">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3D322B]/85">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </m.div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="mt-16 sm:mt-20 border-y border-[#3D322B]/10 bg-[#F3EDE3]/65 py-3.5 overflow-hidden">
        <div className="animate-marquee text-xs tracking-[0.22em] text-[#3D322B]/75 whitespace-nowrap">
          <span className="mx-6">Residential Interiors</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Commercial Spaces</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">3D Visualization</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Boutique Salons</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Executive Offices</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Space Planning</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Material Curation</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Ahmedabad &amp; Rajkot</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Residential Interiors</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Commercial Spaces</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">3D Visualization</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Boutique Salons</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Executive Offices</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Space Planning</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Material Curation</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Ahmedabad &amp; Rajkot</span>
        </div>
      </div>
    </section>
  );
});
