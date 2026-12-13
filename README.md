# DNC Care · clickable demo

A prototype of DNC Care, the home-nursing booking platform for Daffodil Nursing College.
Everything uses sample data. Nothing is sent or stored outside the visitor's browser.

## Landing page
- Hero, trust strip, how it works, services, safety, pricing, carer sign-up, FAQ, demo call to action

## Sprint 2
- Nurse side: job offer with masked address, selfie check, arrival PIN, shift timer, check-ins with duress PIN, missed check-in escalation, hold-to-trigger SOS with countdown, leave-safely flow, care log that reaches the family
- Real OpenStreetMap map (Leaflet) with zoom buttons on the shift status screen

## Sprint 1
- App shell: DNC logo | DNC Care, Bangla/English toggle, demo menu, guide bar, policy pages, continue-or-start-over prompt
- Family side: Smart Match sample requests, 4-step booking, review, matching with filters
  (area, RN-only medical tasks, same-gender choice, night-shift rule), ৳30/month membership to see and book carers,
  carer profile, simulated KYC, prescription gate, checkout with payment choice and
  cancellation policy, booking PIN, live shift status

## Files
```
index.html        every screen, as sections
css/styles.css    all styling
js/i18n.js        all text, English and Bangla ({placeholders} for names and numbers)
js/data.js        prices, carers, areas, sample requests
js/app.js         the Alpine.js component: routing, matching, pricing, saving
CNAME             care.dnc.edu.bd
```
The logo and carer photos are bundled in assets/.
Carers without a photo show initials.

## Run locally
Open `index.html` directly, or run `npx serve` in this folder.

## Deploy
1. Copy these files into the root of the `Daffodil-Care` repo (replacing the old `index.html`) and push.
2. Repo Settings → Pages: custom domain `care.dnc.edu.bd`.
3. cPanel Zone Editor: CNAME record `care` → `daffodiluttara.github.io`.
4. When the certificate is ready, tick Enforce HTTPS.

## Editing text and prices
- Wording: `js/i18n.js` (same keys in `en` and `bn`)
- Prices and fees: `js/data.js` → `prices`
- Carers: `js/data.js` → `carers`
