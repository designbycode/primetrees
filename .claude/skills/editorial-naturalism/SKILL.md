---
name: editorial-naturalism
description: "Editorial Naturalism design system for trade-first businesses built on real, physical products (nurseries, timber, stone, farms, landscaping suppliers). Use when designing or styling pages, catalogues, availability tables, spec cards, or trade enquiry flows that combine a warm organic editorial look with fast, tabular buyer UX."
---

# Editorial Naturalism Design Skill

Best suited to trade-first businesses built on real, physical products: nurseries, timber, stone, farms, landscaping suppliers. It combines a premium, organic editorial look with the structure buyers need to find stock, specs, and contacts quickly.

## Principles
- **Photography leads.** Full-bleed, high-quality photos of the real product, site, and logistics carry the brand. For bulk suppliers, show scale and uniformity (rows of identical specimens, loaded trucks, wide aerial shots).
- **Calm and confident.** Generous whitespace, slow motion, and restrained ornament signal reliability and established craft, not hype.
- **Natural, earthy palette.** Warm off-white or stone backgrounds, deep forest green as the anchor, one earthy accent (clay, ochre, or bark brown). Avoid bright, generic greens as the primary color.
- **Serif for voice, sans for work.** A refined serif for headlines and pull quotes; a clean sans for body, tables, forms, and UI.
- **Function before flourish.** The primary visitor is a trade buyer. Availability, sizes, quantities, delivery, and quote requests must be reachable in one or two clicks from any page.
- **Proof up front.** Client logos, testimonials, years trading, and stock volumes appear early, as plain facts in stat blocks.
- **Structure under the softness.** A strict grid and spacing scale keep the organic look orderly. Catalogue and spec content is tabular and precise.
- **Honest imagery.** Real photos over stock. Consistent color grading, aspect ratios, and cropping across the site.

## Design Tokens

```css
:root {
  /* Surfaces */
  --nat-bg: #f6f3ec;          /* warm stone / off-white */
  --nat-surface: #ffffff;
  --nat-surface-alt: #ece7da; /* sand */
  --nat-dark: #14251c;        /* near-black green for dark sections */

  /* Brand */
  --nat-green: #1f4d36;       /* forest, primary */
  --nat-green-deep: #14342a;
  --nat-green-soft: #dfeadf;  /* tint for badges and highlights */
  --nat-accent: #b9632f;      /* clay / ochre, used sparingly */
  --nat-accent-soft: #f3dfd0;

  /* Text */
  --nat-ink: #1b1f1c;
  --nat-muted: #5d655f;
  --nat-on-dark: #f1efe6;

  /* Lines and status */
  --nat-line: #d9d3c3;
  --nat-in-stock: #2f7d4f;
  --nat-low: #b9822f;
  --nat-out: #9a3b2e;

  /* Type */
  --nat-font-display: "Fraunces", "Playfair Display", "Source Serif 4", Georgia, serif;
  --nat-font-body: "Inter", "DM Sans", system-ui, sans-serif;

  /* Scale (1.25 ratio) */
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.563rem;
  --text-2xl: 2.441rem;
  --text-hero: clamp(2.75rem, 6vw, 5.5rem);

  /* Spacing (8px base) */
  --space-1: 8px;  --space-2: 16px; --space-3: 24px;
  --space-4: 40px; --space-5: 64px; --space-6: 104px;

  /* Shape and depth */
  --radius-sm: 4px;
  --radius-md: 8px;
  --shadow-soft: 0 6px 24px rgba(20, 37, 28, 0.08);

  /* Motion */
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --duration: 400ms;
}
```

## Color Usage
- **Backgrounds:** `--nat-bg` for most pages, `--nat-surface-alt` to separate sections, `--nat-dark` for one or two high-impact bands (hero, testimonials, footer).
- **Green:** headings, primary buttons, links, active states, icons.
- **Accent:** one element per view at most (a key call to action, a stat, a badge). It should never compete with the green.
- **Status colors** appear only on stock indicators, always with a text label.
- Keep the palette to green, neutral, and one accent. Let photography supply the rest of the color.

