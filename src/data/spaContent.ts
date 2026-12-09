export type RitualCategory =
  | 'All'
  | 'Signature & Scrubs'
  | 'Full Body Therapies'
  | 'Targeted Care';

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
  relaxationDisclaimer:
    'Results vary; all treatments at Coorg Ayur Spa are designed strictly for relaxation, stress relief, and holistic well-being, and are not a substitute for medical care.',
};

export const OFFICIAL_TREATMENTS: TreatmentRitual[] = [
  {
    id: 'head-massage',
    number: '01',
    name: 'Head Massage',
    sanskritOrSubtitle: 'Shiro Abhyanga · Quick Scalp Calm',
    seoKeywordTitle: 'Ayurvedic Head Massage in Madikeri, Coorg',
    category: 'Targeted Care',
    duration: '25 mins',
    priceInr: 700,
    priceFormatted: '₹700',
    intensity: 'Balanced',
    oilProfile: 'Warm Bhringraj & Coconut Herbal Elixir',
    description:
      'Focused rhythmic scalp and temple strokes using gently warmed herbal oil—ideal for quickly melting highway fatigue, eye strain, and tension in just 25 minutes.',
    benefits: ['Relieves scalp tightness', 'Calms travel headaches', 'Quick 25-min reset'],
  },
  {
    id: 'head-neck-shoulder',
    number: '02',
    name: 'Head, Neck & Shoulder Massage',
    sanskritOrSubtitle: 'Upper-Body & Cranial Tension Release',
    seoKeywordTitle: 'Head, Neck & Shoulder Massage in Madikeri',
    category: 'Targeted Care',
    duration: '35 mins',
    priceInr: 1200,
    priceFormatted: '₹1,200',
    intensity: 'Balanced',
    oilProfile: 'Warm Brahmi, Sesame & Eucalyptus Oil',
    description:
      'Targets the classic stress triangle—scalp, cervical spine, and tight upper shoulders—releasing knots built up from winding Coorg hill drives and daily desk posture.',
    benefits: ['Loosens stiff neck & traps', 'Refreshes upper posture', 'Ideal mid-day break'],
  },
  {
    id: 'shirodhara',
    number: '03',
    name: 'Shirodhara',
    sanskritOrSubtitle: 'Third-Eye Golden Oil Pour · Dhara Patra',
    seoKeywordTitle: 'Authentic Shirodhara Therapy in Madikeri, Coorg',
    category: 'Signature & Scrubs',
    duration: '35 mins',
    priceInr: 1500,
    priceFormatted: '₹1,500',
    intensity: 'Whisper Soft',
    highlight: true,
    oilProfile: 'Warm Brahmi & Bala-Infused Sesame Elixir',
    description:
      'A continuous, rhythmic pendulum stream of warm herbal oil flows softly from our suspended brass vessel across the forehead—quieting racing thoughts and inviting meditative stillness.',
    benefits: ['Calms nervous tension', 'Supports restful sleep', 'Signature mental reset'],
  },
  {
    id: 'full-body-massage',
    number: '04',
    name: 'Full Body Massage',
    sanskritOrSubtitle: 'Classic Kerala Abhyanga · Holistic Bodywork',
    seoKeywordTitle: 'Full Body Ayurvedic Massage in Madikeri',
    category: 'Full Body Therapies',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Balanced',
    oilProfile: 'Warm Sesame, Vetiver & Cardamom Oil',
    description:
      'Long, fluid head-to-toe strokes calibrated to your chosen pressure level, soothing muscle tiredness across the back, shoulders, and legs after exploring Madikeri.',
    benefits: ['Promotes deep relaxation', 'Eases road & trek soreness', 'Warm aromatic calm'],
  },
  {
    id: 'full-body-steam',
    number: '05',
    name: 'Full Body Massage with Steam',
    sanskritOrSubtitle: 'Full Body Oil Care + Herbal Steam Chamber',
    seoKeywordTitle: 'Full Body Massage with Steam Bath in Madikeri, Coorg',
    category: 'Signature & Scrubs',
    duration: '60 mins',
    priceInr: 2500,
    priceFormatted: '₹2,500',
    intensity: 'Thermal Detox',
    highlight: true,
    oilProfile: 'Warm Herbal Oil + Coorg Eucalyptus Steam',
    description:
      'A restorative 50-minute oil massage followed by warm eucalyptus herbal steam—opening pores, comforting cool-weather stiffness, and leaving you deeply refreshed.',
    benefits: ['Opens pores & clears breath', 'Warms chilly mountain joints', 'Couples favorite'],
  },
  {
    id: 'full-body-coffee-scrub',
    number: '06',
    name: 'Full Body Massage with Coffee Scrub',
    sanskritOrSubtitle: 'Coorg Estate Coffee Exfoliation + Body Massage',
    seoKeywordTitle: 'Coorg Coffee Scrub & Full Body Massage in Madikeri',
    category: 'Signature & Scrubs',
    duration: '60 mins',
    priceInr: 2500,
    priceFormatted: '₹2,500',
    intensity: 'Deep Grounding',
    highlight: true,
    oilProfile: 'Roasted Kodagu Coffee Grounds & Warm Carrier Oils',
    description:
      'Inspired by Coorg’s own coffee plantations: fine aromatic coffee scrub exfoliates dull skin gently before flowing into an unhurried warm oil full-body massage.',
    benefits: ['Polishes & smooths skin', 'Awakens tired circulation', 'Signature Kodagu ritual'],
  },
  {
    id: 'full-body-elakizhi',
    number: '07',
    name: 'Full Body Massage with Elakizhi',
    sanskritOrSubtitle: 'Patra Pinda Swedana · Warm Herbal Leaf Bolus',
    seoKeywordTitle: 'Elakizhi Herbal Leaf Poultice Massage in Madikeri, Coorg',
    category: 'Signature & Scrubs',
    duration: '60 mins',
    priceInr: 2800,
    priceFormatted: '₹2,800',
    intensity: 'Deep Grounding',
    highlight: true,
    oilProfile: 'Fresh Medicinal Leaves & Warm Herbal Oil Poultices',
    description:
      'Our premier traditional Kerala body therapy: hand-tied linen boluses packed with fresh medicinal herbs sautéed in warm oil are rhythmically pressed across tight muscles and joints.',
    benefits: ['Targets deep joint & back stiffness', 'Warm penetrating herbal comfort', 'Flagship Kerala craft'],
  },
  {
    id: 'swedish-massage',
    number: '08',
    name: 'Swedish Massage',
    sanskritOrSubtitle: 'Light-to-Medium Flowing Relaxation Strokes',
    seoKeywordTitle: 'Swedish Massage in Madikeri, Coorg',
    category: 'Full Body Therapies',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Whisper Soft',
    oilProfile: 'Light Sweet Almond & Lavender Blend',
    description:
      'Long, gliding effleurage strokes with gentle-to-medium rhythm that ease surface stress and boost natural comfort—perfect for first-time spa visitors seeking calm without intensity.',
    benefits: ['Gentle light-to-medium touch', 'Promotes calm rest', 'Ideal for first-timers'],
  },
  {
    id: 'deep-tissue-massage',
    number: '09',
    name: 'Deep Tissue Massage',
    sanskritOrSubtitle: 'Focused Firm Muscle Layer Release',
    seoKeywordTitle: 'Deep Tissue Massage in Madikeri, Coorg',
    category: 'Full Body Therapies',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Deep Grounding',
    oilProfile: 'Warm Ginger, Camphor & Sesame Oil',
    description:
      'Slow, deliberate forearm and thumb pressure calibrated to reach deeper muscle knots in the shoulders, lower back, and calves—crafted for trekkers, cyclists, and fatigued drivers.',
    benefits: ['Targets stubborn muscle knots', 'Post-trek muscular ease', 'Firm controlled depth'],
  },
  {
    id: 'aroma-therapy',
    number: '10',
    name: 'Aroma Therapy',
    sanskritOrSubtitle: 'Aromatherapy Massage · Pure Essential Oils',
    seoKeywordTitle: 'Aromatherapy Massage in Madikeri, Coorg',
    category: 'Full Body Therapies',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Whisper Soft',
    oilProfile: 'Lavender, Lemongrass, Eucalyptus & Rosewood Blends',
    description:
      'Pairs soothing full-body strokes with pure aromatic botanical essential oils selected to your mood—calming lavender, crisp lemongrass, or soothing eucalyptus.',
    benefits: ['Sensory calm & clarity', 'Uplifting botanical fragrance', 'Unhurried light rhythm'],
  },
  {
    id: 'olive-oil-massage',
    number: '11',
    name: 'Olive Oil Massage',
    sanskritOrSubtitle: 'Nourishing Warm Olive Oil Body Care',
    seoKeywordTitle: 'Olive Oil Body Massage in Madikeri, Coorg',
    category: 'Full Body Therapies',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Balanced',
    oilProfile: 'Warm Extra-Light Cold-Pressed Olive Oil',
    description:
      'A deeply moisturizing warm olive-oil massage rich in natural vitamin E—gliding seamlessly across dry hill-weather skin while easing everyday muscular fatigue.',
    benefits: ['Nourishes dry skin deeply', 'Mild neutral botanical scent', 'Supple luminous feel'],
  },
  {
    id: 'cream-massage',
    number: '12',
    name: 'Cream Massage',
    sanskritOrSubtitle: 'Velvety Herbal Cream Emollient Relaxation',
    seoKeywordTitle: 'Herbal Cream Massage in Madikeri, Coorg',
    category: 'Full Body Therapies',
    duration: '50 mins',
    priceInr: 2000,
    priceFormatted: '₹2,000',
    intensity: 'Whisper Soft',
    oilProfile: 'Sandalwood, Almond & Rose Botancial Cream',
    description:
      'Silky herbal cream bodywork crafted for guests who want soothing full-body relaxation and soft hydrated skin without a heavy oil finish—great before heading back out in town.',
    benefits: ['Non-greasy satin finish', 'Hydrates weather-worn skin', 'Gentle soothing pace'],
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
      'Warm herbal oils, Coorg coffee scrub, Elakizhi leaf boluses, and eucalyptus steam melt away road and trek fatigue.',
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
      'Our Coorg Coffee Scrub and warm herbal oil infusions gently counter the chill and stiffness of mountain travel, while botanicals like eucalyptus, cardamom, and vetiver invite a grounded sense of calm.',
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
      'Because Coorg Ayur Spa sits directly opposite Madikeri Fort inside the Kodava Samaja Complex on Main Road, travelers can transition seamlessly from sightseeing straight into a 35-minute Head, Neck & Shoulder Massage or 50-minute Full Body ritual.',
      'Booking a late-afternoon slot (between 4:30 PM and 7:30 PM) ensures you unwind right before dinner in town.',
    ],
    recommendedRitualId: 'head-neck-shoulder',
  },
  {
    id: 'couples-monsoon-retreat',
    category: 'Couples & Rainy Days',
    readTime: '3 Min Read',
    title: 'Monsoon Specials: Elakizhi, Steam & Couples Escapes in Kodagu',
    excerpt:
      'Why warm herbal Elakizhi boluses, steam baths, and side-by-side rose-petal suites turn Coorg’s rainy afternoons into restorative retreats.',
    paragraphs: [
      'When mist blankets Stuart Hill and rain taps on Kodagu rooftops, nothing feels more welcoming than stepping into a private twin-bed suite lit softly with amber lamp glow and scattered fresh rose petals.',
      'Our Full Body Massage with Steam (₹2,500) and Elakizhi warm leaf bolus therapy (₹2,800) let couples and solo guests unwind together with tailored oils and warmth.',
    ],
    recommendedRitualId: 'full-body-elakizhi',
  },
  {
    id: 'spa-etiquette-faq',
    category: 'First Visit Guide',
    readTime: '2 Min Read',
    title: 'Coorg Spa Etiquette & What to Expect on Your First Visit',
    excerpt:
      'Simple answers on arrival timing, attire, choosing between Swedish, Deep Tissue, Olive Oil or Cream Massage, and calm rest.',
    paragraphs: [
      'Arrive 10 minutes ahead of your appointment so your practitioner can match your comfort preferences—from light Swedish or Aroma relaxation to firmer Deep Tissue release, or a satin Cream Massage.',
      'Fresh linens, towels, and disposable spa essentials are provided inside sanitized private cubicles. Feel free to speak up anytime during your massage regarding warmth or pressure so every minute remains comfortable.',
    ],
    recommendedRitualId: 'aroma-therapy',
  },
];

