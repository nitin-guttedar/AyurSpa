import React, { useMemo, useState } from 'react';
import { Clock, Sparkles, ArrowUpRight, Flame, ShieldAlert } from 'lucide-react';
import {
  ELEVEN_TREATMENTS,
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
  'Signature Pour',
  'Body & Thermal',
  'Targeted & Facial',
];

export const TreatmentMenu: React.FC<TreatmentMenuProps> = ({ onReserveTreatment }) => {
  const [activeCategory, setActiveCategory] = useState<RitualCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(ELEVEN_TREATMENTS[0].id);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return ELEVEN_TREATMENTS;
    return ELEVEN_TREATMENTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const spotlight = useMemo(
    () => ELEVEN_TREATMENTS.find((t) => t.id === selectedId) ?? ELEVEN_TREATMENTS[0],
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
                03 · Our Spa &amp; Massage Services
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#18211A]">
                Eleven Authentic{' '}
                <span className="italic text-[#936B30]">Ayurvedic Treatments</span>
              </h2>
              <p className="mt-3.5 text-base text-[#4A574D] font-light leading-relaxed">
                Explore calm, restorative massages, Sirodhara oil pours, aroma therapy, and herbal
                steam sessions in Madikeri—prepared fresh by trained therapists using warm botanical
                oils.
              </p>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer ${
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
            <MistReveal delayMs={100}>
              <div className="rounded-3xl overflow-hidden bg-white border border-[#0F4A1E]/12 soft-card-depth">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/uruli-pool.jpg"
                    alt="Hammered brass Uruli bowl with golden marigold petals and serene lighting at Coorg Ayur Spa"
                    className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/92 backdrop-blur-md border border-[#0F4A1E]/15 font-mono text-[10px] tracking-[0.22em] uppercase text-[#0F4A1E]">
                    Ritual {spotlight.number} · {spotlight.startingRate}
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#9A7135] block">
                    {spotlight.seoKeywordTitle}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl text-[#18211A] font-normal">
                    {spotlight.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#424E45]">
                    {spotlight.description}
                  </p>

                  <div className="mt-5 pt-5 border-t border-[#0F4A1E]/10 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="block font-mono text-[9px] tracking-[0.22em] uppercase text-[#9A7135]">
                        Botanical Blend
                      </span>
                      <span className="mt-1 block text-[#18211A] font-medium">
                        {spotlight.oilProfile}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[9px] tracking-[0.22em] uppercase text-[#9A7135]">
                        Duration &amp; Rhythm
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
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0F4A1E] hover:bg-[#195E2A] text-white text-xs tracking-[0.22em] uppercase font-medium transition-colors cursor-pointer shadow-md"
                  >
                    <span>Book {spotlight.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </MistReveal>
          </div>

          {/* Right Complete 11 Treatments Stack */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {filtered.map((ritual, idx) => {
              const isSelected = ritual.id === spotlight.id;
              return (
                <MistReveal key={ritual.id} delayMs={Math.min(idx * 40, 220)}>
                  <article
                    onClick={() => setSelectedId(ritual.id)}
                    className={`group rounded-2xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#0F4A1E] shadow-[0_14px_34px_rgba(15,74,30,0.12)]'
                        : 'bg-white/75 hover:bg-white border-[#0F4A1E]/10 hover:border-[#0F4A1E]/35 soft-card-depth'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tracking-[0.2em] text-[#9A7135] font-medium">
                          {ritual.number}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-serif text-2xl sm:text-[26px] text-[#18211A] font-normal group-hover:text-[#0F4A1E] transition-colors">
                              {ritual.name}
                            </h3>
                            {ritual.highlight && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#DCE7DD] text-[#0F4A1E] text-[9px] tracking-[0.18em] uppercase font-medium">
                                <Sparkles className="w-2.5 h-2.5 text-[#9A7135]" />
                                Signature
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[#5C695F]">
                            {ritual.sanskritOrSubtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-[#4A574D]">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#18211A]">
                          <Clock className="w-3.5 h-3.5 text-[#0F4A1E]" />
                          {ritual.duration}
                        </span>
                        {ritual.intensity === 'Thermal Detox' && (
                          <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.12em] uppercase text-[#9A7135] font-medium">
                            <Flame className="w-3 h-3" />
                            Steam
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#424E45] pl-0 sm:pl-9">
                      {ritual.description}
                    </p>

                    <div className="mt-4 pl-0 sm:pl-9 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#0F4A1E]/10">
                      <span className="text-xs italic font-serif text-[#78592A]">
                        {ritual.oilProfile} · {ritual.startingRate}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(ritual.id);
                          onReserveTreatment(ritual);
                        }}
                        className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase font-semibold text-[#0F4A1E] hover:text-[#9A7135] transition-colors cursor-pointer"
                      >
                        <span>Schedule Treatment</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                </MistReveal>
              );
            })}

            {/* Couples & Monsoon Package Highlight */}
            <div className="mt-3 rounded-2xl p-6 bg-[#0F4A1E] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
              <div>
                <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#E3C68B]">
                  Couples Suites &amp; Monsoon Steam Packages · Honest Local Rates
                </p>
                <p className="mt-1.5 text-sm text-[#E5EFE7] font-light">
                  Packages start around ₹1,500+ depending on duration and herbal steam pairing.
                  Side-by-side rose-petal suites are ready for couples visiting Coorg.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onReserveTreatment(ELEVEN_TREATMENTS[4])}
                className="shrink-0 px-5 py-2.5 rounded-full bg-white text-[#0F4A1E] hover:bg-[#FAF7F1] text-[11px] tracking-[0.18em] uppercase font-semibold transition-colors cursor-pointer"
              >
                Book Couple / Steam
              </button>
            </div>

            {/* White-Hat Non-Medical Wellness Disclaimer per PDF Pages 4 & 7 */}
            <p className="mt-2 flex items-start gap-2 text-[11px] text-[#5B675E] leading-relaxed px-1">
              <ShieldAlert className="w-3.5 h-3.5 text-[#9A7135] shrink-0 mt-0.5" />
              <span>{SPA_CONTACT.relaxationDisclaimer}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
