# Devi Hardware — Corporate B2B Website

Production-ready website for **DEVI HARDWARE**, a Hyderabad-based B2B supplier of construction materials, pipes, electrical supplies, paints, putty and interior solutions.

> **Quality Materials. Trusted Brands. Reliable Partnerships.**

---

## Highlights

| Area | What's included |
| --- | --- |
| **Pages** | Home, About, Products (with category filter), 14 product detail pages, Brands, Industries We Serve, Business Operations, Contact, custom 404 |
| **WhatsApp** | Floating button on every page (pulse animation + tooltip) with the exact pre-filled message; a contextual enquiry button on every product card, product page, brand and industry |
| **Contact form** | Each enquiry is delivered **by email (SMTP) and WhatsApp (Meta Cloud API) at the same time**, plus an optional thank-you email to the customer. Shared client/server validation, honeypot spam trap, rate limiting. If no channel is set up it **never pretends** to send — it hands the enquiry to WhatsApp manually |
| **Animations** | Hero entrance, scroll-reveal sections, staggered slide-up cards, self-drawing operations timeline, animated nav underline, page transitions, hero parallax, branded loading screen. All respect "reduce motion" |
| **Carousel** | Infinite auto-scrolling gallery with no visible jump, pause on hover/focus, pause button, arrows, mouse drag and touch swipe, lazy-loaded responsive images |
| **SEO** | Per-page metadata, Open Graph/Twitter cards, canonical URLs, `sitemap.xml`, `robots.txt`, web manifest, LocalBusiness + Breadcrumb + ItemList structured data (verified facts only) |
| **Accessibility** | Semantic HTML, skip link, keyboard-friendly menu (Esc to close), focus styles, ARIA on carousel/filters/form errors, alt text on all photos |

## Tech stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (design tokens in `src/app/globals.css`)
- **Framer Motion** (animations) · **Lucide React** (icons)
- **Nodemailer** (optional enquiry emails via the `/api/enquiry` route)

No database is required. (See "Storing enquiries" below if you want one later.)

---

## Getting started

Requirements: **Node.js 18.18+** (20 LTS or 22 LTS recommended) and npm.

```bash
npm install
cp .env.example .env.local     # then edit values
npm run dev                    # http://localhost:3000
```

Production build:

```bash
npm run build
npm start                      # serves on port 3000
npm run typecheck              # optional TypeScript check
```

> The first build downloads the Inter and Manrope fonts from Google Fonts, so the build machine needs internet access (Vercel and most CI do).

---

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx              Root layout: fonts, metadata, navbar, footer, WhatsApp button, JSON-LD
│  ├─ template.tsx            Page transition
│  ├─ page.tsx                Home
│  ├─ about/ brands/ industries/ operations/ contact/
│  ├─ products/page.tsx       Product grid + filters
│  ├─ products/[slug]/        Product detail pages (statically generated)
│  ├─ api/enquiry/route.ts    Contact form endpoint (validation, rate limit, email + WhatsApp delivery)
│  ├─ sitemap.ts robots.ts manifest.ts not-found.tsx
│  ├─ icon.png apple-icon.png Favicons (from the original logo)
│  └─ globals.css             Tailwind v4 theme / design tokens
├─ components/
│  ├─ layout/                 Navbar, Footer, Logo, PageLoader, WhatsAppFloat
│  ├─ sections/               Hero, carousel, operations timeline, CTA, etc.
│  ├─ products/               ProductCard, ProductsExplorer (filter)
│  ├─ contact/                ContactForm, ContactDetails, MapEmbed
│  └─ ui/                     Button, Reveal (scroll animations), SafeImage, SectionHeading
└─ lib/
   ├─ site.ts                 ★ Business details (phone, WhatsApp, location, URL)
   ├─ products.ts             ★ Product catalogue & categories
   ├─ content.ts              ★ Brands, segments, operations, testimonials, carousel
   ├─ images.ts               ★ All photo URLs + alt text
   ├─ whatsapp.ts             WhatsApp link builders (URL-encoded messages)
   ├─ validation.ts           Enquiry validation shared by form + API
   ├─ notify/                 email.ts (SMTP) · whatsapp.ts (Meta Cloud API)
   ├─ seo.ts                  Metadata + structured data helpers
   └─ image-loader.ts         Responsive image loader (Pexels CDN)