export const SPA_FAQS: SpaFaq[] = [
  {
    question: 'What should I wear, and are towels and linens provided?',
    answer:
      'Come in comfortable casual clothing. Fresh sanitized sheets, clean towels, and disposable spa undergarments are provided inside every private treatment room.',
  },
  {
    question: 'What is the difference between Cream Massage, Olive Oil, Swedish, and Deep Tissue?',
    answer:
      'All four are 50-minute full-body rituals priced at ₹2,000. Cream Massage leaves a light non-oily skin finish; Olive Oil deeply nourishes dry skin; Swedish uses light-to-medium flowing strokes; Deep Tissue uses firmer pressure for stubborn back and shoulder knots.',
  },
  {
    question: 'How should I prepare before my Shirodhara or massage session?',
    answer:
      'We suggest arriving 10 minutes before your slot, avoiding heavy meals right beforehand, and sharing any neck, back, or soreness preferences with your therapist before starting.',
  },
  {
    question: 'Do you offer Couple Suites and advance appointments?',
    answer:
      'Yes—private twin-bed treatment suites are available for couples and pairs. Because weekends and peak Coorg holidays fill quickly, calling 08272 295919, messaging +91 78489 86262 on WhatsApp, or emailing Coorgayurspa@gmail.com ahead of time is recommended.',
  },
  {
    question: 'Where exactly is Coorg Ayur Spa located and is parking easy?',
    answer:
      'We are located on Main Road inside Kodava Samaja Complex directly opposite Madikeri Fort (Karnataka 571201), minutes from Raja’s Seat and central Madikeri parking zones.',
  },
];
