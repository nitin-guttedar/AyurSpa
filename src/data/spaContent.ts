export type RitualCategory =
  | 'All'
  | 'Ayurveda & Kizhi'
  | 'Body, Aroma & Oils'
  | 'Scrubs, Facials & Targeted';

export interface DurationOption {
  duration: string;
  priceInr: number;
  priceFormatted: string;
}

export interface TreatmentRitual {
  id: string;
  number: string;
  name: string;
  sanskritOrSubtitle: string;
  seoKeywordTitle: string;
  category: Exclude<RitualCategory, 'All'>;
  duration: string;
  priceInr: number;
  priceFormatted: string;
  durationOptions?: DurationOption[];
  intensity: 'Whisper Soft' | 'Balanced' | 'Deep Grounding' | 'Thermal Detox';
  highlight?: boolean;
  oilProfile: string;
  description: string;
  benefits: string[];
}

export interface GuestReflection {
  id: string;
  guest: string;
  origin: string;
  treatment: string;
  platform: string;
  quote: string;
}

export interface JournalArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  recommendedRitualId: string;
}

export interface SpaFaq {
  question: string;
  answer: string;
}

export const SPA_CONTACT = {
  brandName: 'Coorg Ayur Spa',
  shortBrand: 'AYUR SPA',
  taglinePrimary: 'Relax. Rejuvenate. Revitalize.',
  taglineCard: 'Bring Peace to Body & Senses',
  taglineTriad: ['Refresh', 'Restore', 'Renew'] as const,
  addressLine1: 'Kodava Samaja Complex, Main Road, Opp. Madikeri Fort',
  addressLine2: 'Madikeri, Coorg, Karnataka 571201',
  phoneLandline: '08272295919',
  phoneLandlineDisplay: '08272 295919',
  phoneLandlineHref: 'tel:08272295919',
  phoneMobileRaw: '7848986262',
  phoneMobileDisplay: '+91 78489 86262',
  phoneMobileHref: 'tel:+917848986262',
  email: 'Coorgayurspa@gmail.com',
  emailHref: 'mailto:Coorgayurspa@gmail.com',
  whatsappBase: 'https://wa.me/917848986262',
  mapsUrl: 'https://maps.app.goo.gl/KfRV5CR6iqRfAb25A',
  hours: 'Open Daily · 8:00 AM – 8:00 PM',
  googleRating: '4.5',
  tripAdvisorRating: '4.6',
  reviewSummaryCount: '470+ Guest Reviews',
  taxNote: 'Taxes applicable over and above the published rates.',
  relaxationDisclaimer:
    'Results vary; all treatments at Coorg Ayur Spa are designed strictly for relaxation, stress relief, and holistic well-being, and are not a substitute for medical care.',
};