public/
├─ images/logo.webp, logo.png  Transparent version of the original logo (colours & proportions unchanged)
├─ images/logo-original.png    The original uploaded file, untouched
├─ images/products/*.webp      Product images (14), 1200×900
└─ og-image.jpg                Social sharing image (1200×630)
```

★ = files you will edit to update content. No component changes are needed for routine updates.

---

## Content you should confirm before launch

The site deliberately **does not invent** business details. These are shown as clearly labelled placeholders or simply omitted until confirmed:

| Item | Where to update | Current state |
| --- | --- | --- |
| Street address | `src/lib/site.ts` → `streetAddress` | Not shown; "Full address shared on enquiry" |
| Google Map | `.env` → `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Labelled map placeholder with a Hyderabad link |
| Public email | `.env` → `NEXT_PUBLIC_CONTACT_EMAIL` | Hidden until set |
| Business hours | Not added | Add to `site.ts` / `seo.ts` once confirmed |
| Testimonials | `src/lib/content.ts` → `testimonials` | "Testimonials coming soon" panel; add only genuine quotes with permission |
| Brand logos | `src/app/brands/page.tsx` | Typeset brand names; swap in official logos once usage is approved |
| Product photos | `src/lib/images.ts` + `src/lib/products.ts` | Real stock photos (Pexels) are shown on product cards, category cards and the carousel. If a photo can't load, the matching backup image in `public/images/products/` is shown instead. To use your own photos, put them in `public/images/` and point the `src` in `images.ts` at them (e.g. `/images/my-pipes.jpg`) |
| Background photography | `src/lib/images.ts` | Free Pexels stock photos for hero, banners and industries — replace with your own site/warehouse photos when available |

**Logo note:** the supplied logo is used unchanged (only the white background was made transparent). The name "DEVI HARDWARE" also appears as text beside it in the navbar and footer, matching the logo's black and red. On dark backgrounds the logo always sits on a white plate so the black and red stay true.

No prices, stock levels or technical specifications are displayed anywhere — they are confirmed per enquiry.

---

## WhatsApp integration

- Number: **+91 94835 41617** → `https://wa.me/919483541617?text=…`
- Messages are built in `src/lib/whatsapp.ts` and encoded with `encodeURIComponent`.
- Links open in a new tab: the WhatsApp app on phones, WhatsApp Web/Desktop on computers.
- The message is only **pre-filled** — the customer reviews it and presses Send. Nothing is sent automatically.
- Product enquiries use the format: *"Hello Devi Hardware, I am interested in Vahini Pipes. Please share product details, availability, and pricing."* — the product name comes from `enquiryName` in `src/lib/products.ts`.

To change the number, edit `whatsappNumber` and `phone` in `src/lib/site.ts`.

---

## Contact form delivery — email + WhatsApp

When a visitor submits the enquiry form, the server (`src/app/api/enquiry/route.ts`) validates it and then, **in parallel**:

| Channel | What happens | Module |
| --- | --- | --- |
| **Email** | Branded email to your inbox with all details and one-tap **Call / WhatsApp / Reply** buttons. Reply-To is the customer | `src/lib/notify/email.ts` |
| **WhatsApp** | Automatic WhatsApp message to your number with the enquiry details | `src/lib/notify/whatsapp.ts` |
| **Customer confirmation** (optional) | "We received your enquiry" email to the customer | `src/lib/notify/email.ts` |

Each channel turns on when its environment variables are set (see `.env.example`). The visitor sees exactly what happened — e.g. *"sent to our team by email and WhatsApp"* — with a badge per channel. If one channel fails, the other still delivers. If **nothing** is configured, the form says so honestly and offers a pre-filled "Send on WhatsApp" button instead.

Validation (`src/lib/validation.ts`, same rules in browser and server): name, Indian mobile number (accepts `+91`, `0`, spaces, dashes), email, product and requirement; company is optional. Protection: hidden honeypot field, 5 requests / 10 minutes per IP, input length limits, HTML-escaped emails.

### 1. Email setup (≈5 minutes)

Enquiries go to **shreejujjavarpu51@gmail.com** by default (`ENQUIRY_TO_EMAIL`). The form also always offers a **Send by Email** button that opens the visitor's email app pre-filled to this address, which works even before SMTP is set up.

**Gmail or Google Workspace**
1. Turn on **2-Step Verification** for the Google account.
2. Create an **App password**: Google Account → Security → 2-Step Verification → *App passwords*. Copy the 16-character password.
3. Set:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=shreejujjavarpu51@gmail.com
   SMTP_PASSWORD=abcd efgh ijkl mnop     # the App password (not your normal Gmail password)
   ENQUIRY_TO_EMAIL=shreejujjavarpu51@gmail.com   # comma-separate to notify several people
   ENQUIRY_SEND_ACKNOWLEDGEMENT=true
   ```
Other providers: Zoho `smtp.zoho.in`, Microsoft 365 `smtp.office365.com`, or the SMTP details from your hosting control panel.

### 2. WhatsApp notifications setup (Meta WhatsApp Business Cloud API)

A website cannot send WhatsApp messages through the normal WhatsApp app. The official route is Meta's **WhatsApp Business Cloud API**, which needs a one-time setup:

1. **Meta Business account** — create one at business.facebook.com (free).
2. **Developer app** — at developers.facebook.com → *My Apps* → *Create app* → type **Business** → add the **WhatsApp** product and link your business account.
3. **Sender number** — in WhatsApp Manager → *Phone numbers*, add a number that will **send** the notifications. ⚠️ A number registered on the Cloud API can't be used in the normal WhatsApp app at the same time, so use a **second number** (not +91 94835 41617, which keeps receiving messages as usual). Meta's free test number also works for trials (you must add your own number as a test recipient).
4. **Message template** — WhatsApp Manager → *Message templates* → *Create template*:
   - Category: **Utility** · Name: `website_enquiry` · Language: **English** (`en`)
   - Body (copy exactly, keep the six placeholders in order):
     ```
     New website enquiry - Devi Hardware
     Name: {{1}}
     Company: {{2}}
     Phone: {{3}}
     Email: {{4}}
     Product: {{5}}
     Requirement: {{6}}
     ```
   - Submit and wait for approval (usually minutes).
5. **Permanent access token** — Business Settings → *Users → System users* → add a system user (Admin) → *Assign assets* (your app + WhatsApp account) → *Generate token* with `whatsapp_business_messaging` and `whatsapp_business_management` permissions.
6. Set:
   ```
   WHATSAPP_ACCESS_TOKEN=EAAG...            # permanent system-user token
   WHATSAPP_PHONE_NUMBER_ID=1234567890      # ID of the SENDER number (API Setup page)
   WHATSAPP_TEMPLATE_NAME=website_enquiry
   WHATSAPP_TEMPLATE_LANGUAGE=en
   WHATSAPP_NOTIFY_TO=919483541617          # who receives the alert; comma-separate several
   ```
7. Redeploy, submit a test enquiry, and check WhatsApp on +91 94835 41617.

Costs: Meta charges per business-initiated template message (utility rates in India are low — see Meta's current WhatsApp pricing). Email via Gmail/Zoho is free.

If the template is rejected or the token expires, the WhatsApp channel fails gracefully: email still delivers, the visitor still gets a confirmation, and the error appears in your server logs.

### Storing enquiries (optional)

For a permanent record, add a database write (e.g. PostgreSQL via `pg` or Prisma) inside `src/app/api/enquiry/route.ts` next to the notifications, and add `DATABASE_URL` to your environment.

---

## SEO

- Set `NEXT_PUBLIC_SITE_URL` to your live domain (e.g. `https://www.example.com`) — it drives canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph URLs and structured data.
- Target phrases (Hardware / Construction Material / Pipes / Electrical / Paint & Putty / B2B / Building Material Suppliers in Hyderabad) are used naturally in titles, descriptions and headings.
- Structured data uses only verified details: business name, phone, Hyderabad/Telangana/India. Street address, hours and ratings are added automatically to the schema only when you fill them in.
- After launch: verify the domain in **Google Search Console**, submit `https://your-domain/sitemap.xml`, and create/claim a **Google Business Profile** with the same name and phone number.

---

## Deployment

### Option A — Vercel (recommended, free tier works)

1. Push this folder to a GitHub/GitLab repository.
2. In Vercel: **Add New → Project → Import** the repository (framework is detected automatically).
3. Add environment variables from `.env.example` (at least `NEXT_PUBLIC_SITE_URL`).
4. Click **Deploy**. Then add your custom domain under **Settings → Domains** and update `NEXT_PUBLIC_SITE_URL` to match (redeploy).

### Option B — Your own server / VPS (Node.js)

```bash
# on the server (Node 20+)
git clone <repo> devi-hardware && cd devi-hardware
npm ci
cp .env.example .env.production   # fill in values
npm run build
npm install -g pm2
pm2 start npm --name devi-hardware -- start
pm2 save && pm2 startup
```

Put Nginx (or Caddy) in front as a reverse proxy to `http://127.0.0.1:3000` and enable HTTPS (e.g. Let's Encrypt / Certbot):

```nginx
server {
  server_name your-domain.com www.your-domain.com;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

### Option C — Other hosts

Netlify, Render, Railway, AWS Amplify and Hostinger's Node.js hosting all support Next.js. The `/api/enquiry` route needs a Node.js runtime, so pure static hosting (`next export`) is not used.

---

## Pre-launch checklist

- [ ] `NEXT_PUBLIC_SITE_URL` set to the live domain
- [ ] Email (SMTP) variables set and a test enquiry received
- [ ] WhatsApp Cloud API set up (template approved) and a test notification received
- [ ] Street address + Google Maps embed added when confirmed
- [ ] Own product/warehouse photos added (optional but recommended)
- [ ] Brand logo permissions confirmed before adding official logos
- [ ] Test the floating WhatsApp button on a phone and a computer
- [ ] Submit the sitemap in Google Search Console

## Image credits

Product images in `public/images/products` were created for this site (no brand artwork). Background photographs are from [Pexels](https://www.pexels.com) and used under the [Pexels License](https://www.pexels.com/license/) (free for commercial use, no attribution required). Brand names are trademarks of their respective owners.
