# IEI Varanasi Local Centre — Static Website

A plain HTML / CSS / vanilla-JS website for the Varanasi Local Centre of
**The Institution of Engineers (India)**. No frameworks, no build step —
upload the whole `iei-varanasi/` folder to any static host as-is.

## Folder structure

```
iei-varanasi/
├── index.html                 Home (hero slider, announcements, cards)
├── about.html                 About the Centre
├── office-bearers.html        Office Bearers
├── membership.html            Membership
├── events.html                Events & Activities
├── technical-divisions.html   Technical Divisions
├── gallery.html               Gallery (lightbox)
├── contact.html               Contact (Google Map + Formspree form)
├── css/style.css              Single shared stylesheet
├── js/main.js                 Single shared script
└── images/                    SVG placeholder images (swap these)
```

## How to view

Just double-click `index.html`, or upload the folder to any host
(GitHub Pages, Netlify, cPanel, etc.). Everything is relative-pathed.

## What you need to swap out (all placeholders are clearly marked)

Placeholders are flagged three ways so they are easy to find:

- `class="ph"` — dashed gold outline around placeholder text.
- `class="ph-note"` — small yellow "Placeholder …" badges.
- HTML comments beginning with `PLACEHOLDER` / `dummy`.

### 1. Contact form (Formspree)
In **contact.html**, find the form and replace the endpoint:

```html
<form data-contact-form action="https://formspree.io/f/your-form-id" method="POST">
```

Swap `your-form-id` for your real Formspree ID (e.g. `xkgwabcd`).
Until you do, the form stays in **demo mode** and shows a notice instead
of sending. Once set, submissions send via AJAX (no page reload).

### 2. Google Map
In **contact.html**, the map is centred on BHU, Varanasi and needs no API
key. To pin the exact NCC Building spot: Google Maps → search location →
**Share → Embed a map** → copy the `<iframe>` and replace the `src`.

### 3. Images
Everything in `images/` is a generated SVG placeholder. Replace with real
files, keeping the same filenames — or update the `src` in the HTML:
- `logo.svg` — Centre / IEI logo
- `hero1–3.svg` — homepage slider backgrounds
- `card1–6.svg` — event / section images
- `gallery1–8.svg` — gallery photos
- `person1–8.svg` — office-bearer photos
- `page-band.svg` — interior page-header background

### 4. Text content
- Contact details (email, phone, PIN, office hours) are **dummy values**.
- Office bearers' names, designations and photos are **dummy**.
- Membership grades/fees, events and stats figures are **placeholders**.
- Announcement ticker items are in `index.html` (edit the `<span>`s;
  the list is duplicated once for a seamless scroll — keep both copies
  in sync).

The one confirmed detail supplied — **NCC Building, BHU, Varanasi** — is
already used in the footer and contact page.

## Features
- Deep navy + gold theme (one stylesheet, CSS variables at the top).
- Sticky top nav with hover dropdowns; collapses to a hamburger + slide-in
  drawer under 768px (dropdowns become tap accordions).
- Auto-playing hero slider (arrows, dots, pause-on-hover, keyboard-safe).
- Scrolling announcements strip (pauses on hover; respects
  `prefers-reduced-motion`).
- Responsive card / table / profile layouts, mobile-first.
- Gallery lightbox with arrow-key navigation.
- Accessible: ARIA labels, keyboard support, semantic markup.

## Browser support
Modern evergreen browsers (Chrome, Edge, Firefox, Safari). No polyfills
required.