export const OFFICIAL_TREATMENTS: TreatmentRitual[] = [
  {
    id: 'shirodhara',
    number: '01',
    name: 'Shirodhara',
    sanskritOrSubtitle: 'Third-Eye Golden Oil Pour · Dhara Patra',
    seoKeywordTitle: 'Authentic Shirodhara Therapy in Madikeri, Coorg',
    category: 'Ayurveda & Kizhi',
    duration: '35 mins',
    priceInr: 1500,
    priceFormatted: '₹1,500',
    intensity: 'Whisper Soft',
    highlight: true,
    oilProfile: 'Warm Brahmi & Bala-Infused Sesame Elixir',
    description:
      'A continuous, rhythmic pendulum stream of warm herbal oil flows softly from our suspended brass vessel across the forehead—quieting racing thoughts and inviting deep meditative stillness.',
    benefits: ['Calms nervous tension', 'Supports sound rest', 'Signature mental reset'],
  },
  {
    id: 'full-body-massage',
    number: '02',
    name: 'Full Body Herbal Oil Massage (Abhyanga)',
    sanskritOrSubtitle: 'Abhyanga Marma Chikithsa · Traditional Kerala Oil',
    seoKeywordTitle: 'Full Body Herbal Oil Abhyanga Massage in Madikeri',
    category: 'Ayurveda & Kizhi',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Balanced',
    oilProfile: 'Warm Medicated Herbal Oils & Botanicals',
    description:
      'The classical Ayurvedic oil ritual commended for whole-body well-being. Nourishing warm strokes relieve fatigue, soothe stiff limbs, enhance skin luster, and invite restful sleep.',
    benefits: ['Nourishes & revitalizes', 'Eases road & trek fatigue', 'Enhances skin luster'],
  },
  {
    id: 'full-body-steam',
    number: '03',
    name: 'Full Body Herbal Oil Massage with Steam Bath',
    sanskritOrSubtitle: 'Abhyanga Oil Ritual + Eucalyptus Herbal Steam',
    seoKeywordTitle: 'Full Body Massage with Herbal Steam Bath in Madikeri, Coorg',
    category: 'Ayurveda & Kizhi',
    duration: '60 mins',
    priceInr: 2500,
    priceFormatted: '₹2,500',
    intensity: 'Thermal Detox',
    highlight: true,
    oilProfile: 'Warm Herbal Oil + Coorg Eucalyptus Steam',
    description:
      'A complete 50-minute herbal oil full-body massage followed by soothing eucalyptus herbal steam—opening pores, comforting chilly mountain muscles, and refreshing breath.',
    benefits: ['Opens pores & clears breath', 'Warms cool-weather joints', 'Couples favorite'],
  },
  {
    id: 'full-body-kizhi-potli',
    number: '04',
    name: 'Full Body Herbal Oil Massage with Kizhi / Potli',
    sanskritOrSubtitle: 'Navarakizhi Rice Bolus Fomentation',
    seoKeywordTitle: 'Navarakizhi & Potli Herbal Bolus Massage in Madikeri',
    category: 'Ayurveda & Kizhi',
    duration: '60 mins',
    priceInr: 2500,
    priceFormatted: '₹2,500',
    intensity: 'Deep Grounding',
    highlight: true,
    oilProfile: 'Indigenous Navara Rice & Warm Herbal Poultices',
    description:
      'Traditional fomentation therapy using warm hand-tied linen potli boluses filled with medicinal Navara rice—comforting sore muscles and joints while making the body supple and rested.',
    benefits: ['Relieves deep muscle stiffness', 'Makes the body supple', 'Promotes sound sleep'],
  },
  {
    id: 'full-body-elakizhi',
    number: '05',
    name: 'Full Body Massage with Elakizhi',
    sanskritOrSubtitle: 'Patra Pinda Swedana · Warm Herbal Leaf Bolus',
    seoKeywordTitle: 'Elakizhi Herbal Leaf Poultice Massage in Madikeri, Coorg',
    category: 'Ayurveda & Kizhi',
    duration: '60 mins',
    priceInr: 2800,
    priceFormatted: '₹2,800',
    intensity: 'Deep Grounding',
    highlight: true,
    oilProfile: 'Fresh Medicinal Leaves & Warm Herbal Oil Boluses',
    description:
      'Our premier traditional Kerala leaf-bolus therapy: warm linen bundles of freshly prepared medicinal herbs dipped in soothing oil are rhythmically pressed along tight back and shoulder zones.',
    benefits: ['Deep joint & back comfort', 'Warm penetrating herbal care', 'Flagship Kerala craft'],
  },
  {
    id: 'heritage-signature-massage',
    number: '06',
    name: 'Heritage Signature Massage',
    sanskritOrSubtitle: 'Dry Stretching, Acupressure & Blended Oil Strokes',
    seoKeywordTitle: 'Heritage Signature Massage in Madikeri, Coorg',
    category: 'Ayurveda & Kizhi',
    duration: '60 mins',
    priceInr: 2500,
    priceFormatted: '₹2,500',
    intensity: 'Balanced',
    highlight: true,
    oilProfile: 'Custom Blended Aromatic Ayurvedic Oils',
    description:
      'The ultimate stress buster—combining gentle assisted dry stretching, focused acupressure movement, and rhythmic flowing strokes with warm blended oils for total mental bliss.',
    benefits: ['Stretching + acupressure fusion', 'Releases deep stress', 'Full 60-min restoration'],
  },
  {
    id: 'swedish-massage',
    number: '07',
    name: 'Swedish Massage',
    sanskritOrSubtitle: 'Classical Flowing Strokes · Choice of Pressure',
    seoKeywordTitle: 'Swedish Massage in Madikeri, Coorg',
    category: 'Body, Aroma & Oils',
    duration: '50 / 60 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000 / ₹2,500',
    durationOptions: [
      { duration: '50 mins', priceInr: 2000, priceFormatted: '₹2,000' },
      { duration: '60 mins', priceInr: 2500, priceFormatted: '₹2,500' },
    ],
    intensity: 'Whisper Soft',
    oilProfile: 'Light Sweet Almond & Lavender Blend',
    description:
      'This classical therapy is applied with your choice of light-to-medium pressure levels—extremely soothing for boosting daily vitality and re-energizing a travel-weary body.',
    benefits: ['Custom pressure levels', 'Re-energizes tired body', 'Ideal for first-timers'],
  },
  {
    id: 'deep-tissue-massage',
    number: '08',
    name: 'Deep Tissue Massage',
    sanskritOrSubtitle: 'Firm Muscle-Layer Tension & Strain Release',
    seoKeywordTitle: 'Deep Tissue Massage in Madikeri, Coorg',
    category: 'Body, Aroma & Oils',
    duration: '50 / 60 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000 / ₹2,500',
    durationOptions: [
      { duration: '50 mins', priceInr: 2000, priceFormatted: '₹2,000' },
      { duration: '60 mins', priceInr: 2500, priceFormatted: '₹2,500' },
    ],
    intensity: 'Deep Grounding',
    oilProfile: 'Warm Ginger, Camphor & Sesame Oil',
    description:
      'Focused firmer technique reaching deeper muscle layers to comfort stiffness, muscular strain, and physical fatigue after active Coorg treks or long hillside drives.',
    benefits: ['Eases deep muscle strains', 'Great post-trek recovery', 'Firm controlled depth'],
  },
  {
    id: 'aroma-oil-massage',
    number: '09',
    name: 'Aroma Oil Massage',
    sanskritOrSubtitle: 'Aromatherapy · Cold-Pressed Antioxidant Botanical Oils',
    seoKeywordTitle: 'Aroma Oil Massage in Madikeri, Coorg',
    category: 'Body, Aroma & Oils',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Whisper Soft',
    oilProfile: 'Cold-Pressed Botanical Oils & Essential Aromas',
    description:
      'An indulgent, mentally uplifting experience blending carefully selected essential aromas into a cold-pressed, antioxidant-rich oil base with gentle pressures that pamper the senses.',
    benefits: ['Uplifts mood & clarity', 'Antioxidant-rich oil base', 'Gentle soothing rhythm'],
  },
  {
    id: 'aroma-gel-massage',
    number: '10',
    name: 'Aroma Gel Massage',
    sanskritOrSubtitle: 'Scented Essential Gel & Cream Relaxation',
    seoKeywordTitle: 'Aroma Gel Massage in Madikeri, Coorg',
    category: 'Body, Aroma & Oils',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Whisper Soft',
    oilProfile: 'Lavender & Melaleuca (Tea Tree) Scented Gel Cream',
    description:
      'Scented botanical gels infused with flower and tree essences—such as calming lavender and crisp tea tree—melt away stress fatigue and quiet restless minds during an unhurried session.',
    benefits: ['Calms stress fatigue', 'Fresh light gel texture', 'Supports restful sleep'],
  },
  {
    id: 'olive-oil-massage',
    number: '11',
    name: 'Olive Oil Massage',
    sanskritOrSubtitle: 'Nourishing Warm Olive Oil Joint & Skin Care',
    seoKeywordTitle: 'Olive Oil Body Massage in Madikeri, Coorg',
    category: 'Body, Aroma & Oils',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Balanced',
    oilProfile: 'Warm Extra-Light Cold-Pressed Olive Oil',
    description:
      'A deeply nourishing olive-oil body massage that comforts strained joints and sore muscles while protecting, softening, and deeply hydrating dry skin.',
    benefits: ['Comforts strained joints', 'Nourishes & protects skin', 'Mild natural warmth'],
  },
  {
    id: 'almond-oil-massage',
    number: '12',
    name: 'Almond Oil Massage',
    sanskritOrSubtitle: 'Traditional Badam Oil Nourishing Bodywork',
    seoKeywordTitle: 'Almond (Badam) Oil Massage in Madikeri, Coorg',
    category: 'Body, Aroma & Oils',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Balanced',
    oilProfile: 'Pure Warm Sweet Almond (Badam) Oil',
    description:
      'Rooted in generations of Indian wellness tradition—warm Badam oil richly conditions skin, restores youthful softness, and leaves mind and body deeply comforted.',
    benefits: ['Time-tested Badam glow', 'Rich vitamin-E softness', 'Deeply soothing warmth'],
  },
  {
    id: 'full-body-cream-massage',
    number: '13',
    name: 'Full Body Cream Massage',
    sanskritOrSubtitle: 'Dual-Texture Botanical Emollient Therapy',
    seoKeywordTitle: 'Full Body Cream Massage in Madikeri, Coorg',
    category: 'Body, Aroma & Oils',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Whisper Soft',
    oilProfile: 'Rich Foot Emollients & Light Water-Base Body Cream',
    description:
      'Hydrating massage creams moisturize dry skin—combining richer emollients for weary feet and lighter water-based creams gently worked across the back and shoulders.',
    benefits: ['Tailored for dry skin', 'Non-greasy satin finish', 'Gentle stress release'],
  },
  {
    id: 'head-massage',
    number: '14',
    name: 'Head Massage',
    sanskritOrSubtitle: 'Shiro Abhyanga · Express Scalp & Temple Calm',
    seoKeywordTitle: 'Ayurvedic Head Massage in Madikeri, Coorg',
    category: 'Scrubs, Facials & Targeted',
    duration: '25 mins',
    priceInr: 700,
    priceFormatted: '₹700',
    intensity: 'Balanced',
    oilProfile: 'Warm Bhringraj & Coconut Herbal Elixir',
    description:
      'Focused rhythmic scalp and temple strokes using gently warmed herbal oil—ideal for quickly easing travel headaches, screen strain, and tension in 25 restful minutes.',
    benefits: ['Relieves scalp tightness', 'Calms travel fatigue', 'Quick 25-min reset'],
  },
  {
    id: 'head-neck-shoulder',
    number: '15',
    name: 'Stress & Strain Buster — Head, Neck, Shoulder & Back',
    sanskritOrSubtitle: 'Targeted Upper-Body Vitality Point Relief',
    seoKeywordTitle: 'Head, Neck, Shoulder & Back Massage in Madikeri',
    category: 'Scrubs, Facials & Targeted',
    duration: '35 mins',
    priceInr: 1200,
    priceFormatted: '₹1,200',
    intensity: 'Balanced',
    oilProfile: 'Warm Brahmi, Sesame & Eucalyptus Oil',
    description:
      'Focused directly on your head, neck, shoulders, and upper back to release accumulated strain across vital energy points—ensuring complete relaxation and assisting sound sleep.',
    benefits: ['Targets key stress knots', 'Assists sound sleep', 'Ideal post-drive relief'],
  },
  {
    id: 'herbal-facial-affairs',
    number: '16',
    name: 'Herbal Facial Affairs',
    sanskritOrSubtitle: 'Gentle Cleansing, Exfoliation & Herbal Pack',
    seoKeywordTitle: 'Herbal Facial Spa Treatment in Madikeri, Coorg',
    category: 'Scrubs, Facials & Targeted',
    duration: '35 mins',
    priceInr: 1200,
    priceFormatted: '₹1,200',
    intensity: 'Whisper Soft',
    oilProfile: 'Botanical Herbal Cleanser, Scrub & Tone Mask',
    description:
      'Designed to defuse facial stress and strain—combining gentle cleansing, botanical exfoliation, and a beautifying herbal pack tailored to tone, refresh, and pamper your skin.',
    benefits: ['Defuses facial tension', 'Refreshes skin tone', '100% herbal care'],
  },
  {
    id: 'skin-glow-honey-sesame-scrub',
    number: '17',
    name: 'Skin Glow Honey & Sesame Scrub',
    sanskritOrSubtitle: 'Vitamin E Mineral Polish & Natural Radiance',
    seoKeywordTitle: 'Honey & Sesame Body Scrub in Madikeri, Coorg',
    category: 'Scrubs, Facials & Targeted',
    duration: '35 mins',
    priceInr: 1500,
    priceFormatted: '₹1,500',
    intensity: 'Whisper Soft',
    oilProfile: 'Natural Wild Honey, Crushed Sesame & Vitamin E',
    description:
      'A gentle sesame and natural honey polish enriched with Vitamin E minerals—helping refine skin tone and leaving your skin noticeably soft, nourished, and naturally glowing.',
    benefits: ['Softens & brightens skin', 'Gentle mineral polish', 'Natural honey hydration'],
  },
  {
    id: 'hydrating-citrus-salt-scrub',
    number: '18',
    name: 'Hydrating Citrus Salt Scrub',
    sanskritOrSubtitle: 'Exotic Citrus Salt Exfoliation + Steam Finish',
    seoKeywordTitle: 'Hydrating Citrus Salt Scrub & Steam in Madikeri',
    category: 'Scrubs, Facials & Targeted',
    duration: '35 mins',
    priceInr: 1500,
    priceFormatted: '₹1,500',
    intensity: 'Thermal Detox',
    oilProfile: 'Exotic Citrus Sea Salt & Botanical Oils + Steam',
    description:
      'A hydrating exfoliation ritual with blended citrus mineral salt to soften tight muscles and purify pores, backed by gentle steaming to deepen natural exfoliation.',
    benefits: ['Cleanses skin pores', 'Softens tired muscles', 'Includes steam pairing'],
  },
  {
    id: 'herbal-coffee-scrub-wrap',
    number: '19',
    name: 'Herbal Coffee Scrub & Wrap',
    sanskritOrSubtitle: 'Active Coffee Body Wrap + Head & Face Massage',
    seoKeywordTitle: 'Herbal Coffee Scrub & Body Wrap in Madikeri, Coorg',
    category: 'Scrubs, Facials & Targeted',
    duration: '35 mins',
    priceInr: 1500,
    priceFormatted: '₹1,500',
    intensity: 'Balanced',
    highlight: true,
    oilProfile: 'Coorg Roasted Coffee Scrub, Wrap & Head/Face Calm',
    description:
      'A soft application of active Kodagu coffee scrub paired with a restorative herbal wrap, completed by a soothing head and face massage for an invigorating glow.',
    benefits: ['Exfoliates + botanical wrap', 'Includes head & face calm', 'Signature Coorg scrub'],
  },
  {
    id: 'full-body-coffee-scrub',
    number: '20',
    name: 'Full Body Massage with Coffee Scrub',
    sanskritOrSubtitle: 'Coorg Estate Coffee Polish + Complete Oil Massage',
    seoKeywordTitle: 'Full Body Massage with Coffee Scrub in Madikeri, Coorg',
    category: 'Scrubs, Facials & Targeted',
    duration: '60 mins',
    priceInr: 2500,
    priceFormatted: '₹2,500',
    intensity: 'Deep Grounding',
    highlight: true,
    oilProfile: 'Roasted Kodagu Coffee Grounds & Warm Carrier Oils',
    description:
      'Inspired by Coorg’s coffee plantations: fine aromatic coffee scrub gently exfoliates dull skin before transitioning into an unhurried full-body warm oil massage.',
    benefits: ['Polishes & smooths skin', 'Full-body warm massage', '60-min Kodagu specialty'],
  },
];

