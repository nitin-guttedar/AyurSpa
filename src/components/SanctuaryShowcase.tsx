import React, { useState } from 'react';
import { ShieldCheck, Sparkles, VolumeX, FlameKindling, Users } from 'lucide-react';
import { MistReveal } from './MistReveal';
import { AyurSpaLogo } from './AyurSpaLogo';

type GalleryTab = 'therapies' | 'real-space' | 'brand-story';

const WHISPER_PROTOCOLS = [
  {
    icon: VolumeX,
    title: 'Tranquil Whisper Policy',
    desc: 'Cross our brass-lamp entrance opposite Madikeri Fort and step straight out of town noise into calm herbal quietude.',
  },
  {
    icon: Users,
    title: 'Certified Kerala Therapists',
    desc: 'Polite male and female practitioners trained in marma relaxation strokes—always adjusting warmth and pressure to you.',
  },
  {
    icon: Sparkles,
    title: 'Sanitized Rose-Petal Suites',
    desc: 'Private wooden-partitioned and curtained single & couple suites dressed daily with fresh crisp white sheets and crimson petals.',
  },
  {
    icon: FlameKindling,
    title: 'Warm Oils & Herbal Steam',
    desc: 'Custom-warmed botanical oils, Coorg coffee scrubs, Elakizhi boluses, and eucalyptus steam soothe mountain travel fatigue.',
  },
];

