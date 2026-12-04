import { memo, useCallback, useEffect, useState } from 'react';
import { Calendar, Clock, MessageCircle } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import {
  CONSULTATION_SLOTS,
  PROJECT_TYPES,
  STUDIO_CONTACT,
  STUDIO_HOURS,
} from '../data/studioData';

interface ConsultationSectionProps {
  preselectedProjectType: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isSundayDate(dateValue: string): boolean {
  if (!dateValue) return false;
  const parsed = new Date(`${dateValue}T00:00:00`);
  return !Number.isNaN(parsed.getTime()) && parsed.getDay() === 0;
}

export const ConsultationSection = memo(function ConsultationSection({
  preselectedProjectType,
}: ConsultationSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState(CONSULTATION_SLOTS[0]);
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [requirements, setRequirements] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedProjectType) return;
    const matched = PROJECT_TYPES.find(
      (pt) =>
        pt.toLowerCase().includes(preselectedProjectType.toLowerCase()) ||
        preselectedProjectType.toLowerCase().includes(pt.toLowerCase())
    );
    if (matched) {
      setProjectType(matched);
    } else {
      setRequirements((prev) =>
        prev.includes(preselectedProjectType)
          ? prev
          : `Interested in: ${preselectedProjectType}${prev ? `\n${prev}` : ''}`
      );
    }
  }, [preselectedProjectType]);

  const sundayBlocked = isSundayDate(preferredDate);

  const handleDateChange = useCallback((val: string) => {
    setPreferredDate(val);
    setPreparedWhatsAppUrl(null);
    if (isSundayDate(val)) {
      setFormError(
        'JD Studio is CLOSED on Sundays. Please choose Monday through Saturday (11 AM – 7 PM).'
      );
    } else {
      setFormError(null);
    }
  }, []);

  const buildWhatsAppLink = useCallback((): string => {
    const formattedDate = preferredDate
      ? new Date(`${preferredDate}T00:00:00`).toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : 'To be discussed';

    const messageLines = [
      'Hello JD Studio (Jinal Desai),',
      '',
      'I would like to request an interior design consultation (subject to studio confirmation):',
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Preferred Date: ${formattedDate}`,
      `• Preferred Time Slot: ${preferredSlot}`,
      `• Project Type: ${projectType}`,
      requirements.trim()
        ? `• Project Requirements: ${requirements.trim()}`
        : '• Project Requirements: Would love to discuss scope during consultation.',
    ];

    return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;
  }, [name, phone, preferredDate, preferredSlot, projectType, requirements]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setPreparedWhatsAppUrl(null);

      if (!name.trim()) {
        setFormError('Please enter your name.');
        return;
      }
      const cleanDigits = phone.replace(/\D/g, '');
      if (cleanDigits.length < 10) {
        setFormError('Please enter a valid 10-digit phone number.');
        return;
      }
      if (!preferredDate) {
        setFormError('Please select a preferred date (Monday to Saturday).');
        return;
      }
      if (isSundayDate(preferredDate)) {
        setFormError(
          'Sunday appointments are unavailable as JD Studio is closed on Sundays. Please select Monday to Saturday.'
        );
        return;
      }

      setFormError(null);
      const whatsappHref = buildWhatsAppLink();
      setPreparedWhatsAppUrl(whatsappHref);

      const anchor = document.createElement('a');
      anchor.href = whatsappHref;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    },
    [buildWhatsAppLink, name, phone, preferredDate]
  );

  return (
    <section
      id="consultation"
      className="section-optimize py-16 sm:py-20 lg:py-28 bg-[#FAF7F2]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Left Column: Headline & Studio Working Hours */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <p className="text-xs tracking-[0.2em] text-[#A6834D] font-medium">
              Consultation &amp; Appointments
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] text-[#1C1917]">
              LET&apos;S CREATE SOMETHING BEAUTIFUL TOGETHER.
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#3D322B]/85">
              Share your project vision and preferred time window. Your appointment
              request is sent directly to JD Studio via WhatsApp and remains subject
              to studio confirmation.
            </p>

            {/* Studio Working Hours Card */}
            <div className="mt-8 bg-[#F3EDE3]/70 border border-[#3D322B]/12 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#3D322B]/12">
                <Clock className="w-4 h-4 text-[#A6834D]" />
                <h3 className="font-serif text-2xl text-[#1C1917]">
                  Studio Working Hours
                </h3>
              </div>

              <dl className="mt-4 divide-y divide-[#3D322B]/10 text-sm">
                {STUDIO_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="py-2.5 flex items-center justify-between gap-4"
                  >
                    <dt className="text-[#3D322B] font-medium">{row.day}</dt>
                    <dd
                      className={`tabular-nums ${
                        row.open
                          ? 'text-[#1C1917]'
                          : 'text-[#8C3B2B] font-medium tracking-wider text-xs'
                      }`}
                    >
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 pt-4 border-t border-[#3D322B]/12 text-xs text-[#3D322B]/75 leading-relaxed">
                Consultations are scheduled Monday through Saturday between 11 AM and 7 PM.
                Sunday requests are disabled.
              </p>
            </div>
          </m.div>

          {/* Right Column: Interactive Appointment Request Form */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0 bg-[#F3EDE3]/45 border border-[#3D322B]/15 p-4 sm:p-9 lg:p-10"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div className="min-w-0">
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-[#3D322B] mb-2"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full min-w-0 max-w-full bg-[#FAF7F2] border border-[#3D322B]/20 px-4 py-3 text-base sm:text-sm text-[#1C1917] placeholder:text-[#3D322B]/45 focus:outline-none focus:border-[#A6834D]"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-medium text-[#3D322B] mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full min-w-0 max-w-full bg-[#FAF7F2] border border-[#3D322B]/20 px-4 py-3 text-base sm:text-sm text-[#1C1917] placeholder:text-[#3D322B]/45 focus:outline-none focus:border-[#A6834D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div className="min-w-0">
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-medium text-[#3D322B] mb-2"
                  >
                    Preferred Date (Mon – Sat) *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={getTodayIso()}
                    required
                    value={preferredDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className={`w-full min-w-0 max-w-full appearance-none bg-[#FAF7F2] border px-4 py-3 text-base sm:text-sm text-[#1C1917] focus:outline-none ${
                      sundayBlocked
                        ? 'border-[#8C3B2B] focus:border-[#8C3B2B]'
                        : 'border-[#3D322B]/20 focus:border-[#A6834D]'
                    }`}
                  />
                  {sundayBlocked && (
                    <p className="mt-1.5 text-xs text-[#8C3B2B]">
                      Sundays are closed. Please choose Monday–Saturday.
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="booking-project-type"
                    className="block text-xs font-medium text-[#3D322B] mb-2"
                  >
                    Project Type
                  </label>
                  <select
                    id="booking-project-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#3D322B]/20 px-4 py-3 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#A6834D]"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preferred Time Slot Buttons */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-medium text-[#3D322B]">
                    Preferred Time Slot (Mon–Sat)
                  </span>
                  <span className="text-xs text-[#3D322B]/65 inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>1-hour window</span>
                  </span>
                </div>
                <div
                  role="radiogroup"
                  aria-label="Preferred consultation time slot"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                >
                  {CONSULTATION_SLOTS.map((slot) => {
                    const isSelected = preferredSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setPreferredSlot(slot)}
                        className={`min-h-[44px] px-2 sm:px-3 py-2.5 text-[11px] sm:text-xs font-medium border tabular-nums whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D] ${
                          isSelected
                            ? 'bg-[#1C1917] text-[#FAF7F2] border-[#1C1917]'
                            : 'bg-[#FAF7F2] text-[#3D322B] border-[#3D322B]/18 hover:border-[#A6834D]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-requirements"
                  className="block text-xs font-medium text-[#3D322B] mb-2"
                >
                  Project Requirements
                </label>
                <textarea
                  id="booking-requirements"
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Share property city (e.g., Ahmedabad, Rajkot), approximate size, or spaces you would like designed..."
                  className="w-full bg-[#FAF7F2] border border-[#3D322B]/20 px-4 py-3 text-base sm:text-sm text-[#1C1917] placeholder:text-[#3D322B]/45 focus:outline-none focus:border-[#A6834D]"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3.5 bg-[#8C3B2B]/10 border border-[#8C3B2B]/30 text-xs text-[#8C3B2B]"
                >
                  {formError}
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#3D322B]/75 max-w-sm leading-relaxed">
                  Opens WhatsApp with a pre-filled request. Appointment remains subject
                  to confirmation by JD Studio.
                </p>

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#1C1917] text-[#FAF7F2] text-sm font-medium tracking-wide hover:bg-[#3D322B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6834D]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A46E] shrink-0" />
                  <span>Request via WhatsApp</span>
                </button>
              </div>

              {preparedWhatsAppUrl && (
                <div className="p-4 bg-[#FAF7F2] border border-[#A6834D]/50 text-xs text-[#3D322B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span>
                    WhatsApp message prepared. Subject to studio confirmation once
                    sent.
                  </span>
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1C1917] underline underline-offset-4 hover:text-[#A6834D] whitespace-nowrap shrink-0"
                  >
                    Open WhatsApp Draft
                  </a>
                </div>
              )}
            </form>
          </m.div>
        </div>
      </div>
    </section>
  );
});
