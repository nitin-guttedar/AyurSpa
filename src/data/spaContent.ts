export type RitualCategory =
  | 'All'
  | 'Signature Pour'
  | 'Body & Thermal'
  | 'Targeted & Facial';

export interface TreatmentRitual {
  id: string;
  number: string;
  name: string;
  sanskritOrSubtitle: string;
  seoKeywordTitle: string;
  category: Exclude<RitualCategory, 'All'>;
  duration: string;
  startingRate: string;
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
  phoneLandline: '08272 295919',
  phoneLandlineHref: 'tel:+918272295919',
  phoneMobileDisplay: '+91-7848986262',
  phoneMobileSpaced: '+91 78489 86262',
  phoneMobileHref: 'tel:+917848986262',
  email: 'info@coorgayurspa.in',
  whatsappBase: 'https://wa.me/917848986262',
  mapsUrl: 'https://maps.app.goo.gl/KfRV5CR6iqRfAb25A',
  hours: 'Open Daily · 8:00 AM – 8:00 PM',
  googleRating: '4.5',
  tripAdvisorRating: '4.6',
  reviewSummaryCount: '470+ Guest Reviews',
  relaxationDisclaimer:
    'Results vary; all treatments at Coorg Ayur Spa are designed strictly for relaxation, stress relief, and holistic well-being, and are not a substitute for medical care.',
};