export const GUEST_REFLECTIONS: GuestReflection[] = [
  {
    id: 'ref-1',
    guest: 'Arjun & Meera K.',
    origin: 'Bengaluru · Couples Getaway',
    platform: 'Google Maps · 5★',
    treatment: 'Full Body Massage with Steam',
    quote:
      'Right across from Madikeri Fort yet wonderfully quiet inside. Fresh rose petals, clean suites, courteous therapists, and the warm eucalyptus steam bath felt heavenly in Coorg’s cool evening air.',
  },
  {
    id: 'ref-2',
    guest: 'Lakshmi Nair',
    origin: 'Mysuru · Estate Traveler',
    platform: 'TripAdvisor · 5★',
    treatment: 'Shirodhara & Head Massage',
    quote:
      'The Shirodhara golden oil pour was steady, gentle, and deeply calming after hours driving up the ghats. Polite staff listened carefully to my pressure preferences.',
  },
  {
    id: 'ref-3',
    guest: 'Vikram Deshmukh',
    origin: 'Pune · Trekker & Explorer',
    platform: 'Google Maps · 5★',
    treatment: 'Full Body Massage with Elakizhi',
    quote:
      'Authentic Kerala-style Elakizhi relaxation at transparent prices right in central Madikeri. Clean towels, serene ambience, and deeply refreshing after Abbey Falls & Mandalpatti.',
  },
];

