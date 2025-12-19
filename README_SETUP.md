# Empire Stump Co. Website (Build + Launch Guide)

This is a **ready-to-deploy** website for **Empire Stump Co.** (black + gold, built for conversions).

## 1) Quick deploy (easiest): Netlify
1. Create a free Netlify account.
2. Drag-and-drop the whole folder into Netlify **OR** connect a GitHub repo.
3. Set your domain (example: `empirestumpco.com`).

## 2) Make the Quote Form text you instantly + store leads
This site is wired for an external form endpoint.

### Option A (best): Formspree + Zapier/Make + Google Sheets + SMS
1. Create Formspree form and copy your endpoint URL.
2. In **`index.html`** and **`pages/request-quote.html`**, replace:
   - `FORM_ENDPOINT_PLACEHOLDER` with your Formspree URL.
3. In Zapier or Make:
   - Trigger: **New Formspree submission**
   - Actions:
     - **Create row** in Google Sheets (lead catalog)
     - **Send SMS** to your phone via Twilio (or your preferred SMS action)

### Option B (simple): Google Forms
- Build a Google Form, embed it on the Request Quote page, and turn on email notifications.
- Leads are automatically stored in Google Sheets.

> If you tell me which option you want, I can tailor the exact wiring/fields.

## 3) Update the domain in robots + sitemap
- `robots.txt`: replace `https://example.com/` with your real domain
- `sitemap.xml`: replace all `https://example.com` entries

## 4) Add your Google Reviews
- Create a Google Business Profile (if you don't already).
- Once you have reviews, you can:
  - Paste 6–12 best reviews into `pages/reviews.html`
  - Or embed a widget from a reviews provider

## 5) Stock photos (legal + fast)
The hero images currently hot-link Wikimedia/Unsplash placeholders. Replace these with:
- Your own before/after photos (best)
- Or downloadable images from Unsplash/Wikimedia Commons

## 6) Tracking (highly recommended)
Add:
- Google Analytics
- Google Ads conversion tracking
- Meta Pixel (optional)

## 7) Editing copy
All copy is plain HTML—open files and change text.

---

### Contact info used
- Phone: **518-888-4198**
- Brand: **Empire Stump Co.**
- Service area: Capital Region + Schoharie + Saratoga