## Typography
- **Headlines:** serif, weight 500–700, tight leading (1.05–1.2), slight negative tracking on large sizes. Sentence case, not all caps.
- **Body:** sans, 16–18px, line-height 1.6, measure 60–75 characters.
- **UI and data:** sans at 14–16px; use tabular numerals for sizes, quantities, and prices (`font-variant-numeric: tabular-nums`).
- **Eyebrows and labels:** small uppercase sans, tracked 0.08–0.14em, in muted green or accent.
- **Pull quotes:** serif italic or regular at `--text-xl`, with the attribution in small sans.

## Layout and Composition
- 12-column grid, max content width about 1200px, with full-bleed image bands that break out of the container.
- Alternate image-left and image-right sections to create rhythm, with plenty of vertical space (`--space-5` to `--space-6`).
- Hero: full-bleed photo with a dark gradient overlay for legibility, a serif headline, one sentence of supporting copy, and two actions (primary: *View availability*; secondary: *Request a quote*).
- A light asymmetric touch is welcome in the hero or one feature band (oversized headline, cropped photo, offset caption). Keep the rest on a regular grid.
- Sticky header with phone number and a persistent *Request a quote* button.

## The Trade Catalogue Layer

### Availability table
- Searchable and filterable by category, size (e.g. litres), and stock status. Filters are visible, not hidden in a menu.
- Columns: photo thumbnail, name (common and botanical), category, container size, height, caliper or stem girth, quantity available, status, action.
- Sticky header row, zebra or hairline rows, tabular numerals, sortable columns.
- A prominent *Download availability list* action (PDF or CSV) with the last-updated date shown.
- On mobile, collapse rows into stacked cards with the same fields and a clear primary action.

```css
.cat-table { width: 100%; border-collapse: collapse; font-size: var(--text-sm); }
.cat-table th { text-align: left; font-weight: 600; color: var(--nat-muted);
  border-bottom: 2px solid var(--nat-green); padding: 12px 16px; position: sticky; top: 0; background: var(--nat-bg); }
.cat-table td { padding: 14px 16px; border-bottom: 1px solid var(--nat-line); font-variant-numeric: tabular-nums; }
.cat-table tr:hover td { background: var(--nat-green-soft); }
```

### Spec card
Photo on top (consistent 4:3 ratio), serif name, botanical name in muted italic sans, a compact spec list (size, height, caliper, quantity), status badge, and a *Request quote* button. Cards sit on a regular grid with equal heights.

### Trade enquiry flow
Short form: name, company, role (landscape architect, contractor, developer, municipality, school, public), tree species and quantity, delivery area, timeline, phone, and email. Show response-time expectations beside the submit button. Add a *Quote basket* so buyers can collect several species into one enquiry.

### Proof blocks
- Stat band: years trading, hectares, trees in stock, delivery coverage. Large serif numerals with small sans labels.
- Testimonial: photo or logo, name, company, and a short quote. Prefer specifics (reliability, uniformity, on-time delivery) over generic praise.
- Client logo strip in monochrome green or grey.

### Logistics and delivery
A plain, scannable section covering delivery regions, truck types, lead times, and nursery visit details, with a map and opening hours.

## Components

### Buttons
```css
.btn { font: 600 1rem/1 var(--nat-font-body); padding: 14px 28px; border-radius: var(--radius-sm);
  border: 1px solid transparent; cursor: pointer; transition: background var(--duration) var(--ease), color var(--duration) var(--ease); }
.btn--primary { background: var(--nat-green); color: var(--nat-on-dark); }
.btn--primary:hover { background: var(--nat-green-deep); }
.btn--secondary { background: transparent; color: var(--nat-green); border-color: var(--nat-green); }
.btn--secondary:hover { background: var(--nat-green-soft); }
.btn:focus-visible { outline: 3px solid var(--nat-accent); outline-offset: 3px; }
```

