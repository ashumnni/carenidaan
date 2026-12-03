# Carenidaan.ai (CareOS) Website

Static multi-page website for **Carenidaan.ai / CareOS** built with zero runtime framework dependencies in **English**, **हिन्दी (Hindi)**, and **Hinglish** (20 routes × 3 languages + `404.html` = 61 pages).

## Project Structure

- `src/config.js` — Site URL, contact emails, social links, Cal.com slug, Plausible domain, and backend endpoint (`submitUrl`).
- `src/i18n/{en,hi,hinglish}.js` — Complete translations for all pages, forms, interactive walkthrough, roles, and blog posts.
- `src/layout.js`, `src/pages.js`, `src/lib.js` — Accessible HTML templates, SVG logo/leaves, Schema.org JSON-LD (`Organization`, `JobPosting`, `FAQPage`, `BlogPosting`), Open Graph & `hreflang` meta tags.
- `assets/css/site.css` — Design tokens (palette CSS variables, light + dark theme), Sora & DM Sans + Noto Sans Devanagari typography, responsive mobile-first styles, and `prefers-reduced-motion` animations.
- `assets/js/site.js` — Theme switcher, language persistence, mobile drawer, interactive 4-step "How CareOS works" controller, FAQ search, Careers team filter, lazy Cal.com embed loader, form validation/submission, and cookie/Plausible consent.
- `supabase/` — `schema.sql` and Edge Function (`functions/submit/index.ts`) for waitlist, partner inquiries, contact messages, newsletter signups, and career applications with private resume upload + Resend confirmation emails.
- `integrations/google-apps-script-waitlist.gs` — Optional Google Apps Script webhook to save waitlist signups into Google Sheets.
- `scripts/` — `gen-assets.js`, `build.js`, `serve.js`, `check.js`.

## Commands

```bash
# 1. Regenerate PNG/ICO brand assets (optional, already committed in assets/img/)
node scripts/gen-assets.js

# 2. Build the production static site into dist/
npm run build

# 3. Run automated HTML, SEO, placeholder, link, and asset checks
npm run check

# 4. Preview locally at http://127.0.0.1:4173
npm run serve
```

## Connecting Real Booking & Forms

1. **Booking (Cal.com in IST)**:
   - Create a 30-minute event in Cal.com, open **Advanced**, enable **Lock timezone on booking page**, and select **Asia/Kolkata**.
   - Set `calLink` in `src/config.js` (e.g. `'carenidaan/intro-call'`).
2. **Forms & Resume Uploads (Supabase)**:
   - Run `supabase/schema.sql` in the Supabase SQL Editor.
   - Create a **private** Storage bucket named `resumes`.
   - Deploy `supabase/functions/submit/index.ts` and set `RESEND_API_KEY` + `MAIL_FROM` secrets if you want automated confirmation / auto-reply emails.
   - Paste the Edge Function URL into `submitUrl` in `src/config.js` and rebuild.
3. **Waitlist-only Google Sheet (optional)**:
   - Follow instructions at the top of `integrations/google-apps-script-waitlist.gs` if you want to capture waitlist signups in a Google Sheet instead of Supabase.
4. **Deployment**:
   - Upload `dist/` to **Cloudflare Pages** or **Netlify** (`dist/_headers` configures strict CSP, security headers, and immutable caching), or deploy directly to **Vercel** (uses root `vercel.json` and `npm run build`).