export const ELEVEN_TREATMENTS: TreatmentRitual[] = [
  {
    id: 'sirodhara',
    number: '01',
    name: 'Sirodhara',
    sanskritOrSubtitle: 'Third-Eye Golden Oil Pour · Dhara Patra',
    seoKeywordTitle: 'Sirodhara Oil Pour Therapy in Madikeri, Coorg',
    category: 'Signature Pour',
    duration: '45 Min',
    startingRate: 'Enquire · Town Rates',
    intensity: 'Whisper Soft',
    highlight: true,
    oilProfile: 'Warm Brahmi & Bala-Infused Sesame Elixir',
    description:
      'A continuous, rhythmic pendulum stream of warm herbal oil pours gently from our suspended brass Dhara Patra across the forehead. Ideal for easing mental fatigue, travel restlessness, and inviting tranquil stillness.',
    benefits: ['Calms nervous tension', 'Supports restful sleep', 'Deep meditative pause'],
  },
  {
    id: 'full-body-sirodhara',
    number: '02',
    name: 'Full Body Massage with Sirodhara',
    sanskritOrSubtitle: 'Complete Kerala Immersion · Abhyanga + Dhara',
    seoKeywordTitle: 'Complete Ayurvedic Body Massage & Sirodhara in Coorg',
    category: 'Signature Pour',
    duration: '90 Min',
    startingRate: 'Signature Package',
    intensity: 'Balanced',
    highlight: true,
    oilProfile: 'Dhanwantharam Warm Herb Oil + Brahmi Dhara',
    description:
      'Our flagship two-act sanctuary ritual: unhurried Kerala-style full-body strokes soften shoulder and back tightness before flowing seamlessly into the soothing third-eye oil stream of Sirodhara.',
    benefits: ['Crown-to-sole relaxation', 'Restores travel balance', 'Available in solo or twin suites'],
  },
  {
    id: 'navarakizhi',
    number: '03',
    name: 'Navarakizhi',
    sanskritOrSubtitle: 'Warm Herbal Red-Rice Bolus · Kerala Rejuvenation',
    seoKeywordTitle: 'Traditional Navarakizhi Bolus Therapy in Madikeri',
    category: 'Signature Pour',
    duration: '60 Min',
    startingRate: 'Heritage Ritual',
    intensity: 'Deep Grounding',
    highlight: true,
    oilProfile: 'Njavara Red Rice, Bala Root & Warm Herbal Infusion',
    description:
      'Hand-tied warm linen poultices filled with nourishing Njavara rice simmered in herbal decoctions are rhythmically pressed along oiled muscles, comforting tired limbs and leaving skin soft and supple.',
    benefits: ['Comforts stiff joints & muscles', 'Nourishes dry hill-weather skin', 'Great post-trek recovery'],
  },
  {
    id: 'full-body-massage',
    number: '04',
    name: 'Full Body Massage',
    sanskritOrSubtitle: 'Traditional Kerala Abhyanga · Relaxing Body Care',
    seoKeywordTitle: 'Kerala Full Body Massage in Madikeri, Kodagu',
    category: 'Body & Thermal',
    duration: '60 Min',
    startingRate: 'From ₹1,500+',
    intensity: 'Balanced',
    oilProfile: 'Cold-Pressed Sesame, Vetiver & Coorg Cardamom Oil',
    description:
      'Long, fluid Ayurvedic strokes calibrated to light, medium, or firm pressure—targeting tension across the back, neck, shoulders, and legs after exploring Coorg’s misty roads and coffee estates.',
    benefits: ['Promotes full-body relaxation', 'Eases travel muscle stiffness', 'Custom pressure tuning'],
  },
  {
    id: 'full-body-steam',
    number: '05',
    name: 'Full Body Massage with Steam',
    sanskritOrSubtitle: 'Warm Oil Massage + Eucalyptus Herbal Steam Bath',
    seoKeywordTitle: 'Herbal Steam Bath & Full Body Massage in Madikeri',
    category: 'Body & Thermal',
    duration: '75 Min',
    startingRate: 'Monsoon Favorite',
    intensity: 'Thermal Detox',
    highlight: true,
    oilProfile: 'Warm Herbal Sesame Oil + Coorg Eucalyptus Vapor',
    description:
      'Paired with a comforting full-body oil massage, a 10–15 minute aromatic eucalyptus and lemongrass herbal steam bath opens pores, warms chilly muscles, and refreshes breathing on misty Kodagu days.',
    benefits: ['Opens pores & warms muscles', 'Ideal for Coorg rainy & winter days', 'Popular couple pairing'],
  },
  {
    id: 'herbal-cream-massage',
    number: '06',
    name: 'Full Body Herbal Cream Massage',
    sanskritOrSubtitle: 'Botanical Cream Emollient Relaxation',
    seoKeywordTitle: 'Herbal Cream Massage in Madikeri, Coorg',
    category: 'Body & Thermal',
    duration: '60 Min',
    startingRate: 'From ₹1,500+',
    intensity: 'Whisper Soft',
    oilProfile: 'Sandalwood, Almond & Wild Honey Cream',
    description:
      'A velvety botanical cream massage crafted for guests who prefer silky skin hydration and gentle relaxation without heavy oil residue—perfect before continuing sightseeing around Madikeri Fort.',
    benefits: ['Hydrates & softens skin', 'Light satin non-greasy finish', 'Gentle stress relief'],
  },
  {
    id: 'aroma-therapy',
    number: '07',
    name: 'Aroma Therapy',
    sanskritOrSubtitle: 'Aromatherapy Massage · Pure Botanical Blends',
    seoKeywordTitle: 'Aromatherapy Massage Madikeri · Relaxing Essential Oils',
    category: 'Body & Thermal',
    duration: '60 Min',
    startingRate: 'From ₹1,500+',
    intensity: 'Whisper Soft',
    oilProfile: 'Lavender, Lemongrass, Eucalyptus & Rosewood Blends',
    description:
      'Combines smooth flowing strokes with pure aromatic essential oils tailored to your scent preference—lavender for deep calm, lemongrass for uplift, or refreshing mint after a busy Coorg itinerary.',
    benefits: ['Calms sensory fatigue', 'Uplifting botanical aroma', 'Gentle light-to-medium rhythm'],
  },
  {
    id: 'oil-head-massage',
    number: '08',
    name: 'Oil Head Massage',
    sanskritOrSubtitle: 'Shiro Abhyanga · Scalp, Temple & Neck Release',
    seoKeywordTitle: 'Ayurvedic Oil Head Massage in Madikeri',
    category: 'Targeted & Facial',
    duration: '30 Min',
    startingRate: 'Express Care',
    intensity: 'Balanced',
    oilProfile: 'Warm Bhringraj, Hibiscus & Coconut Elixir',
    description:
      'Focused rhythmic pressure across the scalp, temples, jaw, and upper shoulders using gently warmed Bhringraj oil—soothing screen strain, driving fatigue, and neck tightness.',
    benefits: ['Relieves scalp & temple tension', 'Nourishes hair & roots', 'Quick 30-minute reset'],
  },
  {
    id: 'foot-massage',
    number: '09',
    name: 'Foot Massage',
    sanskritOrSubtitle: 'Padabhyanga · Sole & Calf Reflexology',
    seoKeywordTitle: 'Relaxing Foot Massage Near Madikeri Fort',
    category: 'Targeted & Facial',
    duration: '30 Min',
    startingRate: 'Express Care',
    intensity: 'Deep Grounding',
    oilProfile: 'Warm Camphor & Kokum-Infused Botanical Oil',
    description:
      'Grounding sole, arch, ankle, and calf reflexology designed especially for travelers stepping in after walking Madikeri Fort ramparts, Raja’s Seat paths, or Mandalpatti trails.',
    benefits: ['Revives tired feet & calves', 'Comforts walking fatigue', 'Deeply grounding warmth'],
  },
  {
    id: 'head-foot-massage',
    number: '10',
    name: 'Head & Foot Massage',
    sanskritOrSubtitle: 'Dual Polarity Relaxation Ritual',
    seoKeywordTitle: 'Head & Foot Massage Package in Madikeri, Coorg',
    category: 'Targeted & Facial',
    duration: '45 Min',
    startingRate: 'Traveler Favorite',
    intensity: 'Balanced',
    oilProfile: 'Warm Bhringraj Scalp + Camphor Foot Oils',
    description:
      'Unites peaceful scalp pressure work with grounding reflexology of the soles—bringing simultaneous calm to both a busy mind and weary feet in less than an hour.',
    benefits: ['Top-to-bottom relaxation', 'Zero heavy recovery required', 'Great mid-day break'],
  },
  {
    id: 'ayurvedic-facial',
    number: '11',
    name: 'Ayurvedic Facial',
    sanskritOrSubtitle: 'Mukhalepam · Botanical Skin Refreshment',
    seoKeywordTitle: 'Herbal Ayurvedic Facial in Madikeri, Coorg',
    category: 'Targeted & Facial',
    duration: '45 Min',
    startingRate: 'Skin Ritual',
    intensity: 'Whisper Soft',
    oilProfile: 'Sandalwood, Saffron & Rosewater Botanical Lepam',
    description:
      'Delicate herbal cleansing, fine natural exfoliation, soothing facial pressure points, and a cooling sandalwood-rose botanical mask that leaves travel-tired skin feeling fresh and luminous.',
    benefits: ['Refreshes outdoor-worn skin', 'Softens brow & jaw tension', '100% gentle botanical care'],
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
    treatment: 'Sirodhara & Oil Head Massage',
    quote:
      'The Sirodhara golden oil pour was steady, gentle, and deeply calming after hours driving up the ghats. Polite staff listened carefully to my pressure preferences.',
  },
  {
    id: 'ref-3',
    guest: 'Vikram Deshmukh',
    origin: 'Pune · Trekker & Explorer',
    platform: 'Google Maps · 5★',
    treatment: 'Navarakizhi & Foot Massage',
    quote:
      'Authentic Kerala-style relaxation at very reasonable, honest prices right in central Madikeri. Clean towels, serene ambience, and deeply refreshing after Abbey Falls & Mandalpatti.',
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
      'Warm herbal sesame oils, comforting Navarakizhi boluses, and eucalyptus steam melt away road and trek fatigue.',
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
    title: 'Ayurveda in Coorg: Harnessing Local Herbs & Monsoon Stillness',
    excerpt:
      'How Kodagu’s misty highland climate, aromatic cardamom, wild eucalyptus, and soothing warm oils harmonize together for deep travel relaxation.',
    paragraphs: [
      'Nestled among mist-draped Western Ghats hills, Madikeri carries a natural sensory rhythm—cool mornings, rain-washed greenery, and fragrant coffee-and-spice estates. Traditional Kerala Ayurvedic relaxation rituals pair naturally with this highland climate.',
      'Warm sesame and herbal oil infusions gently counter the chill and stiffness of mountain travel, while native botanicals like cardamom, vetiver, and lemongrass awaken a grounded sense of calm.',
      'Whether you arrive after winding hill drives or wet monsoon treks, pairing warm oil strokes with aromatic steam offers a gentle, restorative pause without rushing.',
    ],
    recommendedRitualId: 'full-body-steam',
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
      'Because Coorg Ayur Spa sits directly opposite Madikeri Fort inside the Kodava Samaja Complex on Main Road, travelers can seamlessly transition from sightseeing straight into a 30-minute Foot & Head Massage or 60-minute Full Body ritual.',
      'Booking a late-afternoon slot (between 4:30 PM and 7:30 PM) ensures you unwind right before dinner in town.',
    ],
    recommendedRitualId: 'head-foot-massage',
  },
  {
    id: 'couples-monsoon-retreat',
    category: 'Couples & Rainy Days',
    readTime: '3 Min Read',
    title: 'Monsoon Specials & Couples Escapes in Kodagu',
    excerpt:
      'Why warm herbal steam baths and side-by-side rose-petal suites turn Coorg’s rainy afternoons into memorable restorative retreats.',
    paragraphs: [
      'When mist blankets Stuart Hill and rain taps on Kodagu rooftops, nothing feels more welcoming than stepping into a private twin-bed suite lit softly with amber lamp glow and scattered fresh rose petals.',
      'Our side-by-side Full Body Massage with Herbal Steam lets couples customize their individual oil blends and pressure—combining gentle aromatherapy or deeper muscle comfort followed by soothing eucalyptus steam.',
    ],
    recommendedRitualId: 'full-body-sirodhara',
  },
  {
    id: 'spa-etiquette-faq',
    category: 'First Visit Guide',
    readTime: '2 Min Read',
    title: 'Coorg Spa Etiquette & What to Expect on Your First Visit',
    excerpt:
      'Simple answers on arrival timing, attire, oil choices, pressure communication, and calm post-session rest.',
    paragraphs: [
      'Arrive 10 minutes ahead of your appointment so your practitioner can verify your comfort preferences—from light relaxing strokes to firmer shoulder focus, as well as herbal cream versus warm oil.',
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
    question: 'How should I prepare before my first Ayurvedic massage or Sirodhara?',
    answer:
      'We suggest arriving 10 minutes before your slot, avoiding heavy meals right beforehand, and sharing any neck, back, or soreness preferences with your therapist before starting.',
  },
  {
    question: 'Can I customize the herbal oils or choose non-oily cream instead?',
    answer:
      'Yes. You may choose classic warm Kerala sesame/herb oils, calming essential oil blends (Aroma Therapy), or our lighter Full Body Herbal Cream Massage for a non-oily satin finish.',
  },
  {
    question: 'Do you offer Couple Suites and advance appointments?',
    answer:
      'Yes—private twin-bed treatment suites are available for couples and pairs, often paired with Herbal Steam. Because weekends and peak Coorg holidays fill quickly, calling +91-7848986262 or booking via WhatsApp ahead of time is recommended.',
  },
  {
    question: 'Where exactly is Coorg Ayur Spa located and is parking easy?',
    answer:
      'We are located on Main Road inside Kodava Samaja Complex directly opposite Madikeri Fort (Karnataka 571201), minutes from Raja’s Seat and central Madikeri parking zones.',
  },
];
