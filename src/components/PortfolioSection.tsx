import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import {
  DETAIL_VIGNETTES,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type DetailVignetteItem,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  onDiscussProject: (projectType: string) => void;
}

type LightboxItem =
  | {
      kind: 'project';
      data: PortfolioItem;
    }
  | {
      kind: 'vignette';
      data: DetailVignetteItem;
    };

export const PortfolioSection = memo(function PortfolioSection({
  onDiscussProject,
}: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(
    () =>
      selectedCategory === 'All'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter(
            (item) =>
              item.category === selectedCategory ||
              item.secondaryCategories?.includes(selectedCategory)
          ),
    [selectedCategory]
  );

  const filteredVignettes = useMemo(
    () =>
      selectedCategory === 'All'
        ? DETAIL_VIGNETTES
        : DETAIL_VIGNETTES.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  const combinedGallery: LightboxItem[] = useMemo(
    () => [
      ...filteredItems.map((data) => ({ kind: 'project' as const, data })),
      ...filteredVignettes.map((data) => ({ kind: 'vignette' as const, data })),
    ],
    [filteredItems, filteredVignettes]
  );

  const activeLightbox: LightboxItem | null =
    lightboxIndex !== null && combinedGallery[lightboxIndex]
      ? combinedGallery[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % combinedGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + combinedGallery.length) % combinedGallery.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, combinedGallery.length]);

  const handleInquire = useCallback(
    (spaceType: string) => {
      setLightboxIndex(null);
      onDiscussProject(spaceType);
      const target = document.querySelector('#consultation');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [onDiscussProject]
  );

  return (
    <section id="portfolio" className="section-optimize py-16 sm:py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#3D322B]/12"
        >
          <div className="max-w-2xl min-w-0">
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              Selected Studio Works
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#1C1917]">
              Bespoke Residences, Boutique Salons &amp; Creative Studios
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#3D322B]/78 max-w-md lg:text-right leading-relaxed">
            Real residential and commercial interiors designed by Jinal Desai &amp; JD
            Studio—curated across living rooms, suites, kitchens, salons, and workspaces.
          </p>
        </m.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2"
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
                className={`px-3.5 sm:px-4 py-2 min-h-[40px] text-xs font-medium tracking-wide whitespace-nowrap shrink-0 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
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

        {/* Primary High-Resolution Masonry / Bento Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {filteredItems.map((item, idx) => {
            const colSpanClass =
              item.aspect === 'wide'
                ? 'lg:col-span-7'
                : 'lg:col-span-5';

            const aspectClass =
              item.aspect === 'wide'
                ? 'aspect-[16/10]'
                : 'aspect-[4/4.4] sm:aspect-[4/4.2]';

            return (
              <m.article
                key={`${selectedCategory}-${item.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${colSpanClass} min-w-0 group cursor-pointer bg-[#F3EDE3]/50 border border-[#3D322B]/10 overflow-hidden flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="text-left w-full flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A6834D] cursor-pointer"
                >
                  <div className={`relative w-full overflow-hidden bg-[#E8DFD1] ${aspectClass}`}>
                    <SafeImage
                      src={item.image}
                      alt={`${item.title} — ${item.spaceType} by JD Studio`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 48vw"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      fallbackTitle={item.title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/82 via-[#1C1917]/18 to-transparent opacity-72 group-hover:opacity-90 transition-opacity duration-300"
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
                        <span>{item.creditLine}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl sm:text-2xl text-[#FAF7F2] leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Clean Metadata Footer */}
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-4 border-t border-[#3D322B]/10 bg-[#FAF7F2]">
                    <div className="min-w-0">
                      <p className="text-xs text-[#3D322B]/75 truncate">
                        {item.spaceType} · {item.materials.slice(0, 3).join(' / ')}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#1C1917] group-hover:text-[#A6834D] transition-colors whitespace-nowrap shrink-0">
                      Open Gallery
                    </span>
                  </div>
                </button>
              </m.article>
            );
          })}
        </div>

        {/* Architectural Detail Vignettes — Crisp Native-Scale Contact Sheet for All 8 Detail Photos */}
        {filteredVignettes.length > 0 && (
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 sm:mt-16 pt-12 border-t border-[#3D322B]/12"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
                  Architectural Vignettes
                </p>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl text-[#1C1917]">
                  Room Angles, Joinery &amp; Styling Highlights
                </h3>
              </div>
              <p className="text-xs text-[#3D322B]/70">
                Click any vignette to inspect space details
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {filteredVignettes.map((vignette, vIdx) => {
                const galleryIdx = filteredItems.length + vIdx;
                return (
                  <button
                    key={`${selectedCategory}-${vignette.id}`}
                    type="button"
                    onClick={() => setLightboxIndex(galleryIdx)}
                    className="group min-w-0 text-left bg-[#F3EDE3]/65 border border-[#3D322B]/12 p-3 sm:p-4 flex flex-col justify-between transition-colors hover:border-[#A6834D]/65 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
                  >
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#E8DFD1]">
                      <SafeImage
                        src={vignette.image}
                        alt={`${vignette.title} — JD Studio interior detail`}
                        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 240px"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        fallbackTitle={vignette.title}
                      />
                    </div>
                    <div className="pt-3">
                      <p className="text-[11px] tracking-[0.14em] text-[#A6834D]">
                        {vignette.category}
                      </p>
                      <h4 className="mt-1 font-serif text-base sm:text-lg text-[#1C1917] leading-snug group-hover:text-[#A6834D] transition-colors">
                        {vignette.title}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>
          </m.div>
        )}
      </div>

      {/* Fullscreen Project Gallery Lightbox Modal */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.data.title}
          className="fixed inset-0 z-50 bg-[#1C1917]/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-[calc(100vw-1.5rem)] sm:max-w-6xl bg-[#FAF7F2] text-[#1C1917] grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden overscroll-contain shadow-2xl max-h-[90dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close project gallery"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-11 h-11 bg-[#1C1917] text-[#FAF7F2] hover:bg-[#A6834D] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Media Canvas (Adaptive mat framing for compact vignettes vs full-bleed HD photos) */}
            <div className="lg:col-span-8 min-w-0 relative bg-[#1C1917] flex items-center justify-center min-h-[240px] sm:min-h-[420px] lg:min-h-[560px]">
              {activeLightbox.kind === 'project' ? (
                <SafeImage
                  src={activeLightbox.data.image}
                  alt={activeLightbox.data.title}
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="w-full h-full max-h-[52dvh] lg:max-h-[84dvh] object-contain bg-[#151210]"
                  fallbackTitle={activeLightbox.data.title}
                />
              ) : (
                <div className="p-6 sm:p-14 flex items-center justify-center w-full h-full bg-[#241F1C]">
                  <div className="bg-[#FAF7F2] p-3 sm:p-4 shadow-2xl max-w-[360px]">
                    <SafeImage
                      src={activeLightbox.data.image}
                      alt={activeLightbox.data.title}
                      loading="eager"
                      className="w-full h-auto max-h-[44dvh] object-contain"
                      fallbackTitle={activeLightbox.data.title}
                    />
                  </div>
                </div>
              )}

              {/* Next / Prev Controls */}
              {combinedGallery.length > 1 && (
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + combinedGallery.length) %
                          combinedGallery.length
                      )
                    }
                    className="w-11 h-11 bg-[#FAF7F2]/92 text-[#1C1917] hover:bg-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % combinedGallery.length)
                    }
                    className="w-11 h-11 bg-[#FAF7F2]/92 text-[#1C1917] hover:bg-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Editorial Project Notes */}
            <div className="lg:col-span-4 min-w-0 p-5 sm:p-8 flex flex-col justify-between lg:overflow-y-auto">
              <div>
                <p className="text-xs tracking-[0.16em] text-[#A6834D] font-medium pr-10">
                  {activeLightbox.data.category} ·{' '}
                  {activeLightbox.kind === 'project'
                    ? activeLightbox.data.creditLine
                    : 'Architectural Detail'}
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#1C1917] leading-tight">
                  {activeLightbox.data.title}
                </h3>

                {activeLightbox.kind === 'project' ? (
                  <>
                    <p className="mt-2 text-xs text-[#3D322B]/70">
                      {activeLightbox.data.spaceType}
                    </p>
                    <p className="mt-4 sm:mt-5 text-sm leading-relaxed text-[#3D322B]">
                      {activeLightbox.data.summary}
                    </p>
                    <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#3D322B]/12">
                      <p className="text-xs font-medium text-[#1C1917] mb-2">
                        Material &amp; Finish Direction
                      </p>
                      <p className="text-xs leading-relaxed text-[#3D322B]/80">
                        {activeLightbox.data.materials.join(' · ')}
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="mt-4 sm:mt-5 text-sm leading-relaxed text-[#3D322B]">
                    {activeLightbox.data.spaceNote}
                  </p>
                )}
              </div>

              <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-[#3D322B]/12 space-y-3">
                <p className="text-[11px] text-[#3D322B]/65">
                  JD Studio Original Project Photography · {lightboxIndex + 1} /{' '}
                  {combinedGallery.length}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleInquire(
                      activeLightbox.kind === 'project'
                        ? activeLightbox.data.spaceType
                        : activeLightbox.data.title
                    )
                  }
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
});
