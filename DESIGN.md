# DESIGN.md — We Decor Events Editorial Ivory System

<!-- impeccable:design-schema 1 -->

## Brand Palette

- **Ivory ground (`--lux-bg`):** `#FBF7EF` — page ground for all routes.
- **White surface (`--lux-surface`):** `#FFFFFF` — `.lux-double-frame`, `.lux-editorial-card`, `.lux-section-alt`, and form inputs (`.lux-input`).
- **Warm ivory elevated surface (`--lux-elevated`):** `#F4EFE4` — `.lux-surface`, `.lux-panel`, `.lux-accordion`, pricing category jump pills, and portfolio/gallery bands.
- **Charcoal primary ink (`--lux-ivory`):** `#23262B` (`14.2:1` on `#FBF7EF`, `13.24:1` on `#F4EFE4`) — headlines, body emphasis, primary CTA fill, and ink brand lockups (`public/brand/logo-ink-navbar.png`, `public/brand/logo-ink-horizontal.png`).
- **Deep Gold (`--lux-gold` / `--lux-gold-deep`):** `#81632C` (`5.23:1` on `#FBF7EF`, `4.88:1` on `#F4EFE4`) and `#6E5424` (`7.10:1` on `#FFFFFF`) — eyebrows, uppercase descriptors, small labels, prices, and focus indicators on light surfaces.
- **Bright Gold (`--lux-gold-bright`):** `#E4B652` — **frames, hairline dividers, and text over charcoal/dark photo scrims only** (never small text on ivory).
- **Slate secondary / muted ink (`--lux-secondary` / `--lux-text-muted`):** `#666A6E` (`5.10:1` on `#FBF7EF`, `4.75:1` on `#F4EFE4`) — secondary copy, navigation links, metadata, placeholders.
- **WhatsApp CTA emerald:** `#1A5C38` with `#FBF7EF` ink (`8.14:1` contrast, hover `#14482B`) — primary conversion CTA on heroes, `/contact`, `/pricing`, and mobile sticky bars.
- **Error ink (`--lux-error`):** `#8F2D24` (`7.1:1` on `#FFFFFF`, `6.7:1` on `#FBF7EF`) — validation alerts and `aria-invalid="true"` input borders.

## Typography

- **Display (`font-display`):** `Marcellus` (`400`) via `next/font/google` (`--font-marcellus`) — wordmark, `<h1>`–`<h3>`, prices, and display lockups.
- **Body & UI (`font-sans`):** `Jost` (`300`, `400`, `500`) via `next/font/google` (`--font-jost`) — body copy, navigation, buttons, form controls, uppercase eyebrows (`.lux-eyebrow`, no italics).
- **Inputs:** Always `>= 16px` (`text-base`) on `<768px` viewports to prevent iOS Safari focus-zoom; `15px` (`md:text-[0.9375rem]`) on desktop.

## Layout, Craft & Conversion Rules

- **Flat editorial framing:** Crisp `0px`–`4px` corner radius everywhere (`rounded-[4px]`). No pill buttons, no radial glow blobs, no heavy blurred drop shadows, and no gradient button fills.
- **WhatsApp-first CTA hierarchy:** **WhatsApp** (`.lux-btn-whatsapp`) is the primary lead CTA across hero, mobile sticky bar (paired alongside one-tap `Call now` `tel:+918880544452`), `/pricing`, and `/contact`, supported by the 30-second `/contact` enquiry form and `"What happens next"` reassurance panel (no advance-money terms).
- **Photography & Overlays:** Text rendered over photography uses `.lux-hero-content` / `.lux-on-photo` (`#FBF7EF` ink, `#E4B652` eyebrows/hover links) over a charcoal scrim (`.lux-hero-scrim` / `.lux-overlay-gradient`), with `.lux-hero-root` enforcing `min-height: max(56.25vw, 39rem)` on tablet/desktop and navbar top padding so headlines never clip behind the fixed header.
- **Touch targets & Accessibility:** All interactive buttons and mobile links meet `>= 44×44px` hit areas, `>= 3:1` non-text border/focus-ring contrast (WCAG 1.4.11), `z-[110]` skip link above the fixed header, focus traps on mobile nav & gallery lightbox, and light-themed Turnstile captcha (`theme: 'light'`).
- **SEO & Copy Separation:** Visual updates live in theme tokens and components; never alter route slugs, schema JSON-LD, meta tags, verified Google counts (`lib/local-seo/constants.ts`), or phone numbers (`+91 8880544452` / `+91 9591232166`) without explicit verification.
