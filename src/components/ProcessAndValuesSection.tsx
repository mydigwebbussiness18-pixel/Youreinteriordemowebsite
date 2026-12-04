import { memo } from 'react';
import {
  Box,
  ClipboardList,
  Compass,
  Layers,
  MessageSquare,
  Presentation,
} from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { DESIGN_PROCESS, WHY_JD_STUDIO } from '../data/studioData';
import { SectionDivider } from './SectionDivider';

const PROCESS_ICONS = [
  MessageSquare,
  ClipboardList,
  Compass,
  Layers,
  Box,
  Presentation,
];

export const ProcessAndValuesSection = memo(function ProcessAndValuesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Design Process Timeline */}
      <section id="process" className="section-optimize py-16 sm:py-20 lg:py-28 bg-[#FAF7F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-[#3D322B]/12"
          >
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
                Design Process
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#1C1917]">
                A Structured Journey From First Conversation to Final Presentation
              </h2>
            </div>
            <p className="text-sm text-[#3D322B]/80 max-w-md lg:text-right leading-relaxed">
              Six deliberate milestones ensure clarity, alignment, and creative
              confidence throughout every residential and commercial commission.
            </p>
          </m.div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {DESIGN_PROCESS.map((item, idx) => {
              const Icon = PROCESS_ICONS[idx] || Compass;
              return (
                <m.div
                  key={item.step}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.7, delay: Math.min(idx * 0.05, 0.2), ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#F3EDE3]/55 border border-[#3D322B]/12 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#A6834D]/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-3xl text-[#A6834D] tabular-nums">
                        {item.step}
                      </span>
                      <div className="w-10 h-10 border border-[#3D322B]/15 bg-[#FAF7F2] flex items-center justify-center text-[#3D322B]">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="mt-5 sm:mt-6 font-serif text-2xl text-[#1C1917] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#3D322B]/85">
                      {item.description}
                    </p>
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sculptural Arch Divider bridging Ivory Process into Warm Alabaster Pillars */}
      <SectionDivider variant="arch" topBg="#FAF7F2" bottomBg="#F5F0E8" />

      {/* Why JD Studio Section */}
      <section className="section-optimize py-16 sm:py-20 lg:py-24 bg-[#F3EDE3]/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 min-w-0"
            >
              <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
                Why JD Studio
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl leading-[1.12] text-[#1C1917]">
                Thoughtful Stewardship, Built for Everyday Living
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3D322B]/85">
                Led by Jinal Desai, our practice combines architectural rigor with
                sensitivity to how spaces feel, age, and support daily life.
              </p>
            </m.div>

            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8"
            >
              {WHY_JD_STUDIO.map((pillar) => (
                <div
                  key={pillar.index}
                  className="pt-5 border-t border-[#3D322B]/15 flex flex-col min-w-0"
                >
                  <span className="text-xs text-[#A6834D] tabular-nums font-medium">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-[#1C1917]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D322B]/85">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </m.div>
          </div>
        </div>
      </section>
    </>
  );
});
