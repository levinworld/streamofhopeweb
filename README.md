# Stream of Hope Outreach Ministries, Website

A modern, professional, responsive website with a built in content dashboard.
Clean Montserrat design, your winged logo, real photos, a rotating globe, and a
WordPress style admin at `/admin`. Static HTML/CSS/JS, deploys to Netlify from GitHub.

---

## Pages
Home, About (with leadership grid), Programs, **Stream Women** (SWEA value addition),
Sponsor, SACCO, Stories, Gallery, Donate, Contact, plus a 404 page.

---

## THE ADMIN DASHBOARD (edit the site yourself)

Your site has a free, WordPress style content manager at **`https://yoursite.com/admin`**.
From there you can edit text, swap images, add or remove sponsored children and board
members, edit Stream Women products and equipment lists, manage the gallery, and change
all contact details, payment numbers, and social links, no code needed. It saves your
changes back to GitHub and Netlify rebuilds the site automatically.

### One time setup (about 5 minutes, do this once after deploying)
The dashboard uses Netlify's free "Identity" login. Turn it on once:

1. Deploy the site to Netlify first (see below).
2. In Netlify, open your site, go to **Project configuration → Identity** (or the
   **Identity** tab) and click **Enable Identity**.
3. Under **Identity → Registration**, set it to **Invite only** (so only you and people
   you invite can log in).
4. Under **Identity → Services → Git Gateway**, click **Enable Git Gateway**. This is what
   lets the dashboard save your edits back to GitHub.
5. Still under Identity, click **Invite users** and invite your own email address.
6. Check your email, click the invite link, and set a password.
7. Go to **`https://yoursite.com/admin`**, log in, and start editing.

That's it. After this, you just visit `/admin`, log in, make changes, and click Publish.

### What you can edit in the dashboard
- **Site Settings:** email, phone, WhatsApp, MTN MoMo, Airtel Money, bank details, address, map location.
- **Social Media Links:** Facebook, X, Instagram, YouTube, TikTok, LinkedIn.
- **Homepage:** hero heading, text, slideshow images, impact numbers.
- **Sponsor a Child:** add, edit, or remove children (photo, name, age, story, progress).
- **Board & Leadership:** add, edit, reorder, or remove members and their photos.
- **Stream Women:** product lines, and the "have / need" equipment lists.
- **Photo Gallery:** add or remove gallery photos.

> Changing deeper page wording (paragraphs not in the dashboard) is done by editing the
> HTML files directly on GitHub (click a file, click the pencil icon, edit, commit). The
> dashboard covers everything you asked to change most often.

---

## STEP 1, your contact & payment details (already set)
These are already filled in with the details you provided:
- Email: info@streamofhopeug.org
- Call: +256 200 930 599
- MTN MoMo: +256 775 230 868
- Airtel Money: +256 740 738 213
- WhatsApp: +256 751 997 922
- Address: Namwendwa Road, Kamuli

To change any of them later, use the dashboard (Site Settings), or edit `content/settings.json`.

---

## STEP 2, photos
Real photos are built in under `assets/img/photos/` (programs) and `assets/img/board/`
(leadership). Replace or add photos through the dashboard, or drop files into those folders
on GitHub. Keep images under about 500 KB each for fast mobile loading.

**Stream Women products:** crafts use your real craft photos. Detergents and books currently
use clean branded illustrations as placeholders (`assets/img/women/`). Replace them with real
product photos through the dashboard once you have them. Suggested free photo sources to
search: Pexels and Unsplash for "liquid soap making", "handmade soap", "exercise books",
"book binding", "African women cooperative crafts".

---


## About the photos
Sensitive photos (the computer lab, and images showing children or parents in vulnerable
circumstances) were removed from the public site. They are replaced with dignified, free-license
HD images (Unsplash, free to use). Your authentic Ufundi craft photos are kept. Replace any image
with your own through the admin dashboard whenever you like.

## STEP 3, the logo
Your winged "Dedicated to Serve" badge is used site wide, cleaned up with a transparent
background. Files in `assets/img/`: `logo-badge-160.png` (header), `logo-badge-disc-160.png`
(footer, keeps the white circle for dark backgrounds), and `favicon-16/32/180.png` for the
browser tab and phone icon.

---

## STEP 4, the rotating globe
The home and about pages show an animated globe that spins and highlights Kamuli, Busoga.
It is drawn in the browser (no internet tiles needed), so it always works.

---

## STEP 5, fundraising & donations
**Facebook / social:** Meta's nonprofit "Donate" button does not pay out to Ugandan
organizations, so use Facebook for awareness and link to your donate/sponsor pages.

**Online gateway (Flutterwave / Pesapal):** in Uganda, pure charity nonprofits are often
rejected unless they sell products or services. Best route: register the **Stream of Hope
SACCO** (a financial cooperative) as the merchant. Once approved, connect it at the block
marked `PAYMENT GATEWAY HOOK` in `assets/app.js` to switch on card checkout.

