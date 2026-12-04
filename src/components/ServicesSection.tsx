import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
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

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ServiceItem['category']>('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredServices =
    activeFilter === 'All'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeFilter);

  const featuredVisualServices = filteredServices.filter((s) => Boolean(s.image));
  const architecturalListServices = filteredServices.filter((s) => !s.image);

  const handleBookClick = (title: string) => {
    onSelectServiceForBooking(title);
    const target = document.querySelector('#consultation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F3EDE3]/65 border-b border-[#3D322B]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#3D322B]/12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              Interior Design Services
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#1C1917]">
              Bespoke Disciplines for Living, Working, and Hospitality
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#3D322B]/85 leading-relaxed">
              Proposed studio service categories spanning private residences, commercial
              environments, spatial planning, 3D visualization, and material curation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter interior design services"
            className="flex flex-wrap items-center gap-1.5 bg-[#FAF7F2] p-1 border border-[#3D322B]/12 self-start lg:self-end"
          >
            {SERVICE_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
                  activeFilter === filter
                    ? 'bg-[#1C1917] text-[#FAF7F2]'
                    : 'text-[#3D322B] hover:text-[#1C1917] hover:bg-[#E8DFD1]/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Showcase Services Grid */}
        {featuredVisualServices.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredVisualServices.map((service, index) => (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col bg-[#FAF7F2] border border-[#3D322B]/12 overflow-hidden transition-colors hover:border-[#A6834D]/60 ${
                  index === 0 && activeFilter === 'All' ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#E8DFD1] ${
                    index === 0 && activeFilter === 'All'
                      ? 'aspect-[16/9] lg:aspect-[21/10]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={service.image || ''}
                    alt={`${service.title} concept showcase`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    fallbackTitle={service.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"
                  />
                  <span className="absolute bottom-4 left-5 text-xs tracking-[0.16em] text-[#FAF7F2]/90 tabular-nums">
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

                  <div className="mt-6 pt-4 border-t border-[#3D322B]/10 flex items-center justify-between">
                    <span className="text-xs text-[#3D322B]/65">
                      Illustrative Concept Preview
                    </span>
                    <button
                      type="button"
                      onClick={() => handleBookClick(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#1C1917] hover:text-[#A6834D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
                    >
                      <span>Discuss Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Architectural Discipline Index for Specialized Services */}
        {architecturalListServices.length > 0 && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {architecturalListServices.map((service, index) => (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#FAF7F2] border border-[#3D322B]/12 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#A6834D]/60"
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
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#1C1917] hover:text-[#A6834D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
                  >
                    <span>Inquire About This Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
