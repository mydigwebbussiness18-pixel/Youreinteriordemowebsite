import { useState } from 'react';
import {
  ArrowUpRight,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { StudioLogo } from './StudioLogo';

export function ContactAndFooter() {
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderCity, setSenderCity] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [draftUrl, setDraftUrl] = useState<string | null>(null);

  const handleQuickContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDraftUrl(null);

    if (!senderName.trim()) {
      setContactError('Please enter your name.');
      return;
    }
    if (senderPhone.replace(/\D/g, '').length < 10) {
      setContactError('Please enter a valid 10-digit phone number.');
      return;
    }

    setContactError(null);
    const lines = [
      'Hello JD Studio,',
      '',
      `Name: ${senderName.trim()}`,
      `Phone: ${senderPhone.trim()}`,
      senderCity.trim() ? `City: ${senderCity.trim()}` : null,
      senderMessage.trim()
        ? `Inquiry: ${senderMessage.trim()}`
        : 'Inquiry: Looking to discuss an upcoming interior design project.',
    ].filter(Boolean);

    const url = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    setDraftUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <>
      <section
        id="contact"
        className="py-20 lg:py-28 bg-[#1C1917] text-[#FAF7F2] border-t border-[#FAF7F2]/10"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Verified Studio Details & Direct Action Buttons */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#C6A46E] font-medium">
                  Connect With JD Studio
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#FAF7F2]">
                  Begin a Conversation About Your Space
                </h2>

                <dl className="mt-8 space-y-5 border-t border-[#FAF7F2]/12 pt-7 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#E8DFD1]/60">Business Name</dt>
                    <dd className="sm:col-span-2 font-medium text-[#FAF7F2]">
                      {STUDIO_CONTACT.businessName}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#E8DFD1]/60">Founder &amp; Principal</dt>
                    <dd className="sm:col-span-2 font-medium text-[#FAF7F2]">
                      {STUDIO_CONTACT.founder}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#E8DFD1]/60">Phone / WhatsApp</dt>
                    <dd className="sm:col-span-2">
                      <a
                        href={STUDIO_CONTACT.phoneTel}
                        className="font-medium text-[#FAF7F2] hover:text-[#C6A46E] transition-colors tabular-nums"
                      >
                        {STUDIO_CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#E8DFD1]/60">Service Coverage</dt>
                    <dd className="sm:col-span-2 text-[#FAF7F2]">
                      {STUDIO_CONTACT.serviceCoverage.join(' | ')}
                    </dd>
                  </div>
                </dl>

                {/* Direct Channel Action Buttons */}
                <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={STUDIO_CONTACT.phoneTel}
                    className="inline-flex items-center justify-between px-5 py-3.5 bg-[#FAF7F2] text-[#1C1917] text-xs font-medium tracking-wider hover:bg-[#E8DFD1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Phone className="w-4 h-4" />
                      <span>Call {STUDIO_CONTACT.phoneDisplay}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={STUDIO_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-5 py-3.5 border border-[#C6A46E] bg-[#A6834D]/15 text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#A6834D]/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageCircle className="w-4 h-4 text-[#C6A46E]" />
                      <span>WhatsApp Studio</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#C6A46E]" />
                  </a>

                  <a
                    href={STUDIO_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-5 py-3.5 border border-[#FAF7F2]/20 text-[#FAF7F2] text-xs font-medium tracking-wider hover:border-[#C6A46E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Instagram className="w-4 h-4 text-[#C6A46E]" />
                      <span>Instagram ({STUDIO_CONTACT.instagramHandle})</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={STUDIO_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-5 py-3.5 border border-[#FAF7F2]/20 text-[#FAF7F2] text-xs font-medium tracking-wider hover:border-[#C6A46E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#C6A46E]" />
                      <span>Open Google Maps</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Quick Contact Form via WhatsApp */}
            <div className="lg:col-span-6 bg-[#25211E] border border-[#FAF7F2]/12 p-6 sm:p-9">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF7F2]">
                Send a Quick Project Note
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#E8DFD1]/75 leading-relaxed">
                Your inquiry opens directly in WhatsApp with JD Studio—no automated bots
                or unmonitored mailboxes.
              </p>

              <form onSubmit={handleQuickContactSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs text-[#E8DFD1]/80 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Full name"
                      className="w-full bg-[#1C1917] border border-[#FAF7F2]/20 px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#E8DFD1]/40 focus:outline-none focus:border-[#C6A46E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs text-[#E8DFD1]/80 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="+91"
                      className="w-full bg-[#1C1917] border border-[#FAF7F2]/20 px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#E8DFD1]/40 focus:outline-none focus:border-[#C6A46E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-city"
                    className="block text-xs text-[#E8DFD1]/80 mb-2"
                  >
                    City / Location
                  </label>
                  <input
                    id="contact-city"
                    type="text"
                    value={senderCity}
                    onChange={(e) => setSenderCity(e.target.value)}
                    placeholder="Ahmedabad, Rajkot, or elsewhere in Gujarat"
                    className="w-full bg-[#1C1917] border border-[#FAF7F2]/20 px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#E8DFD1]/40 focus:outline-none focus:border-[#C6A46E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs text-[#E8DFD1]/80 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Tell us about your residential or commercial space..."
                    className="w-full bg-[#1C1917] border border-[#FAF7F2]/20 px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#E8DFD1]/40 focus:outline-none focus:border-[#C6A46E]"
                  />
                </div>

                {contactError && (
                  <p role="alert" className="text-xs text-[#E8A090]">
                    {contactError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#FAF7F2] text-[#1C1917] text-sm font-medium tracking-wide hover:bg-[#E8DFD1] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46E]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Continue on WhatsApp</span>
                </button>

                {draftUrl && (
                  <div className="p-3.5 bg-[#1C1917] border border-[#C6A46E]/45 text-xs text-[#E8DFD1] flex items-center justify-between gap-3">
                    <span>WhatsApp message draft prepared.</span>
                    <a
                      href={draftUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C6A46E] underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      Open WhatsApp
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Architectural Footer */}
      <footer className="bg-[#151210] text-[#E8DFD1]/75 border-t border-[#FAF7F2]/10 py-10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <StudioLogo tone="light" size="sm" />
            <div>
              <p className="font-serif text-lg tracking-[0.12em] text-[#FAF7F2]">
                JD STUDIO
              </p>
              <p className="text-xs text-[#E8DFD1]/60">
                Founder &amp; Principal Designer: {STUDIO_CONTACT.founder} ·{' '}
                {STUDIO_CONTACT.serviceCoverage.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#about" className="hover:text-[#FAF7F2] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#FAF7F2] transition-colors">
              Services
            </a>
            <a href="#portfolio" className="hover:text-[#FAF7F2] transition-colors">
              Portfolio
            </a>
            <a href="#transformations" className="hover:text-[#FAF7F2] transition-colors">
              Transformations
            </a>
            <a href="#consultation" className="hover:text-[#FAF7F2] transition-colors">
              Consultation
            </a>
            <span className="text-[#E8DFD1]/45">
              © {new Date().getFullYear()} JD Studio
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
