/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { FaqSection } from './components/FaqSection';
import { ContactConfig, ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'padilla_studio_contact_v1';

const DEFAULT_CONTACT_CONFIG: ContactConfig = {
  whatsapp: '',
  email: '',
  instagram: '',
  facebook: '',
};

export default function App() {
  const [contactConfig, setContactConfig] = useState<ContactConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          whatsapp: typeof parsed.whatsapp === 'string' ? parsed.whatsapp : '',
          email: typeof parsed.email === 'string' ? parsed.email : '',
          instagram: typeof parsed.instagram === 'string' ? parsed.instagram : '',
          facebook: typeof parsed.facebook === 'string' ? parsed.facebook : '',
        };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_CONTACT_CONFIG;
  });

  const [quotePreset, setQuotePreset] = useState('');
  const [quotePresetTimestamp, setQuotePresetTimestamp] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contactConfig));
    } catch {
      // Ignore storage errors
    }
  }, [contactConfig]);

  const scrollToContact = (presetText?: string) => {
    if (presetText) {
      setQuotePreset(presetText);
      setQuotePresetTimestamp(Date.now());
    }
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#160826] text-white">
      <Navbar onQuoteClick={() => scrollToContact()} />

      <main>
        <HeroSection onQuoteClick={() => scrollToContact()} />
        <AboutSection />
        <ServicesSection onSelectQuotePreset={(text) => scrollToContact(text)} />
        <PortfolioSection onSelectQuotePreset={(text) => scrollToContact(text)} />
        <ProcessSection />
        <FaqSection />
        <ContactSection
          contactConfig={contactConfig}
          onSaveContactConfig={setContactConfig}
          quotePreset={quotePreset}
          quotePresetTimestamp={quotePresetTimestamp}
        />
      </main>

      <Footer contactConfig={contactConfig} />
    </div>
  );
}
