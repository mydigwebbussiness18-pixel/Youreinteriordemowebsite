import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_IMAGES } from '../data/studioData';
import { SafeImage } from './SafeImage';

const ABOUT_HIGHLIGHTS = [
  {
    title: 'Women-Owned Design Studio',
    detail: 'Founded on thoughtful creative leadership, collaborative transparency, and meticulous spatial discipline.',
  },
  {
    title: 'Founder & Principal Designer: Jinal Desai',
    detail: 'Every project receives direct design stewardship—from first spatial sketch to final surface curation.',
  },
  {
    title: 'Residential & Commercial Interiors',
    detail: 'Crafting soulful private residences, 3BHK homes, boutique salons, and composed executive workplaces.',
  },
  {
    title: 'Featured in Leading Publications',
    detail: 'Recognized for refined aesthetics, warm materiality, and functional spatial clarity.',
  },
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Architectural Photography Composition */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="relative overflow-hidden bg-[#E8DFD1] aspect-[4/3] lg:aspect-auto lg:h-full min-h-[360px]">
              <SafeImage
                src={STUDIO_IMAGES.bedroom}
                alt="Warm ivory and oak interior aesthetic curated by JD Studio"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                fallbackTitle="JD Studio Editorial Sanctuary"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/35 to-transparent text-[#FAF7F2]">
                <p className="text-xs tracking-[0.16em] text-[#E8DFD1]">
                  Design Ethos · Illustrative Interior Mood
                </p>
                <p className="font-serif text-xl mt-1">
                  Warm minimalism rooted in light, proportion, and natural textures.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Storytelling & Highlights */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              About JD Studio
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#1C1917]">
              Refined Spaces Shaped Around the People Who Inhabit Them
            </h2>

            <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-[#3D322B]">
              JD Studio is a women-owned interior design studio led by{' '}
              <span className="font-medium text-[#1C1917]">Jinal Desai</span>, Founder
              &amp; Principal Designer. With a passion for thoughtful spaces and refined
              aesthetics, the studio creates residential and commercial interiors that
              balance functionality, individuality, and timeless design.
            </p>

            {/* Material Swatch Palette Strip */}
            <div className="mt-8 pt-6 border-t border-[#3D322B]/12 flex flex-wrap items-center gap-6">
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
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-[#3D322B]/12 pt-8">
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
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="mt-20 border-y border-[#3D322B]/10 bg-[#F3EDE3]/65 py-3.5 overflow-hidden">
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
}
