import { ArrowUpRight, Instagram } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { INSTAGRAM_GALLERY, STUDIO_CONTACT } from '../data/studioData';
import { SafeImage } from './SafeImage';

export function InstagramSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 lg:py-24 bg-[#F3EDE3]/65 border-t border-[#3D322B]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#3D322B]/12">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              Instagram Journal · {STUDIO_CONTACT.instagramHandle}
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#1C1917]">
              Inside the Studio Moodboard
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#3D322B]/75">
              Illustrative visual preview inspired by JD Studio&apos;s aesthetic feed.
              Visit Instagram for live studio stories and highlights.
            </p>
          </div>

          <a
            href={STUDIO_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#1C1917] text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#3D322B] transition-colors whitespace-nowrap shrink-0 self-start md:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
          >
            <Instagram className="w-4 h-4 text-[#C6A46E]" />
            <span>Follow on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_GALLERY.map((post, idx) => (
            <motion.a
              key={post.id}
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[4/5] overflow-hidden bg-[#E8DFD1] border border-[#3D322B]/10 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
            >
              <SafeImage
                src={post.image}
                alt={`${post.category} — ${post.caption}`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                fallbackTitle={post.category}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF7F2] translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-[11px] tracking-[0.14em] text-[#C6A46E]">
                  {post.category}
                </p>
                <p className="mt-1 text-xs leading-snug text-[#FAF7F2]/95">
                  {post.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
