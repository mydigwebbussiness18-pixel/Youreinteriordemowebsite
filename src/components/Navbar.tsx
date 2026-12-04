import { memo, useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { StudioLogo } from './StudioLogo';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Founder', href: '#founder' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar = memo(function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrolled = () => {
      rafId = null;
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrolled);
      }
    };

    updateScrolled();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleLinkClick = useCallback((href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const isLightHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 w-full transition-all duration-300 border-t ${
        isLightHeader
          ? 'bg-[#FAF7F2]/92 backdrop-blur-xl border-t-[#A6834D]/55 border-b border-b-[#3D322B]/12 text-[#1C1917] shadow-[0_8px_30px_rgba(28,25,23,0.06)]'
          : 'bg-[#1C1917]/38 backdrop-blur-md border-t-[#C6A46E]/55 border-b border-b-[#FAF7F2]/12 text-[#FAF7F2]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
        {/* Zone 1: Architectural Brand Lockup */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#hero');
          }}
          className="flex items-center gap-3 sm:gap-3.5 whitespace-nowrap shrink-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
        >
          <StudioLogo tone={isLightHeader ? 'dark' : 'light'} size="md" />
          <div className="flex items-center">
            <span className="font-display text-[1.1rem] sm:text-[1.28rem] md:text-[1.45rem] tracking-[0.2em] sm:tracking-[0.24em] font-semibold uppercase leading-none">
              JD STUDIO
            </span>
          </div>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] font-medium tracking-[0.06em]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#A6834D] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
                scrolled
                  ? 'text-[#3D322B] hover:text-[#1C1917]'
                  : 'text-[#FAF7F2]/92 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Refined Architectural CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#consultation"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#consultation');
            }}
            className={`hidden sm:inline-flex items-center justify-center gap-1.5 px-4 md:px-5 py-2.5 text-xs font-medium tracking-[0.09em] whitespace-nowrap shrink-0 border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
              isLightHeader
                ? 'bg-[#1C1917] text-[#FAF7F2] border-[#1C1917] hover:bg-[#3D322B] hover:border-[#A6834D]'
                : 'bg-[#FAF7F2]/95 text-[#1C1917] border-[#C6A46E]/65 hover:bg-white hover:border-[#C6A46E]'
            }`}
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#A6834D] shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
              isLightHeader
                ? 'text-[#1C1917] border-[#3D322B]/15 hover:bg-[#E8DFD1]/60'
                : 'text-[#FAF7F2] border-[#FAF7F2]/20 hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle centered gold hairline inlay along scrolled header bottom */}
      {isLightHeader && (
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto w-44 sm:w-72 h-px -mb-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #A6834D 50%, transparent 100%)',
            opacity: 0.65,
          }}
        />
      )}

      {/* Responsive Mobile Navigation Drawer (uses dvh for iOS/Android address bar safety) */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-t border-[#3D322B]/10 px-5 sm:px-8 py-5 pb-8 shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="py-3.5 text-base font-medium text-[#1C1917] border-b border-[#3D322B]/10 hover:text-[#A6834D] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#consultation"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#consultation');
                }}
                className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-[#1C1917] text-[#FAF7F2] text-sm font-medium tracking-wider hover:bg-[#3D322B] transition-colors"
              >
                Book a Consultation
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
});
