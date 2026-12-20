/**
 * Interface text, kept separate so Kannada and Hindi versions can be
 * added later without touching the page layouts.
 * To launch a language: fill in its strings, then set `ready: true`.
 */
export const languages = {
  en: { label: 'EN', name: 'English', ready: true },
  kn: { label: 'ಕನ್ನಡ', name: 'Kannada', ready: false },
  hi: { label: 'हिंदी', name: 'Hindi', ready: false },
} as const;

export type Lang = keyof typeof languages;

export const ui = {
  en: {
    book: 'Book a visit',
    whatsapp: 'Chat on WhatsApp',
    whatsappShort: 'Ask us anything',
    call: 'Call us',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    comingSoon: 'coming soon',
    symptomCheck: 'Take the 2-minute symptom check',
    privacyLine: 'What you share here stays between you and your care team.',
    emergency: 'Hervana is not an emergency service. In an emergency, call 112 or go to your nearest hospital.',
  },
  kn: {},
  hi: {},
} as const;

export function t(key: keyof (typeof ui)['en'], lang: Lang = 'en'): string {
  return (ui[lang] as Record<string, string>)[key] ?? ui.en[key];
}
