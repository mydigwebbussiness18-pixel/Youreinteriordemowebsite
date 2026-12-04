import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_IMAGES } from '../data/studioData';
import { SafeImage } from './SafeImage';

const HERO_SLIDES = [
  {
    src: STUDIO_IMAGES.livingAfter,
    alt: 'Warm ivory and walnut luxury living room interior',
    label: 'Residential Living Pavilion',
  },
  {
    src: STUDIO_IMAGES.salon,
    alt: 'Sculptural boutique salon with arched backlit mirrors and travertine counters',
    label: 'Boutique Commercial Salon',
  },
  {
    src: STUDIO_IMAGES.bedroom,
    alt: 'Serene master bedroom with fluted oak paneling and warm cove illumination',
    label: 'Master Suite Sanctuary',
  },
  {
    src: STUDIO_IMAGES.kitchen,
    alt: 'Bespoke modular kitchen with vein-cut travertine waterfall island',
    label: 'Bespoke Modular Kitchen',
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: normX * 10, y: normY * 8 });
  };

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative bg-[#1C1917] text-[#FAF7F2] overflow-hidden"
    >
      {/* Main Cinematic Viewport */}
      <div className="relative min-h-[88vh] lg:min-h-[92vh] flex items-end pt-24 pb-14 sm:pb-20">
        {/* Background Crossfading Architectural Photography with Subtle 3D Parallax */}
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform"
          style={{
            transform: shouldReduceMotion
              ? 'none'
              : `scale(1.04) translate3d(${-tilt.x}px, ${-tilt.y}px, 0)`,
          }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <SafeImage
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                className="w-full h-full object-cover"
                fallbackTitle={slide.label}
              />
            </div>
          ))}
        </div>

        {/* Measured Contrast Scrim for WCAG AA Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/92 via-[#1C1917]/48 to-[#1C1917]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/75 via-[#1C1917]/25 to-transparent"
        />

        {/* Hero Foreground Composition */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Primary Editorial Column */}
            <div className="lg:col-span-8">
              <p className="text-xs sm:text-sm tracking-[0.22em] text-[#E8DFD1] mb-4 font-medium">
                JD Studio · Women-Owned Interior Design Studio
              </p>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0.9, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif font-normal tracking-[-0.015em] leading-[1.06] text-[clamp(2.25rem,4.6vw,4.35rem)] text-[#FAF7F2] max-w-4xl"
              >
                SPACES THAT REFLECT YOU.
                <br />
                <span className="italic font-normal text-[#E8DFD1]">
                  DESIGNS THAT INSPIRE.
                </span>
              </motion.h1>

              <p className="mt-6 text-base sm:text-lg text-[#FAF7F2]/85 leading-relaxed max-w-2xl font-normal">
                Thoughtfully crafted residential and commercial interiors, designed to
                bring beauty, functionality, and individuality into every space.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo('#portfolio')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#FAF7F2] text-[#1C1917] text-sm font-medium tracking-wide hover:bg-[#E8DFD1] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
                >
                  <span>Explore Our Designs</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('#consultation')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#FAF7F2]/45 bg-[#1C1917]/35 backdrop-blur-sm text-[#FAF7F2] text-sm font-medium tracking-wide hover:border-[#C6A46E] hover:bg-[#1C1917]/65 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
                >
                  <span>Book a Consultation</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C6A46E]" />
                </button>
              </div>
            </div>

            {/* Subtle Architectural Scene Switcher */}
            <div className="lg:col-span-4 flex flex-col lg:items-end justify-end">
              <div className="w-full max-w-xs border-t border-[#FAF7F2]/20 pt-4">
                <div className="flex items-center justify-between text-xs text-[#E8DFD1]/80 mb-3">
                  <span>Concept Atmosphere</span>
                  <span className="tabular-nums">
                    0{activeSlide + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>
                <p className="font-serif text-lg text-[#FAF7F2] mb-3">
                  {HERO_SLIDES[activeSlide].label}
                </p>
                <div className="flex items-center gap-2" role="tablist" aria-label="Hero showcase slides">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.label}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      aria-label={`View ${slide.label}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1 flex-1 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A46E] ${
                        idx === activeSlide
                          ? 'bg-[#C6A46E]'
                          : 'bg-[#FAF7F2]/25 hover:bg-[#FAF7F2]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Architectural Credential Strip Below Hero */}
      <div className="bg-[#FAF7F2] text-[#1C1917] border-b border-[#3D322B]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-sm">
          <div className="flex flex-col">
            <span className="text-xs text-[#3D322B]/65">Principal Designer</span>
            <span className="font-medium text-[#1C1917] mt-0.5">
              Jinal Desai, Founder
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-[#3D322B]/65">Studio Practice</span>
            <span className="font-medium text-[#1C1917] mt-0.5">
              Women-Owned Design Studio
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-[#3D322B]/65">Specialties</span>
            <span className="font-medium text-[#1C1917] mt-0.5">
              Residential & Commercial Interiors
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-[#3D322B]/65">Service Coverage</span>
            <span className="font-medium text-[#1C1917] mt-0.5">
              Ahmedabad · Rajkot · Across Gujarat
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
