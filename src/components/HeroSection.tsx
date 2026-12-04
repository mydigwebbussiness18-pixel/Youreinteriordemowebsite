import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { STUDIO_IMAGES } from '../data/studioData';
import { SafeImage } from './SafeImage';

const HERO_SLIDES = [
  {
    src: STUDIO_IMAGES.creativeStudioWide,
    alt: 'Sculpted commercial studio lounge designed by JD Studio with curved terracotta seating and beaded screen',
    label: 'Sculpted Studio & Lounge',
    floatDuration: '4.2s',
    floatDelay: '0s',
  },
  {
    src: STUDIO_IMAGES.masterBedroomWarm,
    alt: 'Master bedroom designed by JD Studio featuring fluted oak paneling and window bay seating',
    label: 'Fluted Oak Master Suite',
    floatDuration: '4.6s',
    floatDelay: '0.5s',
  },
  {
    src: STUDIO_IMAGES.modularKitchenSukoon,
    alt: 'Modular kitchen and dining designed by JD Studio with fluted glass cabinets and monochrome ceramic backsplash',
    label: 'Sukoon Modular Kitchen',
    floatDuration: '3.9s',
    floatDelay: '0.9s',
  },
  {
    src: STUDIO_IMAGES.salonNailBar,
    alt: 'SB By Jahanvi Joshi boutique salon designed by JD Studio with illuminated arched displays',
    label: 'SB Boutique Nail Bar',
    floatDuration: '4.8s',
    floatDelay: '1.2s',
  },
];

