import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  onDiscussProject: (projectType: string) => void;
}

export function PortfolioSection({ onDiscussProject }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter(
          (item) =>
            item.category === selectedCategory ||
            item.secondaryCategories?.includes(selectedCategory)
        );

  const activeLightboxItem: PortfolioItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleInquire = (item: PortfolioItem) => {
    setLightboxIndex(null);
    onDiscussProject(item.spaceType);
    const target = document.querySelector('#consultation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Disclosure */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#3D322B]/12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              Curated Portfolio Showcase
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#1C1917]">
              Spatial Narratives Across Residential &amp; Commercial Worlds
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#3D322B]/75 max-w-md lg:text-right leading-relaxed">
            Illustrative concept &amp; inspiration gallery inspired by JD Studio highlight
            categories. Clearly labeled as demo examples for aesthetic direction.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
                  isActive
                    ? 'bg-[#1C1917] text-[#FAF7F2] border-[#1C1917]'
                    : 'bg-transparent text-[#3D322B] border-[#3D322B]/15 hover:border-[#1C1917] hover:text-[#1C1917]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Bento / Masonry Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {filteredItems.map((item, idx) => {
            const colSpanClass =
              item.aspect === 'wide'
                ? 'lg:col-span-7'
                : item.aspect === 'tall'
                  ? 'lg:col-span-5'
                  : 'lg:col-span-4';

            const aspectClass =
              item.aspect === 'wide'
                ? 'aspect-[16/10]'
                : item.aspect === 'tall'
                  ? 'aspect-[4/4.2]'
                  : 'aspect-[4/3.2]';

            return (
              <motion.article
                key={`${selectedCategory}-${item.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`${colSpanClass} group cursor-pointer bg-[#F3EDE3]/50 border border-[#3D322B]/10 overflow-hidden flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="text-left w-full flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A6834D] cursor-pointer"
                >
                  <div className={`relative w-full overflow-hidden bg-[#E8DFD1] ${aspectClass}`}>
                    <SafeImage
                      src={item.image}
                      alt={`${item.title} — ${item.demoLabel}`}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        item.isShellPreview ? 'contrast-[1.04]' : ''
                      }`}
                      fallbackTitle={item.title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"
                    />

                    {/* Top Right Expand Affordance */}
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 w-9 h-9 bg-[#FAF7F2]/90 text-[#1C1917] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>

                    {/* Bottom Image Overlay Info */}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#FAF7F2]">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#E8DFD1]/90">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.demoLabel}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl sm:text-2xl text-[#FAF7F2] leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Clean Metadata Footer */}
                  <div className="p-5 flex items-center justify-between gap-4 border-t border-[#3D322B]/10 bg-[#FAF7F2]">
                    <div className="min-w-0">
                      <p className="text-xs text-[#3D322B]/70 truncate">
                        {item.spaceType} · {item.materials.slice(0, 3).join(' / ')}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#1C1917] group-hover:text-[#A6834D] transition-colors whitespace-nowrap shrink-0">
                      Open Gallery
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Project Gallery Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#1C1917]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-6xl bg-[#FAF7F2] text-[#1C1917] grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close project gallery"
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#1C1917] text-[#FAF7F2] hover:bg-[#A6834D] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Media Canvas */}
            <div className="lg:col-span-8 relative bg-[#1C1917] flex items-center justify-center min-h-[260px] sm:min-h-[420px] lg:min-h-[560px]">
              <SafeImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="w-full h-full max-h-[65vh] lg:max-h-[84vh] object-cover"
                fallbackTitle={activeLightboxItem.title}
              />

              {/* Next / Prev Controls */}
              {filteredItems.length > 1 && (
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="w-10 h-10 bg-[#FAF7F2]/90 text-[#1C1917] hover:bg-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="w-10 h-10 bg-[#FAF7F2]/90 text-[#1C1917] hover:bg-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Editorial Project Notes */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <p className="text-xs tracking-[0.16em] text-[#A6834D] font-medium">
                  {activeLightboxItem.category} · {activeLightboxItem.demoLabel}
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#1C1917] leading-tight">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-2 text-xs text-[#3D322B]/70">
                  {activeLightboxItem.locationScope}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#3D322B]">
                  {activeLightboxItem.summary}
                </p>

                <div className="mt-6 pt-5 border-t border-[#3D322B]/12">
                  <p className="text-xs font-medium text-[#1C1917] mb-2">
                    Material &amp; Finish Direction
                  </p>
                  <p className="text-xs leading-relaxed text-[#3D322B]/80">
                    {activeLightboxItem.materials.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#3D322B]/12 space-y-3">
                <p className="text-[11px] text-[#3D322B]/65">
                  Illustrative inspiration visual shown for aesthetic reference.
                </p>
                <button
                  type="button"
                  onClick={() => handleInquire(activeLightboxItem)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1C1917] text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#3D322B] transition-colors cursor-pointer"
                >
                  <span>Discuss a Similar Space</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C6A46E]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
