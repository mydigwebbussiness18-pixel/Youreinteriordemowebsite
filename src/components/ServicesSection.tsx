import { memo, useCallback, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

const SERVICE_FILTERS: Array<'All' | ServiceItem['category']> = [
  'All',
  'Residential',
  'Commercial',
  'Advisory & Craft',
];

export const ServicesSection = memo(function ServicesSection({
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ServiceItem['category']>('All');
  const shouldReduceMotion = useReducedMotion();

  const { featuredVisualServices, architecturalListServices } = useMemo(() => {
    const filtered =
      activeFilter === 'All'
        ? SERVICES
        : SERVICES.filter((item) => item.category === activeFilter);
    return {
      featuredVisualServices: filtered.filter((s) => Boolean(s.image)),
      architecturalListServices: filtered.filter((s) => !s.image),
    };
  }, [activeFilter]);

  const handleBookClick = useCallback(
    (title: string) => {
      onSelectServiceForBooking(title);
      const target = document.querySelector('#consultation');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [onSelectServiceForBooking]
  );

  return (
    <section
      id="services"
      className="section-optimize py-16 sm:py-20 lg:py-28 bg-[#F3EDE3]/65"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Category Filter */}
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-10 sm:pb-12 border-b border-[#3D322B]/12"
        >
          <div className="max-w-2xl min-w-0">
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              Interior Design Services
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#1C1917]">
              Bespoke Disciplines for Living, Working, and Hospitality
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#3D322B]/85 leading-relaxed">
              Comprehensive interior architecture and styling disciplines across
              3BHK residences, boutique salons, commercial offices, 3D visualization,
              and bespoke material curation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter interior design services"
            className="flex flex-wrap items-center gap-1.5 bg-[#FAF7F2] p-1 border border-[#3D322B]/12 self-start lg:self-end w-full sm:w-auto max-w-full"
          >
            {SERVICE_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 sm:px-4 py-2 min-h-[40px] text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
                  activeFilter === filter
                    ? 'bg-[#1C1917] text-[#FAF7F2]'
                    : 'text-[#3D322B] hover:text-[#1C1917] hover:bg-[#E8DFD1]/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </m.div>

        {/* Visual Showcase Services Grid */}
        {featuredVisualServices.length > 0 && (
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredVisualServices.map((service, index) => (
              <m.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(index * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col min-w-0 bg-[#FAF7F2] border border-[#3D322B]/12 overflow-hidden transition-colors hover:border-[#A6834D]/60 ${
                  index === 0 && activeFilter === 'All' ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#E8DFD1] ${
                    index === 0 && activeFilter === 'All'
                      ? 'aspect-[16/10] lg:aspect-[21/10]'
                      : service.aspectClass || 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={service.image || ''}
                    alt={`${service.title} by JD Studio`}
                    sizes={
                      index === 0 && activeFilter === 'All'
                        ? '(max-width: 1024px) 100vw, 66vw'
                        : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
                    }
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    fallbackTitle={service.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/65 via-transparent to-transparent opacity-65 group-hover:opacity-85 transition-opacity"
                  />
                  <span className="absolute bottom-4 left-5 text-xs tracking-[0.16em] text-[#FAF7F2]/92 tabular-nums">
                    {service.number} · {service.category}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-[#1C1917] group-hover:text-[#A6834D] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3D322B]/85">
                      {service.description}
                    </p>
                    <p className="mt-4 text-xs text-[#3D322B]/70">
                      {service.highlights.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#3D322B]/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#3D322B]/65">
                      JD Studio Signature Scope
                    </span>
                    <button
                      type="button"
                      onClick={() => handleBookClick(service.title)}
                      className="inline-flex items-center gap-1.5 py-1.5 text-xs font-medium tracking-wide text-[#1C1917] hover:text-[#A6834D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
                    >
                      <span>Discuss Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </m.article>
            ))}
          </div>
        )}

        {/* Architectural Discipline Index for Specialized Services */}
        {architecturalListServices.length > 0 && (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {architecturalListServices.map((service, index) => (
              <m.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(index * 0.05, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-[#FAF7F2] border border-[#3D322B]/12 p-6 sm:p-7 flex flex-col justify-between min-w-0 transition-colors hover:border-[#A6834D]/60"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#3D322B]/70">
                    <span className="tabular-nums font-medium text-[#A6834D]">
                      {service.number}
                    </span>
                    <span>{service.category}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl text-[#1C1917] group-hover:text-[#A6834D] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3D322B]/85">
                    {service.description}
                  </p>
                  <p className="mt-4 text-xs text-[#3D322B]/70">
                    {service.highlights.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#3D322B]/10 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleBookClick(service.title)}
                    className="inline-flex items-center gap-1.5 py-1.5 text-xs font-medium tracking-wide text-[#1C1917] hover:text-[#A6834D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
                  >
                    <span>Inquire About This Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </m.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
});
