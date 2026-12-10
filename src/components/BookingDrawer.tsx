import React, { useEffect, useState } from 'react';
import { X, MessageCircle, Phone, Check, Sparkles, Mail } from 'lucide-react';
import { OFFICIAL_TREATMENTS, SPA_CONTACT } from '../data/spaContent';
import { AyurSpaLogo } from './AyurSpaLogo';

interface BookingDrawerProps {
  isOpen: boolean;
  initialTreatmentId?: string;
  onClose: () => void;
}

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  isOpen,
  initialTreatmentId,
  onClose,
}) => {
  const [treatmentId, setTreatmentId] = useState(
    initialTreatmentId || OFFICIAL_TREATMENTS[0].id
  );
  const [optionIndex, setOptionIndex] = useState(0);
  const [suiteType, setSuiteType] = useState<'Solo Suite' | 'Couples Twin Suite'>('Solo Suite');
  const [pressure, setPressure] = useState<'Whisper Soft' | 'Balanced' | 'Deep Grounding'>(
    'Balanced'
  );
  const [guestName, setGuestName] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Morning · 10:00 AM – 1:00 PM');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialTreatmentId) {
      setTreatmentId(initialTreatmentId);
      setOptionIndex(0);
    }
  }, [initialTreatmentId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedTreatment =
    OFFICIAL_TREATMENTS.find((t) => t.id === treatmentId) ?? OFFICIAL_TREATMENTS[0];

  const activeVariant = selectedTreatment.durationOptions?.[optionIndex];
  const displayDuration = activeVariant?.duration ?? selectedTreatment.duration;
  const displayPrice = activeVariant?.priceFormatted ?? selectedTreatment.priceFormatted;

  const summaryMessage = [
    `Namaste Coorg Ayur Spa (Madikeri),`,
    `I would like to book an appointment:`,
    `• Treatment: ${selectedTreatment.name} (${displayDuration} · ${displayPrice} + taxes)`,
    `• Suite: ${suiteType}`,
    `• Preferred Pressure: ${pressure}`,
    preferredDate ? `• Date: ${preferredDate}` : `• Date: Today / Flexible`,
    `• Window: ${timeSlot}`,
    guestName ? `• Guest Name: ${guestName}` : null,
    notes ? `• Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = `${SPA_CONTACT.whatsappBase}?text=${encodeURIComponent(summaryMessage)}`;
  const emailHref = `mailto:${SPA_CONTACT.email}?subject=${encodeURIComponent(
    `Spa Appointment Request — ${selectedTreatment.name}`
  )}&body=${encodeURIComponent(summaryMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve an Appointment at Coorg Ayur Spa"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#18211A]/45 backdrop-blur-sm transition-opacity"
      />

      <div
        data-lenis-prevent="true"
        className="relative z-10 w-full max-w-lg h-[100dvh] max-h-[100dvh] overflow-y-auto overscroll-contain bg-[#FAF7F1] border-l border-[#0F4A1E]/15 text-[#18211A] p-6 sm:p-8 flex flex-col justify-between shadow-2xl"
        style={{ WebkitOverflowScrolling: 'touch', overscrollBehavior: 'contain' }}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#0F4A1E]/12">
            <AyurSpaLogo variant="horizontal" size="sm" />
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white border border-[#0F4A1E]/15 hover:bg-[#0F4A1E] text-[#0F4A1E] hover:text-white transition-colors cursor-pointer"
              aria-label="Close booking drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-5">
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#9A7135]">
              Kodava Samaja Complex · 8 AM – 8 PM Daily
            </span>
            <h2 className="mt-1.5 font-serif text-3xl font-normal text-[#18211A]">
              Book Your <span className="italic text-[#0F4A1E]">Sanctuary Session</span>
            </h2>
            <p className="mt-1.5 text-xs text-[#4A574D] leading-relaxed">
              Send your selected treatment directly to our Madikeri reception via WhatsApp, email,
              or landline call.
            </p>
          </div>

          <div className="mt-4 rounded-2xl bg-white border border-[#0F4A1E]/15 p-3.5 flex items-center justify-between gap-3">
            <div>
              <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-[#9A7135]">
                Selected Treatment
              </span>
              <span className="font-serif text-lg text-[#18211A] leading-tight">
                {selectedTreatment.name}
              </span>
            </div>
            <div className="text-right shrink-0">
              <span className="block font-serif text-xl font-semibold text-[#0F4A1E]">
                {displayPrice}
              </span>
              <span className="block font-mono text-[10px] text-[#4A574D]">
                {displayDuration} · +Taxes
              </span>
            </div>
          </div>

          <form
            className="mt-5 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappHref, '_blank', 'noopener,noreferrer');
            }}
          >
            <div>
              <label
                htmlFor="ritual-select"
                className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-1.5"
              >
                Select Treatment
              </label>
              <select
                id="ritual-select"
                value={treatmentId}
                onChange={(e) => {
                  setTreatmentId(e.target.value);
                  setOptionIndex(0);
                }}
                className="w-full rounded-xl bg-white border border-[#0F4A1E]/18 focus:border-[#0F4A1E] px-4 py-3 text-sm text-[#18211A] outline-none shadow-sm"
              >
                {OFFICIAL_TREATMENTS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.number} · {t.name} ({t.duration}) — {t.priceFormatted}
                  </option>
                ))}
              </select>
            </div>

            {selectedTreatment.durationOptions && (
              <div>
                <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-1.5">
                  Choose Session Duration &amp; Tariff
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {selectedTreatment.durationOptions.map((opt, idx) => (
                    <button
                      key={opt.duration}
                      type="button"
                      onClick={() => setOptionIndex(idx)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        optionIndex === idx
                          ? 'bg-[#0F4A1E] border-[#0F4A1E] text-white shadow-sm'
                          : 'bg-white border-[#0F4A1E]/15 text-[#4A574D] hover:border-[#0F4A1E]/40'
                      }`}
                    >
                      {opt.duration} · {opt.priceFormatted}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-1.5">
                Suite Preference
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(['Solo Suite', 'Couples Twin Suite'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSuiteType(option)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                      suiteType === option
                        ? 'bg-[#0F4A1E] border-[#0F4A1E] text-white shadow-sm'
                        : 'bg-white border-[#0F4A1E]/15 text-[#4A574D] hover:border-[#0F4A1E]/40'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-1.5">
                Preferred Pressure
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['Whisper Soft', 'Balanced', 'Deep Grounding'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setPressure(level)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-medium border transition-colors cursor-pointer ${
                      pressure === level
                        ? 'bg-[#DCE7DD] border-[#0F4A1E] text-[#0F4A1E]'
                        : 'bg-white border-[#0F4A1E]/15 text-[#4A574D] hover:border-[#0F4A1E]/35'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-1.5"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#0F4A1E]/18 focus:border-[#0F4A1E] px-3.5 py-2.5 text-sm text-[#18211A] outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-window"
                  className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-1.5"
                >
                  Time Window
                </label>
                <select
                  id="booking-window"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#0F4A1E]/18 focus:border-[#0F4A1E] px-3.5 py-2.5 text-sm text-[#18211A] outline-none"
                >
                  <option>Morning · 8:00 AM – 12:00 PM</option>
                  <option>Morning · 10:00 AM – 1:00 PM</option>
                  <option>Afternoon · 1:00 PM – 4:30 PM</option>
                  <option>Evening · 4:30 PM – 8:00 PM</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <input
                type="text"
                placeholder="Your Name (optional)"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full rounded-xl bg-white border border-[#0F4A1E]/18 focus:border-[#0F4A1E] px-4 py-2.5 text-sm text-[#18211A] placeholder:text-[#78837A] outline-none"
              />
              <textarea
                rows={2}
                placeholder="Focus areas or requests (e.g., shoulder knots, extra warmth)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl bg-white border border-[#0F4A1E]/18 focus:border-[#0F4A1E] px-4 py-2.5 text-sm text-[#18211A] placeholder:text-[#78837A] outline-none resize-none"
              />
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0F4A1E] hover:bg-[#195E2A] text-white text-xs tracking-[0.18em] uppercase font-semibold transition-colors cursor-pointer shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                Book on WhatsApp ({SPA_CONTACT.phoneMobileRaw})
              </button>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={SPA_CONTACT.phoneLandlineHref}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-white border border-[#0F4A1E]/20 hover:border-[#0F4A1E] text-[11px] text-[#0F4A1E] font-medium transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{SPA_CONTACT.phoneLandlineDisplay}</span>
                </a>
                <a
                  href={emailHref}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-white border border-[#0F4A1E]/20 hover:border-[#0F4A1E] text-[11px] text-[#0F4A1E] font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>Gmail</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-white border border-[#0F4A1E]/20 hover:border-[#0F4A1E] text-[11px] text-[#0F4A1E] font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-[#9A7135] shrink-0" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        <p className="mt-6 pt-4 border-t border-[#0F4A1E]/10 text-[11px] text-[#5B675E] text-center">
          {SPA_CONTACT.taxNote} · Ph: {SPA_CONTACT.phoneLandline} · Mob: {SPA_CONTACT.phoneMobileRaw}
        </p>
      </div>
    </div>
  );
};
