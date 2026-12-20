import { site } from '../data/site';

/** Prefix an internal path with the deploy base (needed on GitHub Pages). */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : '/' + path}` || '/';
}

/** WhatsApp click-to-chat link with a pre-filled message. */
export function wa(message = 'Hi Hervana, I would like to know more.'): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');

export const telHref = 'tel:' + site.phone.replace(/[^+\d]/g, '');
