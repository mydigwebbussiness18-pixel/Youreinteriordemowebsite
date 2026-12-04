import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { TRANSFORMATIONS, type TransformationItem } from '../data/studioData';
import { getWebpCandidate, SafeImage } from './SafeImage';

export const BeforeAfterSection = memo(function BeforeAfterSection() {
  const [activeId, setActiveId] = useState<string>(TRANSFORMATIONS[0].id);
  const [sliderPercent, setSliderPercent] = useState<number>(50);
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const isDraggingRef = useRef(false);
  const livePercentRef = useRef(50);
  const rafRef = useRef<number | null>(null);

  const activeItem: TransformationItem =
    TRANSFORMATIONS.find((item) => item.id === activeId) || TRANSFORMATIONS[0];

  const applySliderDomPosition = useCallback((pct: number) => {
    const container = containerRef.current;
    if (container) {
      container.style.setProperty('--slider-pos', `${pct}%`);
    }
    if (readoutRef.current) {
      readoutRef.current.textContent = `${Math.round(pct)}%`;
    }
  }, []);

  useEffect(() => {
    livePercentRef.current = sliderPercent;
    applySliderDomPosition(sliderPercent);
  }, [sliderPercent, applySliderDomPosition]);

  useEffect(() => {
    const preloaded: HTMLImageElement[] = [];
    const seen = new Set<string>();

    for (const item of TRANSFORMATIONS) {
      for (const rawUrl of [item.beforeImage, item.afterImage]) {
        const fastUrl = getWebpCandidate(rawUrl) || rawUrl;
        if (!seen.has(fastUrl)) {
          seen.add(fastUrl);
          const img = new window.Image();
          img.decoding = 'async';
          img.src = fastUrl;
          preloaded.push(img);
        }
      }
    }

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const schedulePositionUpdate = useCallback(
    (clientX: number) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0) return;
      const raw = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(95, Math.max(5, raw));
      livePercentRef.current = clamped;

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          applySliderDomPosition(livePercentRef.current);
        });
      }
    },
    [applySliderDomPosition]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      isDraggingRef.current = true;
      schedulePositionUpdate(e.clientX);
    },
    [schedulePositionUpdate]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      schedulePositionUpdate(e.clientX);
    },
    [schedulePositionUpdate]
  );

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setSliderPercent(Math.round(livePercentRef.current));
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPercent((prev) => Math.max(5, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPercent((prev) => Math.min(95, prev + 4));
    }
  }, []);

  return (
    <section
      id="transformations"
      className="section-optimize py-16 sm:py-20 lg:py-28 bg-[#1C1917] text-[#FAF7F2]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#FAF7F2]/12"
        >
          <div className="max-w-2xl min-w-0">
            <p className="text-xs tracking-[0.2em] text-[#C6A46E] font-medium">
              Before &amp; After Transformations
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#FAF7F2]">
              From Raw Structural Shell to Considered Luxury
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#E8DFD1]/75 max-w-md lg:text-right leading-relaxed">
            Drag the comparison line horizontally to explore architectural transformations.
            Presented as illustrative concept demo examples.
          </p>
        </m.div>

        {/* Category Switcher */}
        <div
          role="tablist"
          aria-label="Before and after transformation categories"
          className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2"
        >
          {TRANSFORMATIONS.map((item) => {
            const isSelected = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveId(item.id);
                  setSliderPercent(50);
                }}
                className={`px-3.5 sm:px-4 py-2 min-h-[40px] text-xs font-medium tracking-wide whitespace-nowrap shrink-0 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E] ${
                  isSelected
                    ? 'bg-[#FAF7F2] text-[#1C1917] border-[#FAF7F2]'
                    : 'bg-transparent text-[#E8DFD1]/80 border-[#FAF7F2]/20 hover:border-[#C6A46E] hover:text-[#FAF7F2]'
                }`}
              >
                {item.category}
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Stage */}
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch"
        >
          <div className="lg:col-span-9 min-w-0">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ ['--slider-pos' as string]: `${sliderPercent}%` }}
              className="relative w-full min-h-[240px] aspect-[4/3] sm:aspect-[16/9] overflow-hidden select-none touch-none bg-[#2A2522] border border-[#FAF7F2]/15 cursor-ew-resize"
            >
              {/* AFTER Layer (Full width base) */}
              <div className="absolute inset-0 w-full h-full">
                <SafeImage
                  key={`after-${activeItem.id}-${activeItem.afterImage}`}
                  src={activeItem.afterImage}
                  alt={`${activeItem.category} finished luxury interior`}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 75vw"
                  className="w-full h-full object-cover object-center pointer-events-none"
                  fallbackTitle={`${activeItem.category} After`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/50 via-transparent to-[#1C1917]/25 pointer-events-none"
                />
              </div>

              {/* BEFORE Layer (Zero-rerender CSS var clip-path) */}
              <div
                className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
                style={{
                  clipPath: 'inset(0 calc(100% - var(--slider-pos, 50%)) 0 0)',
                }}
              >
                <SafeImage
                  key={`before-${activeItem.id}-${activeItem.beforeImage}`}
                  src={activeItem.beforeImage}
                  alt={`${activeItem.category} pre-renovation architectural shell`}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 75vw"
                  className={`w-full h-full object-cover object-center pointer-events-none ${
                    activeItem.beforeMode === 'architectural-shell'
                      ? 'grayscale contrast-125 brightness-[0.68]'
                      : ''
                  }`}
                  fallbackTitle={`${activeItem.category} Before`}
                />

                {/* Architectural CAD blueprint overlay for matched architectural-shell modes */}
                {activeItem.beforeMode === 'architectural-shell' && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#1C1917]/38 architectural-grid"
                  >
                    <svg
                      viewBox="0 0 1200 675"
                      preserveAspectRatio="none"
                      className="w-full h-full opacity-45"
                    >
                      <line x1="0" y1="120" x2="1200" y2="120" stroke="#FAF7F2" strokeWidth="0.75" strokeDasharray="6 6" />
                      <line x1="0" y1="540" x2="1200" y2="540" stroke="#FAF7F2" strokeWidth="0.75" strokeDasharray="6 6" />
                      <line x1="360" y1="0" x2="360" y2="675" stroke="#C6A46E" strokeWidth="0.75" strokeDasharray="4 6" />
                      <line x1="840" y1="0" x2="840" y2="675" stroke="#C6A46E" strokeWidth="0.75" strokeDasharray="4 6" />
                    </svg>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/60 via-transparent to-[#1C1917]/35"
                />
              </div>

              {/* Persistent BEFORE and AFTER Labels */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 pointer-events-none bg-[#1C1917]/80 backdrop-blur-sm border border-[#FAF7F2]/20 px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.16em] text-[#FAF7F2]">
                BEFORE
              </div>
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 pointer-events-none bg-[#FAF7F2]/92 text-[#1C1917] px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.16em]">
                AFTER
              </div>

              {/* Vertical Divider Line & Tactile Drag Handle */}
              <div
                role="slider"
                tabIndex={0}
                aria-label="Before and after comparison slider"
                aria-valuemin={5}
                aria-valuemax={95}
                aria-valuenow={Math.round(sliderPercent)}
                onKeyDown={handleKeyDown}
                style={{ left: 'var(--slider-pos, 50%)' }}
                className="absolute inset-y-0 z-20 -translate-x-1/2 flex items-center justify-center focus-visible:outline-none"
              >
                <div className="w-[2px] h-full bg-[#FAF7F2] shadow-[0_0_14px_rgba(0,0,0,0.65)]" />
                <div className="absolute w-11 h-11 rounded-full bg-[#FAF7F2] text-[#1C1917] border border-[#A6834D] shadow-xl flex items-center justify-center transition-transform duration-150 hover:scale-105">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Transformation Notes & Quick Controls */}
          <div className="lg:col-span-3 min-w-0 flex flex-col justify-between bg-[#25211E] border border-[#FAF7F2]/12 p-5 sm:p-7">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#C6A46E]">
                {activeItem.demoBadge}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[#FAF7F2] leading-snug">
                {activeItem.title}
              </h3>
              <p className="mt-3 text-sm text-[#E8DFD1]/80 leading-relaxed">
                {activeItem.subtitle}
              </p>

              <div className="mt-6 pt-5 border-t border-[#FAF7F2]/12 space-y-4">
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-[#E8DFD1]/60">
                    {activeItem.beforeLabel}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#E8DFD1]/85">
                    {activeItem.beforeNote}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-[#C6A46E]">
                    {activeItem.afterLabel}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#FAF7F2]">
                    {activeItem.afterNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#FAF7F2]/12">
              <div className="flex items-center justify-between text-xs text-[#E8DFD1]/70 mb-2.5">
                <span>Split Position</span>
                <span ref={readoutRef} className="tabular-nums">
                  {Math.round(sliderPercent)}%
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSliderPercent(92)}
                  className="min-h-[44px] py-2.5 text-xs border border-[#FAF7F2]/20 text-[#E8DFD1] hover:border-[#C6A46E] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPercent(50)}
                  className="min-h-[44px] py-2.5 text-xs border border-[#FAF7F2]/20 text-[#E8DFD1] hover:border-[#C6A46E] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPercent(8)}
                  className="min-h-[44px] py-2.5 text-xs border border-[#FAF7F2]/20 text-[#E8DFD1] hover:border-[#C6A46E] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  After
                </button>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
});
