export const SITE_URL = 'https://evolvingmindz.com';

export const IS_INDEXABLE = process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true';
export const SHOW_DRAFT_BANNER = process.env.NEXT_PUBLIC_SHOW_DRAFT_BANNER !== 'false';
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || '';

export const SITE = {
  brandName: 'Evolving Mindz',
  tagline: 'Clinical Hypnotherapy & Psychotherapy',
  locale: 'en_AU',
  region: 'VIC',
  country: 'AU',
  phoneDisplay: '0423 390 134',
  phoneHref: 'tel:+61423390134',
  phoneE164: '+61423390134',
  email: 'contact@evolvingmindz.com',
  emailHref: 'mailto:contact@evolvingmindz.com',
  languages: ['English', 'Sinhala'] as const,
  clientGroups: 'Adults and adolescents aged 12 and over',
  serviceArea: 'Southeast Melbourne (around Wheelers Hill) and online across Australia',
  address: {
    clinicName: 'Rosewood Clinic',
    street: 'Unit 2, 624 Ferntree Gully Road',
    suburb: 'Wheelers Hill',
    state: 'VIC',
    postcode: '3150',
    country: 'Australia',
    full: 'Rosewood Clinic, Unit 2, 624 Ferntree Gully Road, Wheelers Hill VIC 3150',
    note: 'By prior appointment only. No walk-ins or advertised permanent clinic hours.',
  },
  freeCallAvailability: {
    window: 'Monday to Friday, 10:00 am – 8:00 pm (Melbourne time)',
    duration: '15 minutes',
    buffer: '15 minutes between calls',
    notice: 'Minimum 4 hours’ notice, up to 30 days ahead',
    limit: 'Up to 3 calls per day',
    timeZone: 'Australia/Melbourne',
  },
  nearbySuburbs: ['Glen Waverley', 'Mount Waverley', 'Mulgrave', 'Rowville'] as const,
  portrait: {
    src: '/media/dr-bandara-portrait.jpg',
    width: 480,
    height: 640,
    alt: 'Dr Bandara Bandaranayake, clinical hypnotherapist and psychotherapist at Evolving Mindz',
  },
  emergencyContacts: [
    { label: 'Emergency', number: '000', href: 'tel:000', note: 'Immediate danger or medical emergency' },
    { label: 'Lifeline', number: '13 11 14', href: 'tel:131114', note: '24/7 crisis support' },
    {
      label: 'Suicide Call Back Service',
      number: '1300 659 467',
      href: 'tel:1300659467',
      note: '24/7 phone and online counselling',
    },
    { label: 'Kids Helpline', number: '1800 55 1800', href: 'tel:1800551800', note: '24/7 for ages 5–25' },
  ] as const,
} as const;
