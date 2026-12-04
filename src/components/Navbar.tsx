import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { StudioLogo } from './StudioLogo';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#3D322B]/12 text-[#1C1917]'
          : 'bg-gradient-to-b from-[#1C1917]/65 via-[#1C1917]/28 to-transparent text-[#FAF7F2]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#hero');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
        >
          <StudioLogo tone={scrolled || mobileOpen ? 'dark' : 'light'} size="sm" />
          <span className="font-serif text-xl md:text-2xl tracking-[0.14em] font-medium">
            JD STUDIO
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#A6834D] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
                scrolled
                  ? 'text-[#3D322B] hover:text-[#1C1917]'
                  : 'text-[#FAF7F2]/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#consultation"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#consultation');
            }}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-[0.08em] whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
              scrolled || mobileOpen
                ? 'bg-[#1C1917] text-[#FAF7F2] hover:bg-[#3D322B]'
                : 'bg-[#FAF7F2] text-[#1C1917] hover:bg-[#E8DFD1]'
            }`}
          >
            Book Consultation
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
              scrolled || mobileOpen
                ? 'text-[#1C1917] hover:bg-[#E8DFD1]/60'
                : 'text-[#FAF7F2] hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-t border-[#3D322B]/10 px-6 py-6 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="py-3 text-base font-medium text-[#1C1917] border-b border-[#3D322B]/10 hover:text-[#A6834D] transition-colors"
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
}
