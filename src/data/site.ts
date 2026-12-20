/**
 * HERVANA SITE SETTINGS
 * ---------------------------------------------------------------
 * Almost everything the founder will want to change lives in this
 * one file: phone numbers, prices, doctors, testimonials, banners.
 *
 * Anything marked  PLACEHOLDER  is made up and MUST be replaced
 * before launch. Search this file for "PLACEHOLDER" to find them all.
 * ---------------------------------------------------------------
 */

export const site = {
  name: 'Hervana',
  tagline: 'share heal enjoy',
  description:
    'Hervana is a women-only perimenopause and menopause care centre in Bengaluru, with OB GYNs, nutritionists, counsellors, physiotherapists and a strength gym under one roof. Online consults across India.',
  url: 'https://hervana.in',
  locale: 'en_IN',

  // Contact. Use digits only for whatsapp, with country code, no "+".
  whatsapp: '919999999999', // PLACEHOLDER WhatsApp Business number
  phone: '+91 99999 99999', // PLACEHOLDER
  email: 'hello@hervana.in', // PLACEHOLDER (confirm mailbox exists)

  address: {
    street: '12, Example Road, Indiranagar', // PLACEHOLDER
    locality: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560038', // PLACEHOLDER
    country: 'IN',
    mapUrl: 'https://maps.google.com/?q=Bengaluru', // PLACEHOLDER Google Maps link
    geo: { lat: 12.9716, lng: 77.5946 }, // PLACEHOLDER
  },
  hours: [
    { days: 'Monday to Saturday', time: '8:00 am to 8:00 pm' }, // PLACEHOLDER
    { days: 'Sunday', time: '9:00 am to 1:00 pm (gym only)' }, // PLACEHOLDER
  ],
  hoursSchema: ['Mo-Sa 08:00-20:00', 'Su 09:00-13:00'], // PLACEHOLDER

  social: {
    instagram: 'https://www.instagram.com/hervana.in', // PLACEHOLDER
    linkedin: 'https://www.linkedin.com/company/hervana', // PLACEHOLDER
    youtube: 'https://www.youtube.com/@hervana', // PLACEHOLDER
  },

  /**
   * Lead and booking forms are sent by Web3Forms (free, no server).
   * 1. Get a free access key at https://web3forms.com with the clinic email.
   * 2. Paste it below. Until then, forms fall back to WhatsApp.
   */
  web3formsKey: '', // PLACEHOLDER add your Web3Forms access key

  /**
   * Accounts and saved bookings use Supabase (free tier).
   * Setup steps are in README.md > "Turn on accounts". Paste the
   * Project URL and the public "anon" key here. Until then, the site
   * works without accounts and sends bookings by email/WhatsApp.
   */
  supabase: {
    url: '', // PLACEHOLDER e.g. https://abcd1234.supabase.co
    anonKey: '', // PLACEHOLDER public anon key (safe to publish)
  },

  /** Payment links (Razorpay or Cashfree). These accept UPI, cards, netbanking. */
  payments: {
    consult: '', // PLACEHOLDER e.g. https://rzp.io/l/hervana-consult
    reset: '', // PLACEHOLDER
    gym: '', // PLACEHOLDER
    gift: '', // PLACEHOLDER
  },
};

/** Services and programmes. Prices in rupees. */
export const services = [
  {
    id: 'obgyn',
    name: 'OB GYN',
    short: 'Perimenopause and menopause care',
    body: 'Unhurried first visits, hormone and HRT advice, and a plan you understand.',
    from: 1500,
    icon: 'stethoscope',
  },
  {
    id: 'nutrition',
    name: 'Nutritionist',
    short: 'Food that works with your body',
    body: 'Indian, vegetarian-friendly eating for energy, bones, weight and gut.',
    from: 1200, // PLACEHOLDER
    icon: 'leaf',
  },
  {
    id: 'counselling',
    name: 'Counsellor',
    short: 'Mental health support',
    body: 'For mood swings, anxiety, low days and the changes nobody talks about.',
    from: 1500, // PLACEHOLDER
    icon: 'heart',
  },
  {
    id: 'physio',
    name: 'Physiotherapist',
    short: 'Strength, joints and movement',
    body: 'For aching joints, pelvic floor, posture and getting strong safely.',
    from: 1200, // PLACEHOLDER
    icon: 'move',
  },
] as const;