### Badges
Small pill with tinted background and dark text, plus an icon or label (*In stock*, *Limited*, *Sold out*). Never use color alone.

### Navigation
Clear top-level items (About, Trees, Availability, Delivery, Testimonials, Contact) with a persistent quote button. Mega-menu by category is acceptable if the first level stays short.

### Forms
Labels above fields, 16px inputs, 1px `--nat-line` borders, green focus ring, inline validation with specific messages, and a single clear submit action.

### Footer
Dark green band with address, phone, hours, delivery regions, social links, and a compact enquiry prompt. Keep legal links small but visible.

## Imagery
- Hero and section photos: real, large (at least 1920px wide), consistent warm grading, and no heavy filters.
- Product photos: neutral background or in-situ rows, same aspect ratio and lighting where possible.
- Show scale: include a person, a truck, or a building for reference.
- Use `srcset`, `sizes`, and modern formats (WebP or AVIF) with descriptive `alt` text. Lazy-load below the fold.
- Icons: simple monoline, 1.5–2px stroke, rounded caps, in green.

## Motion
- Subtle: slow fades and 12–24px upward reveals on scroll, with 400–600ms durations and `--ease`.
- Gentle parallax on hero imagery only, at a small ratio, and disabled on mobile.
- Hover states: slight image zoom (1.03) on cards, color shifts on buttons and links.
- Never animate data tables or filters in a way that delays use.
```css
@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
}
```

## Accessibility
- Text contrast at least 4.5:1 (3:1 for large text and UI components). Verify green on sand and white text over photos; use gradient overlays to guarantee legibility.
- Don't use the accent color for small body text.
- Convey stock status with text and icon as well as color.
- Keep a visible focus ring on every interactive element, including table rows with actions and filters.
- Tables use proper `<th scope>`, captions, and keyboard-accessible sorting and filtering.
- Touch targets at least 44x44px; filters and quote buttons reachable on mobile.
- All meaningful images have specific `alt` text (species, size, setting); decorative images use empty `alt`.
- Forms: associated labels, error messages tied to fields, and no placeholder-only labels.

## Performance
- Photography is heavy: serve responsive images, compress aggressively, and set explicit dimensions to avoid layout shift.
- Preload the hero image and the display font; use `font-display: swap`.
- Paginate or virtualize long availability lists and keep filters client-side where possible.
- Aim for a fast first view on mobile data connections.

## Do
- Lead with real photography and make availability reachable in one click.
- Keep green, neutral, and a single accent; let photos bring color.
- Show proof (clients, years, volumes) early.
- Make the trade enquiry short and specific to buyer roles.
- Keep tables and specs precise, scannable, and mobile-friendly.

## Don't
- Don't use stock-photo clichés or generic leaf icons in place of real product photos.
- Don't use bright neon or lime greens as the primary brand color.
- Don't hide pricing, availability, or contact details behind multiple steps.
- Don't use playful or trendy effects (clay, glass, neon, heavy gradients) that undermine trust.
- Don't let decorative motion or parallax slow down the catalogue.
- Don't use all-caps serif headlines or long runs of tracked uppercase text.

## Checklist
- [ ] Hero uses a real, high-quality photo with legible overlay text and two clear actions
- [ ] Palette is forest green, warm neutral, and one earthy accent
- [ ] Serif headlines with sans body and tabular numerals in data
- [ ] Availability table is searchable, filterable, sortable, and downloadable, with a last-updated date
- [ ] Spec cards and tables show size, quantity, and status consistently
- [ ] Quote request is available from the header and every catalogue item
- [ ] Stats, logos, and testimonials appear above the fold or early in the page
- [ ] Stock status is communicated with text and icon, not color alone
- [ ] Contrast, focus states, and touch targets meet WCAG AA
- [ ] Images are responsive, compressed, and have meaningful alt text
- [ ] Motion is subtle and respects reduced-motion preferences
