# Hervana website

Website for **Hervana**, a women-only perimenopause and menopause care centre in Bengaluru, with online consults across India.

Built with [Astro](https://astro.build) as a static site: fast on 4G, mobile-first, accessible, and free to host.

> **Before launch:** everything marked `PLACEHOLDER` is made up. See [CONTENT-CHECKLIST.md](CONTENT-CHECKLIST.md) for what we need from the founder.

---

## What's in it

| Page | Address | What it does |
| --- | --- | --- |
| Home | `/` | Who we are, symptom check, experts, gym, prices, founder note, testimonials, waitlist, FAQ |
| Our story | `/our-story` | Manifesto and the three founder stories |
| Care & programs | `/care` | The four experts, programs and prices, gift a consult, workplaces |
| The gym | `/gym` | Strong at 45 classes and free-trial form |
| Our experts | `/experts` | Doctor and specialist profiles |
| Symptoms | `/symptoms` + 6 guides | Free symptom check and SEO guides (hot flushes, sleep, mood, joints, periods, brain fog) |
| The Chair | `/community` | Circles, events, video series, newsletter |
| Visit us | `/visit` | Address, hours, map, contact, FAQs |
| Events | `/events` + one page per event | Upcoming circles, talks, walks; sign-up form, add to calendar, share on WhatsApp |
| Book | `/book` | 4-step booking: care, when, about you, review and pay |
| My account | `/account` | Sign up / sign in; see and cancel appointments and event sign-ups; edit details |
| Ask us | `/ask` | Ask a question, anonymously if preferred |
| Partner with us | `/partner` | Employers, apartment talks, clinicians, brands and media |
| Privacy, Terms, Thank you, 404 | | Supporting pages |

**India-first features**

- WhatsApp click-to-chat: floating button on desktop, sticky WhatsApp + Book bar on mobile, pre-filled messages per page.
- Free symptom check that sends a summary to the visitor's own WhatsApp and pre-fills booking.
- UPI-ready payment through Razorpay or Cashfree payment links (UPI, GPay, PhonePe, cards).
- Lead capture forms via Web3Forms (free). Until a key is added, every form falls back to WhatsApp, so no lead is lost.
- Festival and seasonal banners that switch on and off by date automatically.
- Ready for Kannada and Hindi: interface text lives in `src/i18n/ui.ts`, fonts fall back to Noto for Indic scripts, the language switcher shows "soon".
- SEO: titles, descriptions, canonical links, Open Graph and Twitter cards, `MedicalClinic`, `Physician`, `FAQPage`, `MedicalWebPage` and breadcrumb schema, `sitemap-index.xml`, `robots.txt`.

---

## Where to change things

Almost everything lives in **one file: `src/data/site.ts`**.

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, email, address, hours, social links | `site` in `src/data/site.ts` |
| Prices, programs, services | `services`, `programs` |
| Doctors, founders, testimonials, FAQs | `doctors`, `founders`, `testimonials`, `faqs` |
| Festival banners | `banners` (dates are `YYYY-MM-DD`) |
| Events | `src/data/events.ts` (past events hide automatically) |
| Accounts database | `supabase` in `site.ts`, tables in `supabase/schema.sql` |
| Form email delivery | `web3formsKey` |
| Payment links | `payments` |
| Symptom guides | `src/data/symptom-guides.ts` |
| Colours and fonts | top of `src/styles/global.css` |
| Page text | `src/pages/*.astro` |

**Adding photos:** put the file in `public/images/` (for example `pavithra.jpg`, about 1200px wide, under 200 KB), then set `image: '/images/pavithra.jpg'` in `site.ts`. Placeholder boxes disappear automatically. Other placeholder boxes are in the page files: search for `ph=`.

---

## Run it on your computer

You need [Node.js](https://nodejs.org) version 22 or newer.

```bash
git clone https://github.com/vsrajan-sudo/hervana.git
cd hervana
npm install
npm run dev
```

Open http://localhost:4321. Changes appear as you save.

To check the finished site: `npm run build` then `npm run preview`.

---

## Put it online for free

### Option A: GitHub Pages (already set up)

1. On GitHub, open the repo, go to **Settings > Pages**, and set **Source** to **GitHub Actions**.
2. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
3. It appears at `https://vsrajan-sudo.github.io/hervana/` within a couple of minutes.

**Custom domain (hervana.in):**

1. Add a file `public/CNAME` containing just `hervana.in` and push it.
2. At your domain registrar, add DNS records: four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a `CNAME` for `www` pointing to `vsrajan-sudo.github.io`.
3. In **Settings > Pages**, enter `hervana.in` and tick **Enforce HTTPS**.

### Option B: Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub and click **Add New > Project**.
2. Pick the `hervana` repo. Vercel detects Astro; keep the defaults and click **Deploy**.
3. Add `hervana.in` under **Settings > Domains** and follow the DNS steps shown.

Every push to `main` redeploys automatically on either option.

---

## Add or change an event

1. On GitHub, open `src/data/events.ts` and click the pencil icon.
2. Copy an existing event block, change the title, date (`'2027-03-08T11:00'`, India time), venue, price and text.
3. Click **Commit changes**. The site updates in about two minutes. The homepage "What's on" box shows the next three.

## Turn on accounts (Supabase, free)

Accounts let women sign up, book, and see or cancel their appointments and event sign-ups. Until this is set up, everything still works and requests arrive by email (Web3Forms) or WhatsApp.

1. Create a free project at [supabase.com](https://supabase.com) (choose the **Mumbai** region).
2. Open **SQL Editor > New query**, paste the whole of `supabase/schema.sql`, and click **Run**.
3. Go to **Authentication > URL Configuration**. Set **Site URL** to the live site (for example `https://hervana.in`) and add `https://hervana.in/account` (and the github.io address if used) under **Redirect URLs**.
4. Go to **Project Settings > API** and copy the **Project URL** and the **anon public** key into `supabase` in `src/data/site.ts`. The anon key is designed to be public; the database rules in `schema.sql` keep each woman's data private.
5. Push. The "Sign in" link, account dashboard, saved bookings and event seat counts switch on.

**Seeing bookings:** in Supabase, open **Table Editor** > `bookings`, `event_registrations`, `questions` or `enquiries`. Staff can change a booking's `status` to `confirmed`, `paid`, `completed` or `cancelled`, and the woman sees it in her account.

**Emails:** Supabase's built-in email is fine for testing but limited to a few emails an hour. Before launch, connect a free email sender (for example Resend or Brevo) under **Authentication > Emails > SMTP**, and edit the email templates to say Hervana.

## Turn on forms and payments

**Forms (Web3Forms, free):**
1. Go to [web3forms.com](https://web3forms.com), enter the clinic email, and copy the access key.
2. Paste it into `web3formsKey` in `src/data/site.ts` and push. Leads now arrive by email.

**Payments (Razorpay or Cashfree):**
1. Open a business account (needs PAN, bank account and GST if registered).
2. Create a **Payment Link** or **Payment Page** for each item: consult, Reset, gym, gift.
3. Paste the links into `payments` in `src/data/site.ts`. The booking page then shows a "Pay by UPI or card" button.

**WhatsApp:** set `whatsapp` in `site.ts` to the WhatsApp Business number (digits only, with 91, for example `919876543210`).

---

## After launch

- Add the site to [Google Search Console](https://search.google.com/search-console) and submit `sitemap-index.xml`.
- Create a **Google Business Profile** for the centre with the same name, address and phone as the site.
- If the site isn't at `https://hervana.in`, update the `Sitemap:` line in `public/robots.txt`.
- Check festival dates in `banners` each January.

## Project structure

```
hervana/
├── .github/workflows/deploy.yml   GitHub Pages deploy
├── public/                        favicon, share image, robots.txt, images/
├── src/
│   ├── components/                Header, Footer, SymptomCheck, LeadForm, ...
│   ├── data/site.ts               ALL editable settings and content
│   ├── data/symptom-guides.ts     symptom guide pages
│   ├── data/events.ts             events (edit to announce new ones)
│   ├── scripts/backend.ts         saves bookings, sign-ups, questions
│   ├── i18n/ui.ts                 interface text (English now, Kannada/Hindi later)
│   ├── layouts/Base.astro         page shell, SEO tags, schema
│   ├── pages/                     one file per page
│   ├── scripts/utils.ts           link and WhatsApp helpers
│   └── styles/global.css          colours, fonts, layout
├── supabase/schema.sql            database tables and privacy rules
├── CONTENT-CHECKLIST.md           what we need from the founder
└── astro.config.mjs
```
