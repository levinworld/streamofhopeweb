STREAM OF HOPE OUTREACH MINISTRIES — WEBSITE (v2)
==================================================
A modern, responsive, multi-page NGO website. Friendly rounded type
(Quicksand), royal-blue brand panels over warm photography — matched to
your own About page style. Pure HTML/CSS/JS, no WordPress, no build step.
Open index.html, or upload the whole folder to any web host.

PAGES
  index.html    Home (hero slider, stats, service areas, SACCO, stories)
  about.html    Story, mission/values, leadership, milestones
  programs.html All service areas incl. Agriculture & Climate + SACCO
  sponsor.html  Browse & sponsor: individual children + every program area
  sacco.html    Dedicated Stream of Hope SACCO page
  stories.html  Beneficiary stories
  gallery.html  Photo gallery
  donate.html   Give via MoMo / Airtel / Bank (+ gateway "coming soon")
  contact.html  Contact form -> WhatsApp/email

====================================================================
STEP 1 — SET YOUR CONTACT & PAYMENT DETAILS (do this first, one place)
====================================================================
Open assets/app.js. At the very top is a block called "window.SOH".
Fill in your real values:
  email     : your organization email
  whatsapp  : your WhatsApp number, international format, digits only
              (e.g. Uganda 0771234567 -> "256771234567")
  momo      : your MTN MoMo line + registered name
  airtel    : your Airtel Money line + registered name
  bankName / bankAcct : already set to your DFCU details — edit if needed
These automatically appear across every page (donate, contact, footer,
sponsor pop-ups). No need to edit each page.

====================================================================
STEP 2 — ADD YOUR PHOTOS
====================================================================
The site currently uses warm Ugandan-style illustrated placeholders in
assets/img/ (each named for what it shows). To go live with real photos,
just REPLACE the files in assets/img/ keeping the SAME file names, e.g.
overwrite hero-children.svg with hero-children.jpg AND update the
extension in the pages (Find "assets/img/hero-children.svg" -> ".jpg").
Tip: if you save your photo with the exact same name+extension (.svg),
no HTML edit is needed — but real photos are usually .jpg/.png, so a
quick find-and-replace of the extension is the clean way.

Key images to replace first:
  hero-children / hero-community / hero-classroom  (homepage slider)
  child-1 ... child-6   (children on the Sponsor page — use real photos
                         of children available for sponsorship)
  agriculture, sacco, story-*, team, outreach

====================================================================
STEP 3 — FUNDING & DONATIONS (important, please read)
====================================================================
FACEBOOK / SOCIAL FUNDRAISING:
Meta's built-in nonprofit "Donate" button pays out only to nonprofits
based in the US, UK, Canada, or Australia — NOT Uganda. So use Facebook
for AWARENESS: post strong story-driven updates that link to your own
donate/sponsor pages. That is the realistic, effective approach.

ONLINE PAYMENT GATEWAY (Flutterwave / Pesapal / DPO):
In Uganda, pure-charity nonprofits are often REJECTED by these gateways
unless they sell products/services. Your best route: register the
STREAM OF HOPE SACCO (a financial cooperative, not pure charity) as the
merchant — it is far more likely to be approved, because it transacts
with members. Once approved, connect it at the block marked
"PAYMENT GATEWAY HOOK" in assets/app.js to switch on the "Card & Online
Checkout" method on the donate page.

WORKS RIGHT NOW (no approval needed):
  - MTN MoMo & Airtel Money (shown on donate page)
  - DFCU bank transfer (for diaspora/international)
  - The donate & sponsor buttons prepare a pledge and send it to you via
    WhatsApp or email, so no donor is ever lost while you set up a gateway.

====================================================================
STEP 4 — RECEIVING FORM / PLEDGE SUBMISSIONS AUTOMATICALLY (optional)
====================================================================
Right now forms open WhatsApp/email pre-filled (reliable, zero setup).
To also collect them in a dashboard/inbox automatically, connect the
forms to a free service like Formspree or EmailJS (no server needed).

CONTENT NOTE
All text was taken from your existing site and the About-page screenshot
you shared. Please review every page. The SACCO page, Sponsor page, and
Agriculture & Climate area are new — adjust wording, amounts, and the
sample children's names/details to match real cases.
