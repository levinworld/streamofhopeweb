# Stream of Hope Outreach Ministries — Website

A modern, professional, responsive website for Stream of Hope Outreach Ministries.
Clean Montserrat typography and airy layout inspired by thewaterproject.org, carrying
Stream of Hope's royal-blue + sun-ochre identity. Pure static HTML/CSS/JS — no build step,
no WordPress. Deploys straight to Netlify from GitHub.

---

## Pages
| File | Purpose |
|------|---------|
| `index.html` | Home — hero slider, stats, service areas, **rolling zoom-to-location map**, stories |
| `about.html` | Story, mission/values, **Board of Directors grid**, milestones, map |
| `programs.html` | All service areas incl. Agriculture & Climate and the SACCO |
| `sponsor.html` | Browse & sponsor: individual children + every program area (click-through detail pop-ups) |
| `sacco.html` | Dedicated Stream of Hope SACCO page |
| `stories.html` | Beneficiary stories |
| `gallery.html` | Photo gallery |
| `donate.html` | Give via MoMo / Airtel / Bank (+ gateway "coming soon") |
| `contact.html` | Contact form → WhatsApp/email |
| `404.html` | Friendly not-found page |

Supporting files: `netlify.toml` (caching + security headers), `robots.txt`, `sitemap.xml`.

---

## STEP 1 — Set your contact & payment details (do this first)
Open **`assets/app.js`**. At the very top is a `window.SOH` block. Fill in your real values:

```js
window.SOH = {
  email: "info@streamofhopeministries.org", // your real email
  whatsapp: "256700000000",   // WhatsApp, international format, digits only
                              // (0771234567 → "256771234567")
  momo:   "MTN MoMo: 07XX XXX XXX (Stream of Hope)",
  airtel: "Airtel Money: 07XX XXX XXX (Stream of Hope)",
  bankName: "DFCU Bank",
  bankAcct: "USD A/C 02410011842477 · Swift DFCUUGKA",
  lat: 0.9470, lng: 33.1200, place: "Kamuli, Busoga — Uganda" // map pin
};
```
These values appear automatically across every page (donate, contact, footer, sponsor pop-ups,
and the map pin). Update them in this one place only.

---

## STEP 2 — Photos
Your real photos are already built in, optimised to web-HD, under `assets/img/photos/`
(field/program photos) and `assets/img/board/` (leadership portraits).

To add or replace a photo: drop a `.jpg` into the right folder. To swap one that's already used,
overwrite it keeping the **same file name** — the site updates automatically. Keep images under
~500 KB each for fast loading on mobile (resize to ~1600 px wide max).

**Dignity note:** the public pages use the positive, hopeful photos (skills, smiles, the computer
lab, families). The more distressing field photos were intentionally left out of the public site.

---

## STEP 3 — The new logo
A fresh modern logo was designed for you in your brand colours (water-drop + rising sun):
- `assets/img/logo-lockup.svg` — full logo on light backgrounds (used in the header)
- `assets/img/logo-lockup-white.svg` — full logo on dark backgrounds (footer)
- `assets/img/logo-icon.svg` / `logo-icon-blue.svg` — icon only
- `assets/img/favicon.svg` + `favicon-16/32.png`, `apple-touch-icon.png` — browser tab / phone icons

SVGs are infinitely scalable and crisp on any screen.

---

## STEP 4 — The rolling map
The home and about pages include an animated map (Leaflet) that **zooms from Africa down to
Kamuli, Busoga** when it scrolls into view, with a pin on your location. It loads map tiles from
the internet, so it appears once the site is live online (it won't render from a local file
preview without internet). Change the pin location via `lat`/`lng` in the `SOH` block (Step 1).

---

## STEP 5 — Fundraising & donations (important)
**Facebook / social:** Meta's built-in nonprofit "Donate" button pays out only to nonprofits in the
US, UK, Canada, or Australia — **not Uganda**. Use Facebook for **awareness**: post strong,
story-driven updates that link back to your donate/sponsor pages.

**Online gateway (Flutterwave / Pesapal / DPO):** in Uganda, pure-charity nonprofits are often
rejected unless they sell products/services. **Best route:** register the **Stream of Hope SACCO**
(a financial cooperative, not pure charity) as the merchant — far more likely to be approved. Once
approved, connect it at the block marked `PAYMENT GATEWAY HOOK` in `assets/app.js` to switch on the
"Card & Online Checkout" method on the donate page.

**Works right now (no approval):** MTN MoMo, Airtel Money, DFCU bank transfer, and the pledge
buttons that route to WhatsApp + email so no donor is lost.

To collect contact-form and pledge submissions automatically (in addition to WhatsApp/email),
connect the forms to a free no-backend service like **Formspree** or **EmailJS**.

---

## DEPLOYING — GitHub → Netlify → your custom domain

Since you already use GitHub + Netlify, here's the flow:

### First time
1. Create a new repository on GitHub (e.g. `stream-of-hope-website`).
2. Upload **all the files in this folder** to the repo (keep the folder structure — `assets/`
   must stay a subfolder). You can drag-and-drop them in GitHub's web uploader, or push with git.
3. In Netlify: **Add new site → Import an existing project → GitHub → pick your repo.**
4. Build settings: leave **Build command empty**, set **Publish directory** to `.` (a single dot).
   The included `netlify.toml` already sets this, so you can just accept the defaults. Click **Deploy.**
5. Your site goes live at a `*.netlify.app` URL within a minute.

### Custom domain
6. In Netlify: **Domain settings → Add a domain** → enter your domain → follow Netlify's DNS
   instructions (either point your domain's nameservers to Netlify, or add the CNAME/A records
   they show). Netlify provisions a free HTTPS certificate automatically.

### Every update after that
7. Change a file and commit/push to GitHub (or edit directly on GitHub) — Netlify **auto-deploys**
   the new version within a minute. No manual upload needed.

---

## Editing content
All text is plain HTML — open any `.html` file and edit the words between the tags.
Common edits:
- **Board members:** in `about.html`, find the `board-grid` section; each person is a `member` block.
- **Sponsor children:** in `sponsor.html`, each child/area is a `sponsor-card` button — edit the
  `data-title`, `data-desc`, `data-how`, and the visible name/age. Update these to real cases.
- **Donation amounts:** in `donate.html`, the `amt` buttons.
- **Colors/fonts:** in `assets/style.css`, the `:root` block at the top holds every colour.

---

*Built as a static site — fast, secure, free to host, and fully under your control.*
