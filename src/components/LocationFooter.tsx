import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  MessageCircle,
  Star,
  Compass,
  Send,
  Mail,
  X,
} from 'lucide-react';
import { GUEST_REFLECTIONS, SPA_CONTACT } from '../data/spaContent';
import { AyurSpaLogo } from './AyurSpaLogo';
import { MistReveal } from './MistReveal';

interface LocationFooterProps {
  onOpenBooking: () => void;
  onModalStateChange?: (open: boolean) => void;
}

type PolicyModalType = 'privacy' | 'terms' | 'cancellation' | null;

export const LocationFooter: React.FC<LocationFooterProps> = ({
  onOpenBooking,
  onModalStateChange,
}) => {
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [sentNotice, setSentNotice] = useState(false);
  const [policyModal, setPolicyModal] = useState<PolicyModalType>(null);

  const openPolicy = (type: PolicyModalType) => {
    setPolicyModal(type);
    onModalStateChange?.(Boolean(type));
  };

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `Namaste Coorg Ayur Spa,`,
      contactName ? `Name: ${contactName}` : null,
      contactPhone ? `Phone: ${contactPhone}` : null,
      contactMsg ? `Inquiry: ${contactMsg}` : `Requesting callback & treatment availability.`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(
      `${SPA_CONTACT.whatsappBase}?text=${encodeURIComponent(body)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3500);
  };

  return (
    <section
      id="visit"
      className="relative pt-24 pb-14 bg-[#FAF7F1] text-[#18211A] border-t border-[#0F4A1E]/12 ivory-grain"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:pl-24">
        <MistReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0F4A1E]/12">
            <div>
              <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-[#0F4A1E] font-medium">
                06 · Guest Reviews &amp; Contact Coorg Ayur Spa
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#18211A]">
                Trusted Across{' '}
                <span className="italic text-[#936B30]">Madikeri &amp; Kodagu</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#0F4A1E]/15 shadow-sm">
                <Star className="w-3.5 h-3.5 fill-[#D49428] text-[#D49428]" />
                <span className="text-xs text-[#0F4A1E] font-semibold">
                  {SPA_CONTACT.googleRating} ★ Google
                </span>
                <span className="text-[11px] text-[#4A574D]">· {SPA_CONTACT.reviewSummaryCount}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#0F4A1E]/15 shadow-sm">
                <Star className="w-3.5 h-3.5 fill-[#0F4A1E] text-[#0F4A1E]" />
                <span className="text-xs text-[#0F4A1E] font-semibold">
                  {SPA_CONTACT.tripAdvisorRating} ★ TripAdvisor
                </span>
              </div>
            </div>
          </div>
        </MistReveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {GUEST_REFLECTIONS.map((ref, idx) => (
            <MistReveal key={ref.id} delayMs={idx * 80}>
              <blockquote className="h-full rounded-2xl p-7 bg-white border border-[#0F4A1E]/10 flex flex-col justify-between soft-card-depth">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#0F4A1E] font-medium">
                      {ref.treatment}
                    </span>
                    <span className="text-[10px] font-mono text-[#9A7135]">{ref.platform}</span>
                  </div>
                  <p className="mt-4 font-serif text-xl leading-relaxed text-[#253027] italic">
                    “{ref.quote}”
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#0F4A1E]/10 text-xs">
                  <span className="block text-[#0F4A1E] font-semibold">{ref.guest}</span>
                  <span className="block text-[#5B675E] mt-0.5">{ref.origin}</span>
                </footer>
              </blockquote>
            </MistReveal>
          ))}
        </div>

        <MistReveal delayMs={100}>
          <div className="mt-16 rounded-3xl overflow-hidden border border-[#0F4A1E]/15 bg-white soft-card-depth">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-8 sm:p-11 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#9A7135]">
                    Get In Touch · Consistent NAP
                  </span>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#18211A] font-normal">
                    Visit{' '}
                    <span className="italic text-[#0F4A1E]">Kodava Samaja Complex</span>
                  </h3>
                  <p className="mt-2 text-sm text-[#4A574D] font-light leading-relaxed">
                    Located on Main Road directly opposite Madikeri Fort. Call, email, or chat on
                    WhatsApp for instant slot confirmation.
                  </p>

                  <dl className="mt-6 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#0F4A1E] mt-1 shrink-0" />
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9A7135]">
                          Address
                        </dt>
                        <dd className="mt-0.5 text-[#18211A] font-medium">
                          {SPA_CONTACT.brandName} · {SPA_CONTACT.addressLine1}
                          <br />
                          <span className="text-[#4A574D] font-normal">
                            {SPA_CONTACT.addressLine2}
                          </span>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#0F4A1E] mt-1 shrink-0" />
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9A7135]">
                          WhatsApp &amp; Landline
                        </dt>
                        <dd className="mt-0.5 flex flex-wrap items-center gap-x-5 gap-y-1">
                          <a
                            href={SPA_CONTACT.phoneMobileHref}
                            className="text-[#0F4A1E] font-semibold hover:underline"
                          >
                            WhatsApp / Mob: {SPA_CONTACT.phoneMobileRaw}
                          </a>
                          <a
                            href={SPA_CONTACT.phoneLandlineHref}
                            className="text-[#4A574D] hover:text-[#0F4A1E] font-medium"
                          >
                            Landline: {SPA_CONTACT.phoneLandline}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#0F4A1E] mt-1 shrink-0" />
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9A7135]">
                          Email
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={SPA_CONTACT.emailHref}
                            className="text-[#0F4A1E] font-medium hover:underline"
                          >
                            {SPA_CONTACT.email}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#0F4A1E] mt-1 shrink-0" />
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9A7135]">
                          Opening Hours
                        </dt>
                        <dd className="mt-0.5 text-[#18211A]">{SPA_CONTACT.hours}</dd>
                      </div>
                    </div>
                  </dl>

                  <form
                    onSubmit={handleQuickInquiry}
                    className="mt-7 pt-6 border-t border-[#0F4A1E]/10 space-y-3"
                  >
                    <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E]">
                      Quick Message / Callback Request
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="rounded-xl bg-[#FAF7F1] border border-[#0F4A1E]/15 focus:border-[#0F4A1E] px-3.5 py-2.5 text-sm text-[#18211A] placeholder:text-[#78837A] outline-none"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="rounded-xl bg-[#FAF7F1] border border-[#0F4A1E]/15 focus:border-[#0F4A1E] px-3.5 py-2.5 text-sm text-[#18211A] placeholder:text-[#78837A] outline-none"
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        placeholder="Preferred treatment, date or question..."
                        value={contactMsg}
                        onChange={(e) => setContactMsg(e.target.value)}
                        className="flex-1 rounded-xl bg-[#FAF7F1] border border-[#0F4A1E]/15 focus:border-[#0F4A1E] px-3.5 py-2.5 text-sm text-[#18211A] placeholder:text-[#78837A] outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F4A1E] hover:bg-[#195E2A] text-white text-xs tracking-[0.16em] uppercase font-medium transition-colors cursor-pointer shrink-0"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Send via WhatsApp
                      </button>
                    </div>
                    {sentNotice && (
                      <p className="text-xs text-[#0F4A1E] font-medium">
                        Opening WhatsApp concierge desk for {SPA_CONTACT.phoneMobileRaw}...
                      </p>
                    )}
                  </form>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[380px] bg-[#E8EFE9] border-t lg:border-t-0 lg:border-l border-[#0F4A1E]/10 p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-45"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 52% 46%, rgba(15,74,30,0.12) 0%, transparent 56%), linear-gradient(to right, rgba(15,74,30,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,74,30,0.08) 1px, transparent 1px)',
                    backgroundSize: '100% 100%, 40px 40px, 40px 40px',
                  }}
                />

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs text-[#0F4A1E] font-mono tracking-[0.18em] uppercase font-medium">
                    <Compass className="w-4 h-4" />
                    12.421° N · 75.738° E · Madikeri
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/90 border border-[#0F4A1E]/15 text-[10px] tracking-[0.18em] uppercase text-[#0F4A1E] font-medium">
                    Central Kodagu
                  </span>
                </div>

                <div className="relative z-10 my-8 flex flex-col items-center justify-center text-center">
                  <div className="relative flex items-center justify-center">
                    <span className="absolute h-28 w-28 rounded-full border border-[#0F4A1E]/25 animate-ping" />
                    <span className="absolute h-22 w-22 rounded-full border border-[#B38846]/45" />
                    <a
                      href={SPA_CONTACT.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="relative px-4 py-3 rounded-2xl bg-white border border-[#0F4A1E]/20 shadow-lg hover:scale-105 transition-transform"
                      aria-label="Open Coorg Ayur Spa Madikeri in Google Maps"
                    >
                      <AyurSpaLogo variant="mark" size="sm" />
                    </a>
                  </div>
                  <p className="mt-5 font-serif text-2xl text-[#18211A]">
                    Opp. Madikeri Fort · Kodava Samaja Complex
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center gap-3">
                    <a
                      href={SPA_CONTACT.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F4A1E] hover:bg-[#195E2A] text-white text-[11px] tracking-[0.18em] uppercase font-medium transition-colors shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open Google Maps
                    </a>
                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#0F4A1E]/25 text-[#0F4A1E] text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[#FAF7F1] transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Book Suite
                    </button>
                  </div>
                </div>

                <div className="relative z-10 grid grid-cols-3 gap-3 pt-4 border-t border-[#0F4A1E]/12 text-center">
                  <div className="rounded-xl bg-white/90 p-3 border border-[#0F4A1E]/10">
                    <span className="block font-serif text-lg text-[#0F4A1E] font-medium">1 min</span>
                    <span className="block text-[10px] tracking-[0.14em] uppercase text-[#4A574D]">
                      Madikeri Fort
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/90 p-3 border border-[#0F4A1E]/10">
                    <span className="block font-serif text-lg text-[#0F4A1E] font-medium">5 min</span>
                    <span className="block text-[10px] tracking-[0.14em] uppercase text-[#4A574D]">
                      Raja’s Seat
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/90 p-3 border border-[#0F4A1E]/10">
                    <span className="block font-serif text-lg text-[#0F4A1E] font-medium">15 min</span>
                    <span className="block text-[10px] tracking-[0.14em] uppercase text-[#4A574D]">
                      Abbey Falls Rd
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MistReveal>

        <footer className="mt-14 pt-8 border-t border-[#0F4A1E]/12 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#4A574D]">
          <AyurSpaLogo variant="horizontal" size="sm" />

          <div className="flex flex-wrap items-center justify-center gap-5 text-[11px]">
            <button
              type="button"
              onClick={() => openPolicy('privacy')}
              className="hover:text-[#0F4A1E] underline-offset-4 hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => openPolicy('terms')}
              className="hover:text-[#0F4A1E] underline-offset-4 hover:underline cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => openPolicy('cancellation')}
              className="hover:text-[#0F4A1E] underline-offset-4 hover:underline cursor-pointer"
            >
              Cancellation &amp; Spa Etiquette
            </button>
          </div>

          <div className="text-[11px] text-center md:text-right space-y-1">
            <p>
              © {new Date().getFullYear()} Coorg Ayur Spa · {SPA_CONTACT.email}
            </p>
            <p className="text-[#5B675E]">
              Designed and developed by{' '}
              <a
                href="https://www.damadigitalanalytics.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0F4A1E] hover:text-[#936B30] underline underline-offset-4 transition-colors"
              >
                Dama Digitals
              </a>
            </p>
          </div>
        </footer>
      </div>

      {policyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18211A]/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <div
            data-lenis-prevent="true"
            className="relative w-full max-w-lg max-h-[85dvh] overflow-y-auto overscroll-contain rounded-3xl bg-[#FAF7F1] border border-[#0F4A1E]/15 p-7 shadow-2xl text-[#18211A]"
          >
            <button
              type="button"
              onClick={() => openPolicy(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white border border-[#0F4A1E]/15 text-[#0F4A1E] cursor-pointer"
              aria-label="Close policy dialog"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#9A7135]">
              Coorg Ayur Spa · Guest Policy
            </span>
            <h4 className="mt-2 font-serif text-2xl text-[#0F4A1E]">
              {policyModal === 'privacy'
                ? 'Privacy Policy'
                : policyModal === 'terms'
                  ? 'Terms of Service'
                  : 'Cancellation & Etiquette Policy'}
            </h4>
            <p className="mt-3 text-sm text-[#424E45] leading-relaxed">
              {policyModal === 'privacy' &&
                `Booking inquiries submitted through this site open directly in WhatsApp (7848986262), your email client (${SPA_CONTACT.email}), or phone dialer (08272295919); no personal health details or payment card numbers are stored in this browser.`}
              {policyModal === 'terms' &&
                `${SPA_CONTACT.relaxationDisclaimer} Walk-ins and advance appointments are served daily between 8:00 AM and 8:00 PM subject to suite availability.`}
              {policyModal === 'cancellation' &&
                `Please notify our reception desk (WhatsApp ${SPA_CONTACT.phoneMobileRaw}, landline ${SPA_CONTACT.phoneLandline}, or ${SPA_CONTACT.email}) at least 2 hours prior if you wish to reschedule or cancel your reserved time window.`}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
