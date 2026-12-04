/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ConsultationSection } from './components/ConsultationSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessAndValuesSection } from './components/ProcessAndValuesSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string>('');

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1917]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectServiceForBooking={setSelectedProjectType} />
        <PortfolioSection onDiscussProject={setSelectedProjectType} />
        <BeforeAfterSection />
        <ProcessAndValuesSection />
        <ConsultationSection preselectedProjectType={selectedProjectType} />
        <InstagramSection />
        <ContactAndFooter />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