export const SANCTUARY_PILLARS = [
  {
    roman: 'I',
    word: 'Refresh',
    detail:
      'Step across from Madikeri Fort past warm Nilavilakku lamps and sunlit marigold waters into whisper-quiet calm.',
  },
  {
    roman: 'II',
    word: 'Restore',
    detail:
      'Warm herbal oils, Coorg coffee & citrus salt scrubs, Elakizhi & Kizhi boluses, and eucalyptus steam melt away fatigue.',
  },
  {
    roman: 'III',
    word: 'Renew',
    detail:
      'Private timber-framed solo and couples suites dressed with crisp linens and crimson rose petals return you to stillness.',
  },
];

export const WELLNESS_JOURNAL: JournalArticle[] = [
  {
    id: 'ayurveda-in-coorg',
    category: 'Local Botanicals',
    readTime: '3 Min Read',
    title: 'Ayurveda in Coorg: Coffee Scrubs, Herbs & Monsoon Stillness',
    excerpt:
      'How Kodagu’s misty highland climate, aromatic coffee grounds, wild eucalyptus, and warm Kerala oils harmonize together for travel relaxation.',
    paragraphs: [
      'Nestled among mist-draped Western Ghats hills, Madikeri carries a natural sensory rhythm—cool mornings, rain-washed greenery, and fragrant coffee-and-spice estates. Traditional Ayurvedic relaxation pairs naturally with this highland climate.',
      'Our Herbal Coffee Scrub & Wrap (₹1,500) and Full Body Massage with Coffee Scrub (₹2,500) gently counter travel dullness and stiffness, while eucalyptus steam and warm Abhyanga oils restore grounded calm.',
      'Whether you arrive after winding hill drives or wet monsoon treks, pairing warm oil strokes with herbal steam offers a gentle, restorative pause without rushing.',
    ],
    recommendedRitualId: 'full-body-coffee-scrub',
  },
  {
    id: 'top-spots-madikeri',
    category: 'Traveler Guide',
    readTime: '4 Min Read',
    title: 'Top 5 Relaxation Spots in Madikeri — Sights Paired with Spa Calm',
    excerpt:
      'Walk Madikeri Fort, catch sunset at Raja’s Seat, explore Abbey Falls and Gaddige, then step across Main Road into Kodava Samaja Complex to unwind.',
    paragraphs: [
      'Exploring Coorg’s hill capital often means full days on your feet—climbing fort ramparts, descending stone steps toward Abbey Falls, taking in mist over Raja’s Seat, and visiting historic Gaddige tombs.',
      'Because Coorg Ayur Spa sits directly opposite Madikeri Fort inside the Kodava Samaja Complex on Main Road, travelers can transition seamlessly from sightseeing straight into a 35-minute Stress & Strain Buster or 50-minute Full Body ritual.',
      'Booking a late-afternoon slot (between 4:30 PM and 7:30 PM) ensures you unwind right before dinner in town.',
    ],
    recommendedRitualId: 'head-neck-shoulder',
  },
  {
    id: 'couples-monsoon-retreat',
    category: 'Couples & Rainy Days',
    readTime: '3 Min Read',
    title: 'Monsoon Specials: Elakizhi, Potli & Couples Escapes in Kodagu',
    excerpt:
      'Why warm herbal Elakizhi & Navarakizhi boluses, steam baths, and side-by-side rose-petal suites turn Coorg’s rainy afternoons into restorative retreats.',
    paragraphs: [
      'When mist blankets Stuart Hill and rain taps on Kodagu rooftops, nothing feels more welcoming than stepping into a private twin-bed suite lit softly with amber lamp glow and scattered fresh rose petals.',
      'Our Full Body Massage with Steam (₹2,500), Kizhi / Potli therapy (₹2,500), and flagship Elakizhi warm leaf bolus ritual (₹2,800) help soothe stiff muscles with comforting warmth.',
    ],
    recommendedRitualId: 'full-body-elakizhi',
  },
  {
    id: 'spa-etiquette-faq',
    category: 'First Visit Guide',
    readTime: '2 Min Read',
    title: 'Coorg Spa Etiquette & Choosing the Right Oil, Gel or Scrub',
    excerpt:
      'How to decide between Almond Oil, Olive Oil, Aroma Gel, Full Body Cream, Swedish, Deep Tissue, or Honey & Sesame Scrubs on your visit.',
    paragraphs: [
      'Arrive 10 minutes ahead of your appointment so your practitioner can match your comfort preferences—whether gentle Swedish or Aroma Oil relaxation, firmer Deep Tissue focus, warm Almond or Olive oil skin nourishment, or a non-greasy Cream Massage.',
      'Fresh linens, towels, and disposable spa essentials are provided inside sanitized private cubicles. Feel free to communicate warmth or pressure preferences anytime during your session.',
    ],
    recommendedRitualId: 'heritage-signature-massage',
  },
];

