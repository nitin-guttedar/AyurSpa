import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import {
  POUR_CHAPTERS,
  ShirodharaPourSpine,
  ShirodharaThreadDivider,
} from './components/ShirodharaPourSpine';
import { TreatmentMenu } from './components/TreatmentMenu';
import { SanctuaryShowcase } from './components/SanctuaryShowcase';
import { JournalAndFaq } from './components/JournalAndFaq';
import { LocationFooter } from './components/LocationFooter';
import { BookingDrawer } from './components/BookingDrawer';
import { MistReveal } from './components/MistReveal';
import { SANCTUARY_PILLARS, TreatmentRitual } from './data/spaContent';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [externalModalOpen, setExternalModalOpen] = useState(false);
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string | undefined>(undefined);

  const isAnyModalOpen = bookingOpen || externalModalOpen;

  // Freeze Lenis smooth scroll & document body scroll whenever any modal/drawer is open
  useEffect(() => {
    if (isAnyModalOpen) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
  }, [isAnyModalOpen]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const updateScrollMetrics = (scrollY: number, velocity: number) => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.max(0, Math.min(1, scrollY / maxScroll)));
      setScrollVelocity(velocity);

      const focalY = scrollY + window.innerHeight * 0.34;
      let current = POUR_CHAPTERS[0].id;
      for (const ch of POUR_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= focalY) {
          current = ch.id;
        }
      }
      setActiveSection(current);
    };

    if (!prefersReduced) {
      const lenis = new Lenis({
        duration: 1.35,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', (e: { scroll: number; velocity: number }) => {
        updateScrollMetrics(e.scroll, e.velocity);
      });

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      return () => {
        cancelAnimationFrame(rafId);
        lenis.destroy();
        lenisRef.current = null;
      };
    } else {
      const onScroll = () => updateScrollMetrics(window.scrollY, 0);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener('scroll', onScroll);
    }
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.3 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenBooking = useCallback((treatmentId?: string) => {
    if (treatmentId) setSelectedTreatmentId(treatmentId);
    setBookingOpen(true);
  }, []);

  const handleReserveTreatment = useCallback((treatment: TreatmentRitual) => {
    setSelectedTreatmentId(treatment.id);
    setBookingOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F1] text-[#18211A] relative">
      <Navbar
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
        activeSection={activeSection}
      />

      <ShirodharaPourSpine
        scrollProgress={scrollProgress}
        scrollVelocity={scrollVelocity}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection
          scrollProgress={scrollProgress}
          onExploreRituals={() => handleNavigate('rituals')}
          onOpenBooking={() => handleOpenBooking()}
        />

        <div className="bg-gradient-to-b from-[#F2ECE1] to-[#FAF7F1]">
          <ShirodharaThreadDivider label="Traditional Kerala Calm" />
        </div>

        <section
          id="about"
          className="relative py-20 sm:py-26 bg-[#FAF7F1] text-[#18211A] overflow-hidden ivory-grain"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:pl-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <MistReveal>
                  <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-[#0F4A1E] font-medium">
                    02 · About Coorg Ayur Spa
                  </span>
                  <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#18211A]">
                    Traditional Ayurveda in{' '}
                    <span className="italic text-[#936B30]">Madikeri’s Mist</span>
                  </h2>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#424E45] font-light">
                    Situated right across from historic Madikeri Fort at Kodava Samaja Complex,
                    Coorg Ayur Spa brings calm Kerala bodywork, warm herbal oils, aromatic Coorg
                    coffee scrubs, and soothing steam therapy to travelers and residents seeking
                    unhurried rest.
                  </p>
                </MistReveal>

                <div className="mt-8 space-y-5">
                  {SANCTUARY_PILLARS.map((pillar, idx) => (
                    <MistReveal key={pillar.word} delayMs={90 + idx * 70}>
                      <div className="flex items-start gap-4 pb-5 border-b border-[#0F4A1E]/10 last:border-0 last:pb-0">
                        <span className="font-serif italic text-xl text-[#9A7135] w-7 shrink-0">
                          {pillar.roman}.
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl text-[#18211A] tracking-wide">
                            {pillar.word}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-[#4A574D] font-light leading-relaxed">
                            {pillar.detail}
                          </p>
                        </div>
                      </div>
                    </MistReveal>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <MistReveal delayMs={130}>
                  <div className="rounded-3xl overflow-hidden border-[6px] border-white bg-white soft-card-depth">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src="/images/apothecary-navarakizhi.jpg"
                        alt="Warm herbal linen boluses, antique brass oil katori bowls, cardamom, turmeric, and misty Coorg greenery at Coorg Ayur Spa"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 sm:p-6 bg-white flex items-center justify-between gap-4 border-t border-[#0F4A1E]/10">
                      <div>
                        <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#9A7135]">
                          Authentic Ingredients
                        </span>
                        <p className="mt-1 font-serif text-xl text-[#18211A]">
                          Fresh Botanical Oils, Herbs &amp; Coorg Spices
                        </p>
                      </div>
                      <span className="shrink-0 px-3 py-1 rounded-full bg-[#DCE7DD]/70 text-[#0F4A1E] text-[10px] tracking-[0.16em] uppercase font-medium">
                        Since Madikeri
                      </span>
                    </div>
                  </div>
                </MistReveal>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-gradient-to-b from-[#FAF7F1] to-[#F2ECE1]">
          <ShirodharaThreadDivider label="Twelve Official Treatments" />
        </div>

        <TreatmentMenu onReserveTreatment={handleReserveTreatment} />

        <div className="bg-gradient-to-b from-[#F2ECE1] to-[#FAF7F1]">
          <ShirodharaThreadDivider label="Inside Madikeri Sanctuary" />
        </div>

        <SanctuaryShowcase />

        <JournalAndFaq
          onReserveRitualId={(id) => handleOpenBooking(id)}
          onModalStateChange={setExternalModalOpen}
        />

        <LocationFooter
          onOpenBooking={() => handleOpenBooking()}
          onModalStateChange={setExternalModalOpen}
        />
      </main>

      <BookingDrawer
        isOpen={bookingOpen}
        initialTreatmentId={selectedTreatmentId}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export default App;
