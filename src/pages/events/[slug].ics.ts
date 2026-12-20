// Calendar file for each event, so visitors can add it to any phone calendar.
import type { APIRoute } from 'astro';
import { events, startDate, endDate } from '../../data/events';

export function getStaticPaths() {
  return events.map((e) => ({ params: { slug: e.slug } }));
}

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const esc = (s: string) => s.replace(/[\\,;]/g, (m) => '\\' + m).replace(/\n/g, '\\n');

export const GET: APIRoute = ({ params, site }) => {
  const e = events.find((x) => x.slug === params.slug)!;
  const link = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/events/${e.slug}`, site).href;
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hervana//Events//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${e.slug}@hervana.in`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(startDate(e))}`,
    `DTEND:${stamp(endDate(e))}`,
    `SUMMARY:${esc(e.title + ' (Hervana)')}`,
    `LOCATION:${esc(e.venue)}`,
    `DESCRIPTION:${esc(e.summary + '\n' + link)}`,
    `URL:${link}`,
    'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Hervana event in 2 hours', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  return new Response(ics, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