**Works now, no approval:** MTN MoMo, Airtel Money, DFCU bank transfer, and the pledge
buttons that route to WhatsApp and email.

To collect form submissions automatically, connect the contact form to a free service like
Formspree or EmailJS.

---


## Contact form email (Formspree, optional but recommended)
The contact form can email submissions straight to your inbox using Formspree (free tier).
1. Go to formspree.io, sign up (free), and create a new form. Set the email to info@streamofhopeug.org.
2. Formspree gives you a form ID that looks like "xbljkqrd".
3. In the admin dashboard, open Site Settings and paste that ID into "Formspree form ID". Save.
   (Or edit content/settings.json and set "formspree_id".)
That's it. Messages now arrive in your inbox automatically. Until you set it, the form falls back
to opening WhatsApp or email, so nothing is lost.




## Editing your site: a cleaner editor (Sveltia)
The admin now uses **Sveltia CMS** instead of Decap. It is a modern, cleaner editor that reads the
exact same content files and uses the same Netlify Identity / Git Gateway login you already set up.
Nothing about your hosting changes, there is no database, and there is no extra cost. You open
/admin exactly as before and log in the same way; the interface is simply much nicer, with real
image thumbnails, a proper media library, smooth drag to reorder, and search.

### What you can now edit
Site Settings, Social Links, Welcome Pop-up, Homepage (hero, stats, rotating areas), Sponsor a Child,
Board & Leadership, Stream Women, Photo Gallery, and now **Page Headings** too, the eyebrow, heading,
and intro paragraph at the top of every page (About, Programs, SACCO, Stories, Donate, Contact,
Sponsor, Gallery).

If the editor ever looks empty after login, confirm Git Gateway is enabled under Netlify to Identity
to Services, then hard refresh (Ctrl+Shift+R).

## What changed in this update
- **Admin dashboard reworked.** Fixed the error that stopped sections loading (it came from numeric
  fields; all values are now stored as text, which the site reads fine). Every collection now loads and
  is fully editable: Site Settings, Social Links, Welcome Pop-up, Homepage (hero, stats, rotating areas),
  Sponsor a Child, Board & Leadership, Stream Women, and Photo Gallery. The editor is pinned to a stable
  version. If a section ever looks blank, refresh once.
- **Expanding accordion** on the homepage: an auto-cycling panel that opens each area of our work with a
  photo and description. Edit its panels under Homepage, "Rotating areas panel".
- **Welcome pop-up** greets visitors once per visit with a donate / sponsor call to action. Turn it off or
  edit its text, checklist, buttons, and image under Site Settings, "Welcome Pop-up".

## Important: after you redeploy, hard-refresh
The CSS and JavaScript now load with a version tag so browsers fetch the newest version.
If you ever still see an old look after updating, hard-refresh once (Ctrl+Shift+R, or Cmd+Shift+R on Mac).

## The SACCO app showcase
The SACCO page now showcases the Stream of Hope SACCO member app: a feature list (direct deposits,
statements and receipts, loans and goals, joint projects and campaigns, marketplace, Hope Points),
a cleaned dashboard screenshot (figures blurred, taglines removed), and a "coming soon to Play Store
and App Store" section. To swap in a better screenshot later, replace
assets/img/sacco/sacco-dashboard.jpg (keep the same name).

## DEPLOYING, GitHub → Netlify → your custom domain

### First time
1. Create a new GitHub repository (e.g. `stream-of-hope-website`).
2. Upload **all these files** to the repo, keeping the folder structure (`assets/`, `admin/`,
   `content/` must stay as folders). Drag and drop in GitHub's uploader, or push with git.
3. In Netlify: **Add new site → Import an existing project → GitHub → pick your repo.**
4. Build command: leave **empty**. Publish directory: `.` (a single dot). Click **Deploy.**
5. The site goes live at a `*.netlify.app` address within a minute.
6. **Now do the Admin Dashboard one time setup above** (Enable Identity + Git Gateway + invite yourself).

### Custom domain
7. Netlify: **Domain settings → Add a domain**, enter your domain, follow the DNS steps.
   Netlify gives you free HTTPS automatically.

### Every update after that
8. Edit in the `/admin` dashboard (easiest), or change files on GitHub. Netlify auto deploys
   within a minute.

---

## Stream Women (SWEA) summary
Registered Community Based Organisation, Kamuli District, Reg. No. KDCD/1224/11123 (Dec 2024).
Value addition arm doing crafts, detergent making, and book production. The page explains each
product line (input to finished output), activities, the equipment you have, and the equipment
and capital you need to scale, framed to attract partners and funders.

---

*Built as a static site with a free content dashboard, fast, secure, and fully yours.*
