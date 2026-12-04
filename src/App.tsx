/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SectionDivider } from './components/SectionDivider';

const FounderSection = lazy(() =>
  import('./components/FounderSection').then((m) => ({
    default: m.FounderSection,
  }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  }))
);
const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({
    default: m.PortfolioSection,
  }))
);
const BeforeAfterSection = lazy(() =>
  import('./components/BeforeAfterSection').then((m) => ({
    default: m.BeforeAfterSection,
  }))
);
const ProcessAndValuesSection = lazy(() =>
  import('./components/ProcessAndValuesSection').then((m) => ({
    default: m.ProcessAndValuesSection,
  }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({
    default: m.FaqSection,
  }))
);
const ConsultationSection = lazy(() =>
  import('./components/ConsultationSection').then((m) => ({
    default: m.ConsultationSection,
  }))
);
const InstagramSection = lazy(() =>
  import('./components/InstagramSection').then((m) => ({
    default: m.InstagramSection,
  }))
);
const ContactAndFooter = lazy(() =>
  import('./components/ContactAndFooter').then((m) => ({
    default: m.ContactAndFooter,
  }))
);
const FloatingWhatsApp = lazy(() =>
  import('./components/FloatingWhatsApp').then((m) => ({
    default: m.FloatingWhatsApp,
  }))
);

function SectionPlaceholder({
  id,
  dark = false,
  minHeight = 'min-h-[480px]',
}: {
  id?: string;
  dark?: boolean;
  minHeight?: string;
}) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className={`${minHeight} ${dark ? 'bg-[#1C1917]' : 'bg-[#FAF7F2]'}`}
    />
  );
}

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string>('');

  const handleSelectProjectType = useCallback((projectType: string) => {
    setSelectedProjectType(projectType);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FAF7F2] text-[#1C1917]">
          <ScrollProgressBar />
          <Navbar />
          <main className="w-full max-w-full overflow-x-clip">
            <HeroSection />
            <AboutSection />

            <SectionDivider variant="inlay" topBg="#FAF7F2" bottomBg="#F7F3EC" />

            <Suspense fallback={<SectionPlaceholder id="founder" minHeight="min-h-[540px]" />}>
              <FounderSection />
            </Suspense>

            <SectionDivider variant="drafted-ticks" topBg="#F7F3EC" bottomBg="#F6F2EB" />

            <Suspense fallback={<SectionPlaceholder id="services" minHeight="min-h-[680px]" />}>
              <ServicesSection onSelectServiceForBooking={handleSelectProjectType} />
            </Suspense>

            <SectionDivider variant="arch" topBg="#F6F2EB" bottomBg="#FAF7F2" />

            <Suspense fallback={<SectionPlaceholder id="portfolio" minHeight="min-h-[720px]" />}>
              <PortfolioSection onDiscussProject={handleSelectProjectType} />
            </Suspense>

            <SectionDivider variant="arch" tone="light-to-dark" topBg="#FAF7F2" bottomBg="#1C1917" />

            <Suspense
              fallback={<SectionPlaceholder id="transformations" dark minHeight="min-h-[620px]" />}
            >
              <BeforeAfterSection />
            </Suspense>

            <SectionDivider variant="stepped" tone="dark-to-light" topBg="#1C1917" bottomBg="#FAF7F2" />

            <Suspense fallback={<SectionPlaceholder id="process" minHeight="min-h-[640px]" />}>
              <ProcessAndValuesSection />
            </Suspense>

            <SectionDivider variant="monograph" topBg="#F5F0E8" bottomBg="#FAF7F2" />

            <Suspense fallback={<SectionPlaceholder id="faq" minHeight="min-h-[540px]" />}>
              <FaqSection />
            </Suspense>

            <SectionDivider variant="drafted-ticks" topBg="#FAF7F2" bottomBg="#FAF7F2" />

            <Suspense fallback={<SectionPlaceholder id="consultation" minHeight="min-h-[620px]" />}>
              <ConsultationSection preselectedProjectType={selectedProjectType} />
            </Suspense>

            <SectionDivider variant="drafted-ticks" topBg="#FAF7F2" bottomBg="#F6F2EB" />

            <Suspense fallback={<SectionPlaceholder minHeight="min-h-[380px]" />}>
              <InstagramSection />
            </Suspense>

            <SectionDivider variant="arch" tone="light-to-dark" topBg="#F6F2EB" bottomBg="#1C1917" />

            <Suspense fallback={<SectionPlaceholder id="contact" dark minHeight="min-h-[540px]" />}>
              <ContactAndFooter />
            </Suspense>
          </main>

          <Suspense fallback={null}>
            <FloatingWhatsApp />
          </Suspense>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