export const HeroSection = memo(function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetOffsetRef = useRef({ x: 0, y: 0 });
  const isFinePointerRef = useRef(false);

  useEffect(() => {
    isFinePointerRef.current =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => {
      window.clearInterval(timer);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const applyParallaxTransform = useCallback(() => {
    rafRef.current = null;
    const node = bgLayerRef.current;
    if (!node || shouldReduceMotion) return;
    const { x, y } = targetOffsetRef.current;
    node.style.transform = `scale(1.04) translate3d(${x}px, ${y}px, 0)`;
  }, [shouldReduceMotion]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (shouldReduceMotion || !isFinePointerRef.current) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      targetOffsetRef.current = { x: -normX * 10, y: -normY * 8 };
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(applyParallaxTransform);
      }
    },
    [applyParallaxTransform, shouldReduceMotion]
  );

  const handleMouseLeave = useCallback(() => {
    if (shouldReduceMotion || !isFinePointerRef.current) return;
    targetOffsetRef.current = { x: 0, y: 0 };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(applyParallaxTransform);
    }
  }, [applyParallaxTransform, shouldReduceMotion]);

  const scrollTo = useCallback((id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const nextSlide = (activeSlide + 1) % HERO_SLIDES.length;

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-[#1C1917] text-[#FAF7F2] overflow-hidden"
    >
      {/* Main Cinematic Viewport */}
      <div className="relative min-h-[540px] sm:min-h-[78vh] lg:min-h-[82vh] flex items-end pt-24 pb-8 sm:pb-12">
        {/* Zero-Re-Render GPU-Accelerated Background Slides */}
        <div
          ref={bgLayerRef}
          className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform"
          style={{ transform: 'scale(1.05) translate3d(0, 0, 0)' }}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const shouldMount = idx === activeSlide || idx === nextSlide;
            if (!shouldMount) return null;
            return (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <div
                  className="w-full h-full animate-float-gentle"
                  style={
                    {
                      '--float-duration': slide.floatDuration,
                      '--float-delay': slide.floatDelay,
                    } as React.CSSProperties
                  }
                >
                  <SafeImage
                    src={slide.src}
                    alt={slide.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'low'}
                    sizes="100vw"
                    className="w-full h-full object-cover object-center scale-[1.03]"
                    fallbackTitle={slide.label}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Measured Contrast Scrim for WCAG AA Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-t from-[#1C1917]/94 via-[#1C1917]/55 to-[#1C1917]/38 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-[#1C1917]/82 via-[#1C1917]/35 to-transparent pointer-events-none"
        />

        {/* Hero Foreground Composition */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Primary Editorial Column */}
            <div className="lg:col-span-8 min-w-0">
              <p className="text-[11px] sm:text-sm tracking-[0.18em] sm:tracking-[0.22em] text-[#E8DFD1] mb-4 font-medium">
                JD Studio · Women-Owned Interior Design Studio
              </p>

              <m.h1
                initial={shouldReduceMotion ? false : { opacity: 0.9, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif font-normal tracking-[-0.015em] leading-[1.06] text-[clamp(1.85rem,5.2vw,4.35rem)] text-[#FAF7F2] max-w-4xl"
              >
                SPACES THAT REFLECT YOU.
                <br />
                <span className="italic font-normal text-[#E8DFD1]">
                  DESIGNS THAT INSPIRE.
                </span>
              </m.h1>

              <m.p
                initial={shouldReduceMotion ? false : { opacity: 0.85, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 sm:mt-6 text-sm sm:text-lg text-[#FAF7F2]/88 leading-relaxed max-w-2xl font-normal"
              >
                Thoughtfully crafted residential and commercial interiors, designed to
                bring beauty, functionality, and individuality into every space.
              </m.p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo('#portfolio')}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#FAF7F2] text-[#1C1917] text-xs sm:text-sm font-medium tracking-wide hover:bg-[#E8DFD1] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
                >
                  <span>Explore Our Designs</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('#consultation')}
                  className="group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl border border-[#FAF7F2]/45 bg-[#1C1917]/35 backdrop-blur-sm text-[#FAF7F2] text-xs sm:text-sm font-medium tracking-wide hover:bg-[#A6834D] hover:border-[#C6A46E] hover:text-[#1C1917] transition-all duration-300 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
                >
                  <span>Book a Consultation</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C6A46E] group-hover:text-[#1C1917] transition-colors duration-300 shrink-0" />
                </button>
              </div>
            </div>

            {/* Subtle Architectural Scene Switcher */}
            <div className="lg:col-span-4 min-w-0 flex flex-col lg:items-end justify-end">
              <div className="w-full sm:max-w-xs border-t border-[#FAF7F2]/20 pt-4">
                <div className="flex items-center justify-between text-xs text-[#E8DFD1]/80 mb-3">
                  <span>Featured Studio Work</span>
                  <span className="tabular-nums">
                    0{activeSlide + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>
                <p className="font-serif text-lg text-[#FAF7F2] mb-1.5">
                  {HERO_SLIDES[activeSlide].label}
                </p>
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Hero showcase slides"
                >
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.label}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      aria-label={`View ${slide.label}`}
                      onClick={() => setActiveSlide(idx)}
                      className="flex-1 py-2.5 flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A46E]"
                    >
                      <span
                        className={`block h-1 w-full transition-colors duration-300 ${
                          idx === activeSlide
                            ? 'bg-[#C6A46E]'
                            : 'bg-[#FAF7F2]/25 hover:bg-[#FAF7F2]/50'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Architectural Credential Strip Below Hero */}
      <div className="bg-[#FAF7F2] text-[#1C1917] border-b border-[#3D322B]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-8 text-sm">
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
              Residential &amp; Commercial Interiors
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-[#3D322B]/65">Service Coverage</span>
            <span className="font-medium text-[#1C1917] mt-0.5">
              Ahmedabad · Rajkot · Across Gujarat
            </span>
          </div>
        </div>
        {/* Flush architectural brass inlay accent along the bottom seam */}
        <div
          aria-hidden="true"
          className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12"
        >
          <span
            className="block mx-auto w-40 sm:w-64 h-px -mb-px"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, #A6834D 50%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </section>
  );
});
