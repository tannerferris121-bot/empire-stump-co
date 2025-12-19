# Empire Stump Co. Website (Black + Gold)

This is a fast, mobile-first marketing site for **Empire Stump Co.** (stump grinding only).

## What’s included
- High-converting homepage with above-the-fold CTA
- Quote request form (photo upload field + stump details)
- Testimonials / reviews page
- Service areas page (Capital Region + Schoharie + Saratoga)
- SEO basics (meta, LocalBusiness JSON-LD)

## 1) Deploy fast (recommended: Netlify)
1. Create a Netlify account
2. Drag & drop the **empire-stump-co-site** folder into Netlify
3. It will publish to a netlify.app URL instantly
4. Point your domain (e.g. `empirestumpco.com`) to Netlify

## 2) Make the Quote Form text you + save leads
This site is set up to use **Formspree** by default (simple, reliable).

### A) Create a Formspree form
1. Create a Formspree account
2. New Form → choose your email
3. Copy the Form Endpoint URL (looks like `https://formspree.io/f/xxxxxx`)
4. Replace the placeholder `FORM_ENDPOINT` in:
   - `index.html` (quick quote)
   - `pages/request-quote.html`
   - `pages/contact.html`

### B) Text (SMS) alerts + automatic lead log
Formspree can email you instantly, and you can **turn that into SMS + logging** using automation:

**Option 1 (best): Zapier + Twilio + Google Sheets**
- Trigger: New Formspree submission (or “New Email in Gmail” if you forward)
- Action 1: Send SMS via Twilio to **518-888-4198**
- Action 2: Create a new row in Google Sheets (your lead log)

**Option 2 (simple): Email-to-text + Google Sheets**
- Set the form notification email to your carrier’s email-to-SMS address
- Also send a copy to a Gmail inbox
- Use Zapier: “New email” → “Add row to Google Sheet”

## 3) Update your real domain in sitemap + robots
- Replace `https://example.com` in `sitemap.xml` and `robots.txt` with your real domain.

## 4) Add real photos (recommended)
You can:
- Replace `assets/hero.jpg` etc. with your own before/after photos, OR
- Use free stock photos (Unsplash) or Wikimedia Commons (check licenses).

## 5) Next upgrades (optional)
- Embed your Google Reviews widget
- Call tracking (CallRail) for ads
- Google Analytics + Meta Pixel
- Dedicated pages: Albany, Saratoga, Schenectady (better SEO)

---
Built for: Empire Stump Co. | 518-888-4198