export const SanctuaryShowcase: React.FC = () => {
  const [tab, setTab] = useState<GalleryTab>('therapies');

  return (
    <section
      id="sanctuary"
      className="relative py-24 sm:py-28 bg-[#FAF7F1] text-[#18211A] overflow-hidden ivory-grain"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:pl-24">
        <MistReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0F4A1E]/12">
            <div className="max-w-2xl">
              <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-[#0F4A1E] font-medium">
                04 · Sanctuary Gallery &amp; Story
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#18211A]">
                Inside Kodava Samaja{' '}
                <span className="italic text-[#936B30]">Sanctuary</span>
              </h2>
              <p className="mt-3.5 text-base text-[#4A574D] font-light leading-relaxed">
                Clean timber-framed rooms, brass Kerala lamps, attentive female &amp; male
                practitioners, and couples suites—crafted for quiet rest right opposite Madikeri
                Fort.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white border border-[#0F4A1E]/15 shadow-sm">
              {[
                { id: 'therapies', label: 'Therapist Care & Apothecary' },
                { id: 'real-space', label: 'Actual Madikeri Suites' },
                { id: 'brand-story', label: 'About & Official Logo' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id as GalleryTab)}
                  className={`px-4 py-2 rounded-full text-[11px] tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer ${
                    tab === t.id
                      ? 'bg-[#0F4A1E] text-white font-medium shadow-sm'
                      : 'text-[#4A574D] hover:text-[#0F4A1E]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </MistReveal>

        <div className="mt-10">
          {tab === 'therapies' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
              <MistReveal className="lg:col-span-7">
                <div className="relative h-full min-h-[340px] sm:min-h-[420px] rounded-3xl overflow-hidden border-[6px] border-white soft-card-depth group">
                  <img
                    src="/images/treatment-herbal-back.jpg"
                    alt="Female Ayurvedic practitioner pressing warm Elakizhi herbal leaf boluses on guest back in sunlit Madikeri sanctuary"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18211A]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E6C687]">
                      Elakizhi &amp; Full Body Care · ₹2,800
                    </span>
                    <p className="mt-1 font-serif text-2xl">
                      Warm Herbal Leaf Poultices &amp; Skilled Hands
                    </p>
                  </div>
                </div>
              </MistReveal>

              <MistReveal delayMs={100} className="lg:col-span-5">
                <div className="grid grid-rows-2 gap-6 h-full">
                  <div className="relative rounded-3xl overflow-hidden border-[6px] border-white soft-card-depth group min-h-[195px]">
                    <img
                      src="/images/apothecary-navarakizhi.jpg"
                      alt="Herbal poultices, antique brass oil katori bowls, cardamom, turmeric, and Coorg hillside greenery"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18211A]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#E6C687]">
                        Botanical Infusions
                      </span>
                      <p className="font-serif text-lg">Fresh Coorg Spices &amp; Warm Oils</p>
                    </div>
                  </div>

                  <div className="relative rounded-3xl overflow-hidden border-[6px] border-white soft-card-depth group min-h-[195px]">
                    <img
                      src="/images/hero-shirodhara.jpg"
                      alt="Traditional brass Dhara Patra pouring continuous golden Shirodhara oil into stone basin"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18211A]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#E6C687]">
                        Shirodhara · ₹1,500
                      </span>
                      <p className="font-serif text-lg">Continuous Warm Third-Eye Oil Pour</p>
                    </div>
                  </div>
                </div>
              </MistReveal>
            </div>
          )}

          {tab === 'real-space' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <MistReveal>
                <div className="rounded-3xl overflow-hidden bg-white border border-[#0F4A1E]/12 soft-card-depth">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src="/images/real-entrance.jpg"
                      alt="Calm reception entrance of Coorg Ayur Spa Madikeri with twin brass Nilavilakku lamps and marigold Uruli bowl"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#9A7135]">
                      Main Road Entrance · Authentic Photo
                    </span>
                    <h3 className="mt-2 font-serif text-2xl text-[#18211A]">
                      The Brass Nilavilakku &amp; Marigold Welcome
                    </h3>
                    <p className="mt-2 text-sm text-[#4A574D] font-light leading-relaxed">
                      Our actual reception inside Kodava Samaja Complex—featuring traditional
                      standing brass lamps and fresh golden marigolds in an Uruli vessel.
                    </p>
                  </div>
                </div>
              </MistReveal>

              <MistReveal delayMs={90}>
                <div className="rounded-3xl overflow-hidden bg-white border border-[#0F4A1E]/12 soft-card-depth">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src="/images/real-treatment-room.jpg"
                      alt="Calm massage room at Coorg Ayur Spa Madikeri prepared with white linens, crimson rose petals, frosted glass partition, and bedside lamp"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#0F4A1E]">
                      Solo &amp; Twin Couple Suites · Authentic Photo
                    </span>
                    <h3 className="mt-2 font-serif text-2xl text-[#18211A]">
                      Rose-Petal Prepared Treatment Bays
                    </h3>
                    <p className="mt-2 text-sm text-[#4A574D] font-light leading-relaxed">
                      Private dark-timber bays with frosted glass dividers, privacy drapery, warm
                      bedside lamps, and sanitized massage beds scattered with crimson rose petals.
                    </p>
                  </div>
                </div>
              </MistReveal>
            </div>
          )}

          {tab === 'brand-story' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <MistReveal className="lg:col-span-5">
                <div className="rounded-3xl bg-white border border-[#0F4A1E]/15 p-10 flex flex-col items-center text-center soft-card-depth">
                  <AyurSpaLogo variant="full" size="xl" />
                  <p className="mt-5 text-xs text-[#4A574D] max-w-xs leading-relaxed">
                    Our botanical emerald wordmark reflects Coorg’s living evergreens and the
                    restorative roots of authentic Kerala Ayurveda.
                  </p>
                </div>
              </MistReveal>

              <MistReveal delayMs={100} className="lg:col-span-7">
                <div className="rounded-3xl bg-white border border-[#0F4A1E]/12 p-8 sm:p-10 soft-card-depth space-y-5">
                  <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#0F4A1E] font-medium">
                    About Coorg Ayur Spa · Our Philosophy
                  </span>
                  <h3 className="font-serif text-3xl text-[#18211A] font-normal">
                    Traditional Kerala Care with Calm Madikeri Hospitality
                  </h3>
                  <p className="text-sm sm:text-base text-[#424E45] leading-relaxed font-light">
                    Situated right across from historic Madikeri Fort in the Kodava Samaja Complex,{' '}
                    <strong className="font-medium text-[#18211A]">Coorg Ayur Spa</strong> brings
                    traditional Ayurvedic relaxation and warm herbal bodywork to both Kodagu locals
                    and hill-station travelers. We understand travel fatigue—whether after winding
                    ghat roads or long forest walks—and make your comfort, hygiene, and unhurried
                    rest our priority.
                  </p>
                  <p className="text-sm text-[#4A574D] leading-relaxed font-light">
                    We practice ethical, transparent hospitality with clear pricing (₹700–₹2,800),
                    well-trained practitioners, and pure botanical oils—focusing strictly on stress
                    relief, muscular ease, and peaceful rejuvenation.
                  </p>
                </div>
              </MistReveal>
            </div>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHISPER_PROTOCOLS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <MistReveal key={item.title} delayMs={idx * 65}>
                <div className="h-full rounded-2xl p-6 bg-white border border-[#0F4A1E]/10 hover:border-[#0F4A1E]/35 transition-colors soft-card-depth">
                  <div className="h-10 w-10 rounded-full bg-[#DCE7DD]/70 border border-[#0F4A1E]/15 flex items-center justify-center text-[#0F4A1E]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-[#18211A]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A574D]">{item.desc}</p>
                </div>
              </MistReveal>
            );
          })}
        </div>

        <MistReveal delayMs={160}>
          <div className="mt-8 rounded-2xl px-6 py-4 bg-[#E6EFE7] border border-[#0F4A1E]/20 flex flex-wrap items-center justify-between gap-3 text-xs text-[#18211A]">
            <div className="inline-flex items-center gap-2.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#0F4A1E]" />
              <span>
                Freshly sanitized suites, clean linens &amp; towels before every session · Pure herbal
                oils · Advance WhatsApp or phone booking advised on weekends
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] font-semibold">
              8:00 AM – 8:00 PM Daily
            </span>
          </div>
        </MistReveal>
      </div>
    </section>
  );
};
