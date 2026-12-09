import React, { useState } from 'react';
import { BookOpen, ChevronDown, ArrowUpRight, X } from 'lucide-react';
import {
  OFFICIAL_TREATMENTS,
  JournalArticle,
  SPA_FAQS,
  WELLNESS_JOURNAL,
} from '../data/spaContent';
import { MistReveal } from './MistReveal';

interface JournalAndFaqProps {
  onReserveRitualId: (id: string) => void;
  onModalStateChange?: (open: boolean) => void;
}

export const JournalAndFaq: React.FC<JournalAndFaqProps> = ({
  onReserveRitualId,
  onModalStateChange,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  const openArticle = (article: JournalArticle) => {
    setActiveArticle(article);
    onModalStateChange?.(true);
  };

  const closeArticle = () => {
    setActiveArticle(null);
    onModalStateChange?.(false);
  };

  const recommendedTreatment = activeArticle
    ? OFFICIAL_TREATMENTS.find((t) => t.id === activeArticle.recommendedRitualId)
    : undefined;

  return (
    <section
      id="journal"
      className="relative py-24 sm:py-28 bg-[#F2ECE1] text-[#18211A] border-t border-[#0F4A1E]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:pl-24">
        <MistReveal>
          <div className="max-w-2xl pb-10 border-b border-[#0F4A1E]/12">
            <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-[#0F4A1E] font-medium">
              05 · Coorg Wellness Journal &amp; Local Guide
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#18211A]">
              Stories of{' '}
              <span className="italic text-[#936B30]">Kodagu Herbs &amp; Stillness</span>
            </h2>
            <p className="mt-3 text-base text-[#4A574D] font-light leading-relaxed">
              Travel itineraries around Madikeri Fort and Raja’s Seat, coffee scrub &amp; Elakizhi
              monsoon tips, and helpful guides before your first spa visit.
            </p>
          </div>
        </MistReveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WELLNESS_JOURNAL.map((article, idx) => (
            <MistReveal key={article.id} delayMs={idx * 65}>
              <article
                onClick={() => openArticle(article)}
                className="h-full rounded-2xl p-6 bg-white border border-[#0F4A1E]/10 hover:border-[#0F4A1E]/40 transition-all duration-300 soft-card-depth flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-[#9A7135]">
                    <span>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl sm:text-2xl leading-snug text-[#18211A] group-hover:text-[#0F4A1E] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-[#4A574D] leading-relaxed font-light">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0F4A1E]/10 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#0F4A1E] font-semibold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Guide</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </article>
            </MistReveal>
          ))}
        </div>

        <MistReveal delayMs={120}>
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#9A7135]">
                Guest Preparation &amp; Etiquette
              </span>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl text-[#18211A] font-normal">
                Frequently Asked{' '}
                <span className="italic text-[#0F4A1E]">Questions</span>
              </h3>
              <p className="mt-3 text-sm text-[#4A574D] leading-relaxed font-light">
                Everything first-time and returning guests ask before visiting our Madikeri Fort
                sanctuary—from choosing between Cream, Olive Oil, Swedish, or Deep Tissue to couples
                suites.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {SPA_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl bg-white border border-[#0F4A1E]/12 overflow-hidden soft-card-depth"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-serif text-lg sm:text-xl text-[#18211A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0F4A1E] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm text-[#4A574D] leading-relaxed border-t border-[#0F4A1E]/8">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </MistReveal>
      </div>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18211A]/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <div
            data-lenis-prevent="true"
            className="relative w-full max-w-2xl max-h-[85dvh] overflow-y-auto overscroll-contain rounded-3xl bg-[#FAF7F1] border border-[#0F4A1E]/15 p-7 sm:p-10 shadow-2xl text-[#18211A]"
            style={{ WebkitOverflowScrolling: 'touch', overscrollBehavior: 'contain' }}
          >
            <button
              type="button"
              onClick={closeArticle}
              className="absolute top-5 right-5 p-2 rounded-full bg-white border border-[#0F4A1E]/15 text-[#0F4A1E] hover:bg-[#0F4A1E] hover:text-white transition-colors cursor-pointer"
              aria-label="Close article"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#9A7135]">
              {activeArticle.category} · {activeArticle.readTime}
            </span>
            <h3 className="mt-2 font-serif text-3xl text-[#18211A] leading-tight pr-8">
              {activeArticle.title}
            </h3>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-[#424E45] leading-relaxed">
              {activeArticle.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {recommendedTreatment && (
              <div className="mt-8 rounded-2xl p-5 bg-white border border-[#0F4A1E]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E]">
                    Recommended Sanctuary Ritual
                  </span>
                  <p className="font-serif text-xl text-[#18211A]">
                    {recommendedTreatment.name} ({recommendedTreatment.duration} ·{' '}
                    {recommendedTreatment.priceFormatted})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const id = recommendedTreatment.id;
                    closeArticle();
                    onReserveRitualId(id);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#0F4A1E] text-white text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#195E2A] transition-colors cursor-pointer shrink-0"
                >
                  Book This Ritual
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
