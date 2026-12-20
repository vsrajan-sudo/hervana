/**
 * HERVANA EVENTS
 * To add an event: copy one block, change the details, save and push.
 * (On GitHub you can do this in the browser: open this file, click the pencil.)
 * Past events hide themselves automatically on the live site.
 *
 * PLACEHOLDER: all events below are examples.
 */
export interface HvEvent {
  slug: string;          // web address: /events/<slug>
  title: string;
  type: 'Circle' | 'Talk' | 'Walk' | 'Workshop' | 'Family' | 'Class';
  start: string;         // 'YYYY-MM-DDTHH:MM' in India time
  durationMins: number;
  venue: string;         // 'Hervana centre', 'Online (Zoom)', a park...
  online: boolean;
  price: number;         // 0 = free
  seats: number;         // capacity shown to visitors
  summary: string;       // one line for cards
  details: string[];     // paragraphs for the event page
  host?: string;
  image?: string;        // optional, e.g. '/images/events/walk.jpg'
}

export const events: HvEvent[] = [
  {
    slug: 'pull-up-a-chair-january',
    title: 'Pull up a chair: January circle',
    type: 'Circle',
    start: '2027-01-16T11:00',
    durationMins: 90,
    venue: 'Hervana centre, Indiranagar + Zoom',
    online: true,
    price: 0,
    seats: 25,
    summary: 'Chai, honest talk and women who get it. No lectures.',
    details: [
      'Our monthly circle is the easiest way to meet Hervana. Bring your questions, or just listen.',
      'A Hervana doctor joins for the last 20 minutes to answer anything that comes up.',
    ],
    host: 'Pavithra, Founder',
  },
  {
    slug: 'cubbon-park-walk',
    title: 'Sunday morning walk, Cubbon Park',
    type: 'Walk',
    start: '2027-01-24T07:00',
    durationMins: 75,
    venue: 'Cubbon Park, main gate near the Central Library',
    online: false,
    price: 0,
    seats: 40,
    summary: 'Walk, talk, filter coffee after.',
    details: ['An easy-paced 45-minute walk followed by filter coffee. Come alone or bring a friend.'],
    host: 'Jhumur, Founding Partner',
  },
  {
    slug: 'hrt-myths-and-facts',
    title: 'HRT: myths and facts, with our OB GYN',
    type: 'Talk',
    start: '2027-01-29T18:30',
    durationMins: 60,
    venue: 'Online (Zoom)',
    online: true,
    price: 0,
    seats: 200,
    summary: 'Is hormone therapy safe? Who is it for? Ask anything.',
    details: ['A clear, 40-minute talk on hormone therapy and the alternatives, followed by 20 minutes of questions. Questions can be sent in advance and anonymously.'],
    host: 'Dr. [OB GYN name]',
  },
  {
    slug: 'whats-happening-to-amma',
    title: '“What’s happening to Amma?” family evening',
    type: 'Family',
    start: '2027-02-04T18:30',
    durationMins: 75,
    venue: 'Hervana centre, Indiranagar',
    online: false,
    price: 299,
    seats: 30,
    summary: 'For husbands, daughters and sons. Understand it, and help.',
    details: ['A warm, practical session for families on what perimenopause and menopause feel like, and how to help at home.', 'Free for women on the 12-week Reset and their families.'],
  },
  {
    slug: 'strong-at-45-open-class',
    title: 'Strong at 45: free open class',
    type: 'Class',
    start: '2027-02-07T08:00',
    durationMins: 60,
    venue: 'Hervana gym, Indiranagar',
    online: false,
    price: 0,
    seats: 12,
    summary: 'Try a coached strength class. No experience needed.',
    details: ['A gentle, fully coached introduction to strength training for women over 40. Wear comfortable clothes and clean indoor shoes.'],
  },
];

/** Start/end as Date in IST (+05:30), whatever the visitor's time zone. */
export const startDate = (e: HvEvent) => new Date(e.start + ':00+05:30');
export const endDate = (e: HvEvent) => new Date(startDate(e).getTime() + e.durationMins * 60000);

export function fmtEvent(e: HvEvent) {
  const d = startDate(e);
  const opts = { timeZone: 'Asia/Kolkata' } as const;
  return {
    day: d.toLocaleDateString('en-IN', { ...opts, day: 'numeric' }),
    mon: d.toLocaleDateString('en-IN', { ...opts, month: 'short' }),
    long: d.toLocaleDateString('en-IN', { ...opts, weekday: 'long', day: 'numeric', month: 'long' }),
    time: d.toLocaleTimeString('en-IN', { ...opts, hour: 'numeric', minute: '2-digit' }),
  };
}

/** Sorted, soonest first. Pages also hide past events in the browser. */
export const upcoming = [...events].sort((a, b) => startDate(a).getTime() - startDate(b).getTime());