export const SPA_FAQS: SpaFaq[] = [
  {
    question: 'What should I wear, and are towels and linens provided?',
    answer:
      'Come in comfortable casual clothing. Fresh sanitized sheets, clean towels, and disposable spa undergarments are provided inside every private treatment room.',
  },
  {
    question: 'What is the difference between Almond Oil, Olive Oil, Aroma Gel, and Cream Massage?',
    answer:
      'All four are 50-minute full-body treatments at ₹2,000 (+ applicable taxes): Almond Oil richly softens skin, Olive Oil comforts strained joints and dry skin, Aroma Gel uses lavender and tea tree essences for light calming relaxation, and Cream Massage pairs thicker foot emollients with light water-based body cream.',
  },
  {
    question: 'Are body scrubs and facials available as quick 35-minute sessions?',
    answer:
      'Yes! Skin Glow Honey & Sesame Scrub, Hydrating Citrus Salt Scrub (with steam), and Herbal Coffee Scrub & Wrap are each 35 minutes at ₹1,500, while Herbal Facial Affairs (35 mins) and Stress & Strain Buster (35 mins) are ₹1,200.',
  },
  {
    question: 'Do you offer Couple Suites and advance appointments?',
    answer:
      'Yes—private twin-bed treatment suites are available for couples and pairs. Because weekends and peak Coorg holidays fill quickly, calling 08272 295919, messaging 7848986262 on WhatsApp, or emailing Coorgayurspa@gmail.com ahead of time is recommended.',
  },
  {
    question: 'Are taxes included in the published tariff list?',
    answer:
      'Taxes are applicable over and above the published rates (which range from ₹700 for Head Massage up to ₹2,800 for Full Body Massage with Elakizhi).',
  },
];
