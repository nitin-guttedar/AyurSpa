import React, { useMemo, useState } from 'react';
import { Clock, Sparkles, ArrowUpRight, Flame, ShieldAlert } from 'lucide-react';
import {
  OFFICIAL_TREATMENTS,
  RitualCategory,
  SPA_CONTACT,
  TreatmentRitual,
} from '../data/spaContent';
import { MistReveal } from './MistReveal';

interface TreatmentMenuProps {
  onReserveTreatment: (treatment: TreatmentRitual) => void;
}

const CATEGORIES: RitualCategory[] = [
  'All',
  'Ayurveda & Kizhi',
  'Body, Aroma & Oils',
  'Scrubs, Facials & Targeted',
];

export const TreatmentMenu: React.FC<TreatmentMenuProps> = ({ onReserveTreatment }) => {
  const [activeCategory, setActiveCategory] = useState<RitualCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(OFFICIAL_TREATMENTS[4].id);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return OFFICIAL_TREATMENTS;
    return OFFICIAL_TREATMENTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const spotlight = useMemo(
    () => OFFICIAL_TREATMENTS.find((t) => t.id === selectedId) ?? OFFICIAL_TREATMENTS[0],
    [selectedId]
  );

  return (
    <section
      id="rituals"
      className="relative py-24 sm:py-28 bg-[#F2ECE1] text-[#18211A] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:pl-24">
        <MistReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0F4A1E]/12">
            <div className="max-w-2xl">
              <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-[#0F4A1E] font-medium">
                03 · Complete Rate Card &amp; Therapies
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#18211A]">
                Twenty Authentic{' '}
                <span className="italic text-[#936B30]">Spa Treatments &amp; Tariffs</span>
              </h2>
              <p className="mt-3.5 text-base text-[#4A574D] font-light leading-relaxed">
                Every rate plan from our Madikeri sanctuary brochures—from 25-minute Head Massage
                (₹700), Scrubs &amp; Heritage Signature (₹1,500–₹2,500), and Almond/Olive/Aroma Oils
                (₹2,000) to flagship Elakizhi therapy (₹2,800).
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs tracking-[0.13em] uppercase transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#0F4A1E] text-white shadow-md font-medium'
                        : 'bg-white text-[#4A574D] hover:text-[#0F4A1E] border border-[#0F4A1E]/15'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </MistReveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Porcelain Spotlight Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <MistReveal delayMs={90}>
              <div className="rounded-3xl overflow-hidden bg-white border border-[#0F4A1E]/12 soft-card-depth">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/treatment-herbal-back.jpg"
                    alt="Female Ayurvedic spa therapist gently performing warm herbal poultice and body therapy at Coorg Ayur Spa Madikeri"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/92 backdrop-blur-md border border-[#0F4A1E]/15 font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E]">
                      Ritual {spotlight.number}
                    </span>
                    <span className="px-3.5 py-1 rounded-full bg-[#0F4A1E] text-white font-serif text-base font-medium shadow-sm">
                      {spotlight.priceFormatted} · {spotlight.duration}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9A7135] block">
                    {spotlight.seoKeywordTitle}
                  </span>
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-3xl text-[#18211A] font-normal">
                      {spotlight.name}
                    </h3>
                    <span className="font-serif text-2xl text-[#0F4A1E] font-semibold shrink-0">
                      {spotlight.priceFormatted}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#424E45]">
                    {spotlight.description}
                  </p>

                  <div className="mt-5 pt-5 border-t border-[#0F4A1E]/10 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-[#9A7135]">
                        Botanical Blend
                      </span>
                      <span className="mt-1 block text-[#18211A] font-medium">
                        {spotlight.oilProfile}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-[#9A7135]">
                        Duration &amp; Pace
                      </span>
                      <span className="mt-1 block text-[#18211A] font-medium">
                        {spotlight.duration} · {spotlight.intensity}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {spotlight.benefits.map((b) => (
                      <span
                        key={b}
                        className="px-3 py-1 rounded-full bg-[#DCE7DD]/55 text-[11px] text-[#0F4A1E] font-medium"
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onReserveTreatment(spotlight)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0F4A1E] hover:bg-[#195E2A] text-white text-xs tracking-[0.2em] uppercase font-medium transition-colors cursor-pointer shadow-md"
                  >
                    <span>Book {spotlight.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <p className="mt-2.5 text-center text-[10px] text-[#5B675E]">
                    {SPA_CONTACT.taxNote}
                  </p>
                </div>
              </div>
            </MistReveal>
          </div>

          {/* Right Complete 20-Item Rate Menu Cards */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {filtered.map((ritual, idx) => {
              const isSelected = ritual.id === spotlight.id;
              return (
                <MistReveal key={ritual.id} delayMs={Math.min(idx * 25, 180)}>
                  <article
                    onClick={() => setSelectedId(ritual.id)}
                    className={`group rounded-2xl p-5 sm:p-6 border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#0F4A1E] shadow-[0_14px_34px_rgba(15,74,30,0.12)]'
                        : 'bg-white/80 hover:bg-white border-[#0F4A1E]/10 hover:border-[#0F4A1E]/35 soft-card-depth'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs tracking-[0.18em] text-[#9A7135] font-medium">
                          {ritual.number}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-serif text-xl sm:text-[24px] text-[#18211A] font-normal group-hover:text-[#0F4A1E] transition-colors">
                              {ritual.name}
                            </h3>
                            {ritual.highlight && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#DCE7DD] text-[#0F4A1E] text-[9px] tracking-[0.18em] uppercase font-medium">
                                <Sparkles className="w-2.5 h-2.5 text-[#9A7135]" />
                                Signature
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#5C695F]">
                            {ritual.sanskritOrSubtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#4A574D]">
                          <Clock className="w-3.5 h-3.5 text-[#0F4A1E]" />
                          {ritual.duration}
                        </span>
                        {ritual.intensity === 'Thermal Detox' && (
                          <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.1em] uppercase text-[#9A7135] font-medium">
                            <Flame className="w-3 h-3" />
                            Steam
                          </span>
                        )}
                        <span className="px-3 py-1 rounded-full bg-[#F2ECE1] border border-[#B38846]/30 font-serif text-base sm:text-lg font-semibold text-[#0F4A1E]">
                          {ritual.priceFormatted}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#424E45] pl-0 sm:pl-8">
                      {ritual.description}
                    </p>

                    <div className="mt-3.5 pl-0 sm:pl-8 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#0F4A1E]/10">
                      <span className="text-xs italic font-serif text-[#78592A]">
                        {ritual.oilProfile}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(ritual.id);
                          onReserveTreatment(ritual);
                        }}
                        className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#0F4A1E] hover:text-[#9A7135] transition-colors cursor-pointer"
                      >
                        <span>Book Now</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                </MistReveal>
              );
            })}

            <div className="mt-2 rounded-2xl p-6 bg-[#0F4A1E] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E3C68B]">
                  Couples Suites &amp; Published Tariffs · ₹700 – ₹2,800
                </p>
                <p className="mt-1.5 text-sm text-[#E5EFE7] font-light">
                  Enjoy side-by-side Full Body Massages, Scrubs, Heritage Signature, or Steam Baths
                  in private twin-bed rose-petal suites. {SPA_CONTACT.taxNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onReserveTreatment(OFFICIAL_TREATMENTS[2])}
                className="shrink-0 px-5 py-2.5 rounded-full bg-white text-[#0F4A1E] hover:bg-[#FAF7F1] text-[11px] tracking-[0.18em] uppercase font-semibold transition-colors cursor-pointer"
              >
                Book Couple / Steam
              </button>
            </div>

            <p className="mt-1 flex items-start gap-2 text-[11px] text-[#5B675E] leading-relaxed px-1">
              <ShieldAlert className="w-3.5 h-3.5 text-[#9A7135] shrink-0 mt-0.5" />
              <span>
                {SPA_CONTACT.taxNote} {SPA_CONTACT.relaxationDisclaimer}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
