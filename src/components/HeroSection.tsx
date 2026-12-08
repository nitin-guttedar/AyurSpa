import React from 'react';
import { ArrowDownRight, MapPin, MessageCircle, Star, Sparkles } from 'lucide-react';
import { SPA_CONTACT } from '../data/spaContent';
import { AyurSpaLogo } from './AyurSpaLogo';

interface HeroSectionProps {
  scrollProgress: number;
  onExploreRituals: () => void;
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  scrollProgress,
  onExploreRituals,
  onOpenBooking,
}) => {
  const imageParallax = Math.min(48, scrollProgress * 260);
  const contentOpacity = Math.max(0.25, 1 - scrollProgress * 2.5);

  return (
    <section
      id="hero"
      className="relative min-h-[96svh] flex items-center overflow-hidden bg-gradient-to-b from-[#FAF7F1] via-[#F7F2E8] to-[#F2ECE1] ivory-grain pt-28 pb-20"
    >
      {/* Delicate Warm Sunlight Glow Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#DCE7DD]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-12 w-[420px] h-[320px] rounded-full bg-[#E9DEC7]/60 blur-3xl"
      />

      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:pl-24 transition-opacity duration-200"
        style={{ opacity: contentOpacity }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Sunlit Editorial Column */}
          <div className="lg:col-span-7">
            {/* Verified Ratings & Landmark Pill */}
            <div className="inline-flex flex-wrap items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-[#0F4A1E]/15 shadow-sm mb-7">
              <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase text-[#0F4A1E] font-medium">
                <MapPin className="w-3 h-3 text-[#B38846]" />
                Opp. Madikeri Fort · Kodava Samaja Complex
              </span>
              <span className="h-3 w-[1px] bg-[#0F4A1E]/15" />
              <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.14em] uppercase text-[#4A574D] font-medium">
                <Star className="w-3 h-3 fill-[#D49428] text-[#D49428]" />
                {SPA_CONTACT.googleRating} Google · {SPA_CONTACT.tripAdvisorRating} TripAdvisor
              </span>
            </div>

            {/* Official Botanical Logo Showcase */}
            <div className="mb-5">
              <AyurSpaLogo variant="mark" size="lg" />
            </div>

            {/* SEO-Aligned H1 from PDF Blueprint */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] leading-[1.06] tracking-[-0.01em] text-[#18211A] font-normal">
              Welcome to{' '}
              <span className="text-[#0F4A1E]">Coorg Ayur Spa</span>,
              <span className="block italic text-[#936B30] font-normal mt-1.5">
                Madikeri’s Wellness Sanctuary
              </span>
            </h1>

            {/* Tagline Triad from PDF & Spa Wall */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.28em] uppercase text-[#0F4A1E] font-medium">
              <span>Relax</span>
              <span className="h-1 w-1 rounded-full bg-[#B38846]" />
              <span>Rejuvenate</span>
              <span className="h-1 w-1 rounded-full bg-[#B38846]" />
              <span>Revitalize</span>
              <span className="text-[#B38846] px-1">·</span>
              <span className="text-[#4A574D]">Refresh · Restore · Renew</span>
            </div>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#424E45] font-light max-w-xl">
              Authentic Kerala Ayurvedic massage, warm third-eye{' '}
              <strong className="font-medium text-[#18211A]">Sirodhara</strong> oil pours,
              soothing <strong className="font-medium text-[#18211A]">Aromatherapy</strong>,{' '}
              <strong className="font-medium text-[#18211A]">Navarakizhi</strong> boluses, and
              eucalyptus steam therapy right in the tranquil heart of Madikeri, Kodagu.
            </p>

            {/* Clear Conversion CTAs per PDF */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0F4A1E] hover:bg-[#195E2A] text-white text-xs tracking-[0.22em] uppercase font-medium transition-all duration-300 shadow-[0_12px_30px_rgba(15,74,30,0.22)] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>

              <button
                type="button"
                onClick={onExploreRituals}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#F2ECE1] border border-[#0F4A1E]/25 text-[#0F4A1E] text-xs tracking-[0.22em] uppercase font-medium transition-all duration-300 shadow-sm cursor-pointer"
              >
                <span>Explore 11 Treatments</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </div>

            {/* Trust Highlights from PDF */}
            <div className="mt-9 pt-6 border-t border-[#0F4A1E]/12 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <span className="block font-serif text-xl sm:text-2xl text-[#0F4A1E]">
                  8 AM – 8 PM
                </span>
                <span className="block text-[10px] tracking-[0.16em] uppercase text-[#4A574D] mt-0.5">
                  Open Daily
                </span>
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl text-[#0F4A1E]">
                  470+ Reviews
                </span>
                <span className="block text-[10px] tracking-[0.16em] uppercase text-[#4A574D] mt-0.5">
                  Rated 4.5★ Local
                </span>
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl text-[#0F4A1E]">
                  Solo &amp; Couple
                </span>
                <span className="block text-[10px] tracking-[0.16em] uppercase text-[#4A574D] mt-0.5">
                  Private Suites
                </span>
              </div>
            </div>
          </div>

          {/* Right Sunlit Arched Architectural Photograph Frame */}
          <div
            className="lg:col-span-5 relative will-change-transform"
            style={{ transform: `translate3d(0, ${-imageParallax * 0.35}px, 0)` }}
          >
            <div className="relative rounded-t-[180px] rounded-b-3xl overflow-hidden border-[6px] border-white bg-white soft-card-depth">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/images/apothecary-navarakizhi.jpg"
                  alt="Warm linen Navarakizhi boluses, antique brass herbal oil bowls, cardamom, turmeric, and misty Coorg greenery at Coorg Ayur Spa Madikeri"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-105"
                />
              </div>

              {/* Sunlit Floating Glass Caption */}
              <div className="p-5 sm:p-6 bg-white/95 backdrop-blur-md border-t border-[#0F4A1E]/10 flex items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-[#9A7135]">
                    <Sparkles className="w-3 h-3" />
                    Kodagu Botanical Apothecary
                  </span>
                  <p className="mt-1 font-serif text-lg sm:text-xl text-[#18211A]">
                    Warm Oils, Steam &amp; Misty Calm
                  </p>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full bg-[#DCE7DD]/70 text-[#0F4A1E] text-[10px] tracking-[0.18em] uppercase font-medium">
                  Madikeri
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Pour Scroll Cue */}
      <button
        type="button"
        onClick={() =>
          document.getElementById('uruli-pond')?.scrollIntoView({ behavior: 'smooth' })
        }
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center group cursor-pointer focus:outline-none"
        aria-label="Scroll down to begin the golden oil pour"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#0F4A1E]/80 group-hover:text-[#0F4A1E] transition-colors">
          Scroll To Begin The Pour
        </span>
        <div className="relative mt-2 h-10 w-5 flex justify-center overflow-hidden">
          <span className="w-[1.5px] h-full bg-gradient-to-b from-[#B38846] to-transparent" />
          <span className="absolute top-0 w-1.5 h-2.5 rounded-full bg-[#0F4A1E] animate-oil-drop" />
        </div>
      </button>
    </section>
  );
};
