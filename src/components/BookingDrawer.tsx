import React, { useEffect, useState } from 'react';
import { X, MessageCircle, Phone, Check, Sparkles } from 'lucide-react';
import { ELEVEN_TREATMENTS, SPA_CONTACT } from '../data/spaContent';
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
    initialTreatmentId || ELEVEN_TREATMENTS[0].id
  );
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
    ELEVEN_TREATMENTS.find((t) => t.id === treatmentId) ?? ELEVEN_TREATMENTS[0];

  const summaryMessage = [
    `Namaste Coorg Ayur Spa (Madikeri),`,
    `I would like to book an appointment:`,
    `• Treatment: ${selectedTreatment.name} (${selectedTreatment.duration})`,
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
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#18211A]/45 backdrop-blur-sm transition-opacity"
      />

      <div className="relative z-10 w-full max-w-lg h-full overflow-y-auto bg-[#FAF7F1] border-l border-[#0F4A1E]/15 text-[#18211A] p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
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

          <div className="mt-6">
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#9A7135]">
              Kodava Samaja Complex · 8 AM – 8 PM Daily
            </span>
            <h2 className="mt-1.5 font-serif text-3xl font-normal text-[#18211A]">
              Book Your <span className="italic text-[#0F4A1E]">Sanctuary Session</span>
            </h2>
            <p className="mt-1.5 text-xs text-[#4A574D] leading-relaxed">
              Send your preferred ritual directly to our Madikeri reception via WhatsApp or call to
              confirm suite availability.
            </p>
          </div>

          <form
            className="mt-6 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappHref, '_blank', 'noopener,noreferrer');
            }}
          >
            <div>
              <label
                htmlFor="ritual-select"
                className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-2"
              >
                Select Treatment
              </label>
              <select
                id="ritual-select"
                value={treatmentId}
                onChange={(e) => setTreatmentId(e.target.value)}
                className="w-full rounded-xl bg-white border border-[#0F4A1E]/18 focus:border-[#0F4A1E] px-4 py-3 text-sm text-[#18211A] outline-none shadow-sm"
              >
                {ELEVEN_TREATMENTS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.number} · {t.name} ({t.duration})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-2">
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
              <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-2">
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
                  className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-2"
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
                  className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-medium mb-2"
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

            <div className="grid grid-cols-1 gap-3">
              <input
                type="text"
                placeholder="Your Name (optional)"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full rounded-xl bg-white border border-[#0F4A1E]/18 focus:border-[#0F4A1E] px-4 py-2.5 text-sm text-[#18211A] placeholder:text-[#78837A] outline-none"
              />
              <textarea
                rows={2}
                placeholder="Focus areas or notes (e.g., shoulder focus, steam bath add-on)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl bg-white border border-[#0F4A1E]/18 focus:border-[#0F4A1E] px-4 py-2.5 text-sm text-[#18211A] placeholder:text-[#78837A] outline-none resize-none"
              />
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0F4A1E] hover:bg-[#195E2A] text-white text-xs tracking-[0.2em] uppercase font-semibold transition-colors cursor-pointer shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                Send via WhatsApp ({SPA_CONTACT.phoneMobileDisplay})
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={SPA_CONTACT.phoneLandlineHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#0F4A1E]/20 hover:border-[#0F4A1E] text-xs text-[#0F4A1E] font-medium transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {SPA_CONTACT.phoneLandline}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#0F4A1E]/20 hover:border-[#0F4A1E] text-xs text-[#0F4A1E] font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied Note
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-[#9A7135]" />
                      Copy Summary
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        <p className="mt-6 pt-4 border-t border-[#0F4A1E]/10 text-[11px] text-[#5B675E] text-center">
          Opp. Madikeri Fort · Kodava Samaja Complex · Madikeri 571201
        </p>
      </div>
    </div>
  );
};