export const programs = [
  {
    id: 'consult',
    name: 'Single consult',
    price: 1500,
    priceNote: 'per visit, centre or online',
    points: ['45-minute first visit', 'Symptom review and plan', 'Follow-up on WhatsApp'],
    cta: 'Book a consult',
  },
  {
    id: 'reset',
    name: '12-week Hervana Reset',
    price: 29999, // PLACEHOLDER
    priceNote: 'one plan, four experts',
    points: [
      'OB GYN, nutrition, counselling and physio',
      'Weekly strength sessions',
      'A named care manager on WhatsApp',
      'Family session included',
    ],
    cta: 'Start the Reset',
    featured: true,
  },
  {
    id: 'gym',
    name: 'Strong at 45 membership',
    price: 3500, // PLACEHOLDER
    priceNote: 'per month, UPI autopay',
    points: ['Women-only strength studio', 'Small coached classes', 'Monthly progress check'],
    cta: 'Book a free trial',
  },
];

export const doctors = [
  // PLACEHOLDER: all three. The draft design reused founders' photos here.
  {
    name: 'Dr. [OB GYN name 1]',
    role: 'OB GYN, menopause care',
    quals: 'MBBS, MS/DNB Obstetrics & Gynaecology',
    years: 12,
    reg: 'KMC Reg. No. [to confirm]',
    languages: 'English, Kannada, Hindi',
    image: '',
  },
  {
    name: 'Dr. [OB GYN name 2]',
    role: 'OB GYN, menopause care',
    quals: 'MBBS, MS/DNB Obstetrics & Gynaecology',
    years: 14,
    reg: 'KMC Reg. No. [to confirm]',
    languages: 'English, Tamil',
    image: '',
  },
  {
    name: '[Nutritionist name]',
    role: 'Clinical nutritionist',
    quals: 'MSc Nutrition, [certification]',
    years: 8,
    reg: '',
    languages: 'English, Kannada',
    image: '',
  },
];

export const founders = [
  {
    name: 'Pavithra',
    role: 'Founder',
    image: '/images/pavithra.jpg', // from the draft design; replace with a higher-resolution original
    story: [
      'Pavithra spent over ten years as a Chartered Accountant, then eleven more helping build Fast&Up, in India and abroad, getting people moving and cheering them on.',
      'Then perimenopause arrived, and she found herself with questions nobody would answer. Just silence, and a feeling of being on her own.',
      "She didn't want any woman to feel that way. So she built the place she wished she'd had, where women can talk, learn, and be looked after, at every stage of life.",
      "That's Hervana.",
    ],
  },
  {
    name: 'Jhumur',
    role: 'Founding Partner',
    image: '/images/jhumur.jpg', // from the draft design
    story: [
      'Jhumur spent fifteen years in banking, then moved into global banking consulting. Then she found the gym, and found herself a little more too.',
      'Strength training and nutrition made her feel stronger, calmer and happier. Not because of how she looked, but because of how she felt.',
      'She wished every woman could feel that, especially in the years before menopause, when we need it most. So she joined hands with Pavithra to start Hervana.',
    ],
  },
  {
    name: 'Vivek',
    role: 'Founding Partner & Chief Creative Officer',
    image: '/images/vivek.jpg', // from the draft design
    story: [
      'Vivek and Pavithra have been friends since school.',
      'He has worked in advertising for 30 years, including time as a Creative Director at Ogilvy & Mather Mumbai, and has been directing commercials for 18 years.',
      'When Pavithra told him about Hervana, he knew it mattered. So he did what old friends do. He pulled up a chair and helped.',
    ],
  },
];

export const testimonials = [
  // PLACEHOLDER: replace with real quotes, with written consent.
  {
    quote: 'For two years I was told it was stress. In one visit I finally understood what was happening to me.',
    name: 'Lakshmi',
    age: 52,
    area: 'Jayanagar',
  },
  {
    quote: 'The gym is the first place I have lifted weights without feeling watched. My knees thank me.',
    name: 'Farah',
    age: 48,
    area: 'Whitefield',
  },
  {
    quote: 'My husband came to the family session. Now he gets it, and so do the kids.',
    name: 'Meera',
    age: 50,
    area: 'Online, Pune',
  },
];

