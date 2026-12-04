import { memo } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { INSTAGRAM_GALLERY, STUDIO_CONTACT } from '../data/studioData';
import { SafeImage } from './SafeImage';

export const InstagramSection = memo(function InstagramSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section-optimize py-16 sm:py-20 lg:py-24 bg-[#F3EDE3]/65">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#3D322B]/12"
        >
          <div className="min-w-0">
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              Instagram Journal · {STUDIO_CONTACT.instagramHandle}
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#1C1917]">
              Studio Highlights &amp; Recent Spaces
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#3D322B]/75">
              Curated glimpses from JD Studio projects. Follow{' '}
              {STUDIO_CONTACT.instagramHandle} on Instagram for daily stories, site
              diaries, and reels.
            </p>
          </div>

          <a
            href={STUDIO_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#1C1917] text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#3D322B] transition-colors whitespace-nowrap shrink-0 self-start md:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
          >
            <Instagram className="w-4 h-4 text-[#C6A46E] shrink-0" />
            <span>Follow on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>
        </m.div>

        <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_GALLERY.map((post, idx) => (
            <m.a
              key={post.id}
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.7,
                delay: Math.min(idx * 0.05, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative aspect-[4/5] overflow-hidden bg-[#E8DFD1] border border-[#3D322B]/10 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
            >
              <SafeImage
                src={post.image}
                alt={`${post.category} — ${post.caption}`}
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                fallbackTitle={post.category}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/88 via-[#1C1917]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF7F2] translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-[11px] tracking-[0.14em] text-[#C6A46E]">
                  {post.category}
                </p>
                <p className="mt-1 text-xs leading-snug text-[#FAF7F2]/95">
                  {post.caption}
                </p>
              </div>
            </m.a>
          ))}
        </div>
      </div>
    </section>
  );
});
