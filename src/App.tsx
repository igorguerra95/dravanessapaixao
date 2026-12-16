import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ArticlesSection } from './components/ArticlesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

export default function App() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('');

  const scrollToContact = useCallback((specialty?: string) => {
    if (specialty) {
      setSelectedSpecialty(specialty);
    }
    const el = document.getElementById('contato');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink selection:bg-[hsl(var(--gold))]/25">
        <Navbar onContactClick={() => scrollToContact()} />

        <main>
          <HeroSection onContactClick={() => scrollToContact()} />
          <ServicesSection
            onSelectServiceAndContact={(serviceTitle) =>
              scrollToContact(serviceTitle)
            }
          />
          <AboutSection onContactClick={() => scrollToContact()} />
          <ArticlesSection
            onContactClick={(topic) => scrollToContact(topic)}
          />
          <ContactSection selectedSpecialty={selectedSpecialty} />
        </main>

        <Footer />
        <WhatsAppFloatingButton />
      </div>
    </MotionConfig>
  );
}