export const faqs = [
  {
    q: 'Is Hervana only for menopause?',
    a: 'We focus on perimenopause and menopause, usually from the late 30s onwards. If you are unsure whether your symptoms are hormonal, come and talk to us. That is what we are here for.',
  },
  {
    q: 'Do I need a referral?',
    a: 'No. Book directly, or message us on WhatsApp and we will help you choose the right first visit.',
  },
  {
    q: 'Is HRT safe?',
    a: 'For many women it is safe and effective, for others there are good alternatives. Our doctors will go through your history and explain your options honestly, with no pressure either way.',
  },
  {
    q: 'Can my husband or daughter come along?',
    a: 'Yes, to consults if you want them there, and to our family sessions. The gym and community circles are women-only.',
  },
  {
    q: 'Is what I share private?',
    a: 'Yes. What you share stays between you and your care team. We never sell or share your data. See our privacy policy.',
  },
];

/** The symptom picker (from the founder's draft). `expert` maps to services above. */
export const symptoms = [
  { id: 'hot-flushes', label: 'Hot flushes', expert: 'obgyn' },
  { id: 'night-sweats', label: 'Night sweats', expert: 'obgyn' },
  { id: 'poor-sleep', label: 'Poor sleep', expert: 'obgyn' },
  { id: 'irregular-periods', label: 'Irregular periods', expert: 'obgyn' },
  { id: 'mood-changes', label: 'Mood changes', expert: 'counselling' },
  { id: 'anxiety', label: 'Anxiety', expert: 'counselling' },
  { id: 'brain-fog', label: 'Brain fog', expert: 'obgyn' },
  { id: 'joint-aches', label: 'Joint aches', expert: 'physio' },
  { id: 'low-energy', label: 'Low energy', expert: 'nutrition' },
  { id: 'weight-changes', label: 'Weight changes', expert: 'nutrition' },
  { id: 'vaginal-dryness', label: 'Vaginal dryness', expert: 'obgyn' },
  { id: 'low-sex-drive', label: 'Low sex drive', expert: 'obgyn' },
  { id: 'heart-palpitations', label: 'Heart palpitations', expert: 'obgyn' },
  { id: 'headaches', label: 'Headaches', expert: 'obgyn' },
  { id: 'bladder', label: 'Uncontrollable bladder', expert: 'physio' },
] as const;

/**
 * Seasonal and festival banners. The site shows whichever one is
 * running today (checked in the visitor's browser, so no rebuild is
 * needed when dates pass). Dates are YYYY-MM-DD, inclusive.
 * Festival dates move each year: check them every January.
 */
export const banners = [
  { start: '2027-01-05', end: '2027-01-16', text: 'This Sankranti, share something sweet: bring a friend and you both get 20% off your first visit.', link: '/book' },
  { start: '2027-02-20', end: '2027-03-10', text: "Women's Day: bring your mother for a free menopause talk on 8 March.", link: '/community' },
  { start: '2027-03-11', end: '2027-03-22', text: 'Ugadi, a new beginning: start the 12-week Reset this month.', link: '/care#programs' },
  { start: '2027-04-25', end: '2027-05-09', text: "Mother's Day: book a consult for Amma, from anywhere in the world.", link: '/care#gift' },
  { start: '2027-10-01', end: '2027-10-20', text: 'World Menopause Day, 18 October: a week of free talks at Hervana.', link: '/community' },
  { start: '2027-10-21', end: '2027-11-10', text: 'This Diwali, give her an hour for herself. Hervana gift consults now open.', link: '/care#gift' },
  // Fallback while the centre is pre-launch:
  { start: '2026-12-01', end: '2027-01-04', text: 'Founding members: join the waitlist for early access and launch pricing.', link: '/#waitlist' },
];

export const nav = [
  { href: '/events', label: 'Events' },
  { href: '/our-story', label: 'Our story' },
  { href: '/care', label: 'Care & programs' },
  { href: '/gym', label: 'The gym' },
  { href: '/symptoms', label: 'Symptoms' },
  { href: '/community', label: 'The Chair' },
  { href: '/ask', label: 'Ask us' },
];
