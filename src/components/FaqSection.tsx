import { memo, useCallback, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { STUDIO_FAQS } from '../data/studioData';

export const FaqSection = memo(function FaqSection() {
  const [openIds, setOpenIds] = useState<string[]>([STUDIO_FAQS[0].id]);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  const allExpanded = openIds.length === STUDIO_FAQS.length;

  const toggleItem = useCallback((id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleToggleAll = useCallback(() => {
    setOpenIds((prev) =>
      prev.length === STUDIO_FAQS.length ? [] : STUDIO_FAQS.map((item) => item.id)
    );
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      const total = STUDIO_FAQS.length;
      let targetIndex: number | null = null;

      if (e.key === 'ArrowDown') {
        targetIndex = (index + 1) % total;
      } else if (e.key === 'ArrowUp') {
        targetIndex = (index - 1 + total) % total;
      } else if (e.key === 'Home') {
        targetIndex = 0;
      } else if (e.key === 'End') {
        targetIndex = total - 1;
      }

      if (targetIndex !== null) {
        e.preventDefault();
        buttonRefs.current[targetIndex]?.focus();
      }
    },
    []
  );

  const scrollToConsultation = useCallback(() => {
    const el = document.querySelector('#consultation');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <section
      id="faq"
      className="section-optimize py-16 sm:py-20 lg:py-26 bg-[#FAF7F2]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Framing & Controls */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 min-w-0"
          >
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl leading-[1.12] text-[#1C1917]">
              Clarity Before Your First Consultation
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3D322B]/85">
              Essential details on JD Studio’s services, Gujarat coverage, six-stage
              design workflow, and studio appointment hours.
            </p>

            <div className="mt-7 pt-6 border-t border-[#3D322B]/12 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleToggleAll}
                className="min-h-[44px] px-4 py-2.5 border border-[#3D322B]/20 bg-[#F3EDE3]/60 text-xs font-medium tracking-wider text-[#1C1917] hover:border-[#A6834D] hover:text-[#A6834D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
              >
                {allExpanded ? 'Collapse All Questions' : 'Expand All Questions'}
              </button>

              <button
                type="button"
                onClick={scrollToConsultation}
                className="min-h-[44px] inline-flex items-center gap-1.5 py-2 text-xs font-medium tracking-wider text-[#1C1917] hover:text-[#A6834D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
              >
                <span>Ask Us Directly</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#A6834D]" />
              </button>
            </div>
          </m.div>

          {/* Right Column: Accessible Multi-Open Architectural Accordion */}
          <div className="lg:col-span-8 min-w-0 space-y-3 sm:space-y-4">
            {STUDIO_FAQS.map((item, idx) => {
              const isOpen = openIds.includes(item.id);
              const headingId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`border transition-colors duration-300 ${
                    isOpen
                      ? 'bg-[#F3EDE3]/60 border-[#A6834D]/65'
                      : 'bg-[#FAF7F2] border-[#3D322B]/14 hover:border-[#3D322B]/35'
                  }`}
                >
                  <h3>
                    <button
                      ref={(el) => {
                        buttonRefs.current[idx] = el;
                      }}
                      id={headingId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className="w-full min-h-[60px] px-4 sm:px-6 lg:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A6834D]"
                    >
                      <span className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                        <span className="text-xs font-medium tabular-nums text-[#A6834D] shrink-0">
                          {item.number}
                        </span>
                        <span className="font-serif text-lg sm:text-xl lg:text-[1.35rem] leading-snug text-[#1C1917]">
                          {item.question}
                        </span>
                      </span>

                      {/* Animated Plus / Minus Architectural Indicator */}
                      <span
                        aria-hidden="true"
                        className={`relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 border flex items-center justify-center transition-colors duration-300 ${
                          isOpen
                            ? 'border-[#A6834D] bg-[#1C1917]'
                            : 'border-[#3D322B]/20 bg-[#FAF7F2]'
                        }`}
                      >
                        {/* Horizontal Bar */}
                        <span
                          className={`block w-3.5 h-[1.5px] transition-colors duration-300 ${
                            isOpen ? 'bg-[#FAF7F2]' : 'bg-[#1C1917]'
                          }`}
                        />
                        {/* Vertical Bar (collapses smoothly via transform/opacity to form Minus) */}
                        <span
                          className={`absolute w-[1.5px] h-3.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                            isOpen
                              ? 'bg-[#FAF7F2] rotate-90 scale-y-0 opacity-0'
                              : 'bg-[#1C1917] rotate-0 scale-y-100 opacity-100'
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  {/* Smooth CSS Grid Row Height + Opacity Reveal */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 visible'
                        : 'grid-rows-[0fr] opacity-0 invisible'
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <div className="px-4 sm:px-6 lg:px-7 pb-5 sm:pb-6 pl-4 sm:pl-[3.25rem] lg:pl-[3.75rem] border-t border-[#3D322B]/10 pt-4">
                        <p className="text-sm sm:text-[15px] leading-[1.75] text-[#3D322B]/90">
                          {item.answer}
                        </p>
                        {item.highlights && item.highlights.length > 0 && (
                          <p className="mt-3.5 text-xs tracking-wide text-[#A6834D] font-medium">
                            {item.highlights.join('  ·  ')}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});
