# Vaakora website

A static, mobile-first website for a Hyderabad dubbing, localization and AI-content studio. It has no build step or package dependencies. Open `index.html` locally or deploy the folder to a static host.

## File map

```text
vaakora/
├── index.html                 Home page and interactive brief scoper
├── styles.css                 Design tokens, responsive layout, motion and dark mode
├── content.js                 Shared copy, language strings and Supabase/contact settings
├── app.js                     Navigation, page rendering and interaction logic
├── backend.js                 Browser Supabase client and inquiry form submissions
├── supabase/
│   └── schema.sql             Inquiry table, constraints, insert-only grants and RLS policy
├── robots.txt
├── sitemap.xml                Uses a reserved .example domain; replace before launch
├── 404.html
└── pages/
    ├── dubbing.html
    ├── localization.html
    ├── ugc-ai.html
    ├── microdrama.html
    ├── industries.html
    ├── samples.html
    ├── how-we-work.html
    ├── partners.html
    ├── faq.html
    ├── about.html
    ├── contact.html
    ├── supporting-services.html
    ├── privacy.html
    └── terms.html
```

## Design system

- **Palette:** pine `#172E2B`, warm paper `#F4F0E6`, coral `#E66D50`, saffron `#E8C661`, soft sage `#D8E1D6`.
- **Type:** DM Sans for interface copy, Playfair Display for editorial headlines, DM Mono for labels, plus Noto Sans Indian-script families.
- **Spacing:** 4px base rhythm; section padding scales from 70px on small screens to 145px on wide screens; content max-width 1240px.
- **Motion:** short state transitions, a slow decorative waveform and episode-step indicator. Motion is disabled or shortened when `prefers-reduced-motion` is on.
- **Themes:** warm light palette by default; follows the visitor’s OS dark-mode preference.
- **Responsive:** compact nav, stacked content, and sticky quote/WhatsApp bar below 820px; layouts remain usable from 360px.

## Interactions

- Hero language chips update the headline, greeting and subtitle treatment. Language availability is explicitly marked for confirmation.
- Sample room toggles original/dubbed labels, language, workflow, transcript and play/pause visual state. It is a demo shell; it does not include audio or video files.
- Translation comparison is draggable; human/AI dial changes the accompanying copy.
- Language explorer and role-based paths are keyboard-operable button groups.
- Four-step project scoper builds a service-mix summary without showing a price.
- Contact and quote forms save to `public.inquiries` through the Supabase JavaScript CDN client, preserve entries on errors, and show confirmation after a successful insert.
- The browser uses only the Supabase publishable key. RLS permits anonymous inserts that pass validation; anonymous reads, updates and deletes are denied.
- Consent notice uses local storage only for dismissing the notice. No advertising cookies are set.

## Replace before launch

1. In `content.js`, replace the configured Supabase URL and publishable key if the project changes. The publishable key is intended for browser use; never put a secret or service-role key in this site. Add the WhatsApp number, contact email and phone.
2. Confirm the business address, response-time promise, language availability and service capacity.
3. Have each native-language headline, greeting, subtitle and sample line reviewed by a fluent editor. The current script strings are draft copy.
4. Replace `[Sample audio]`, `[Sample video]` and the illustrated player with approved, rights-cleared media; add captions and transcript for every sample.
5. Add approved client logos, testimonials and certifications only after permission and details are verified.
6. Replace the `.example` domain in `sitemap.xml`, then update the sitemap URL in `robots.txt`, page canonical/OG URL details and Organization JSON-LD.
7. Confirm Vaakora’s legal name, email, phone, address and privacy contact. Replace and review the privacy and terms placeholders before collecting briefs.
8. Confirm the rights for scripts, voices, likenesses, music and AI-generated work. Voice cloning should proceed only with documented rights and permission.

## Creative rationale

The page behaves like a listening room: the visitor moves between voice, subtitle and language rather than scrolling past generic studio imagery. The drawn portrait frame, waveforms and subtitle rails make sound the visual identity without relying on stock photography. Three service pillars get equal visual weight; the human-plus-AI section speaks plainly about trade-offs and permission. The scoper helps a visitor form a useful brief before contact, while placeholders keep unverified claims out of the studio’s story.

## Recommended next improvements

- Add an Edge Function or another server-side intake layer if you need stricter rate limiting, spam controls, or pre-insert notifications.
- Record approved human/AI/hybrid comparisons with a transcript, credits and rights documentation.
- Get native-language review, then publish real sample sets and approved customer proof.
- Confirm the brand domain and business contact details; deploy the sitemap, Search Console and analytics only with an appropriate privacy notice.
- Run keyboard, screen-reader and mobile-device reviews with the final media and copy.
