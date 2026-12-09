---
name: Prime Trees
description: Editorial Naturalism for a Western Cape wholesale specimen tree nursery
colors:
  canopy-forest: "#1f4d36"
  canopy-deep: "#14342a"
  canopy-soft: "#dfeadf"
  terracotta-clay: "#b9632f"
  terracotta-hover: "#9e5224"
  terracotta-soft: "#f3dfd0"
  warm-limestone: "#f6f3ec"
  surface-white: "#ffffff"
  sand-surface: "#ece7da"
  deep-loam: "#14251c"
  charcoal-ink: "#1b1f1c"
  sage-muted: "#5d655f"
  ivory-on-dark: "#f1efe6"
  sage-on-dark: "#9ec5ad"
  limestone-line: "#d9d3c3"
  in-stock: "#2f7d4f"
  in-stock-soft: "#c9ebd6"
  low-stock: "#b9822f"
  low-stock-text: "#8a5d17"
  sold-out: "#9a3b2e"
typography:
  display:
    fontFamily: "Fraunces, Playfair Display, Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.75rem, 5.5vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Fraunces, Playfair Display, Source Serif 4, Georgia, serif"
    fontSize: "2.441rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Fraunces, Playfair Display, Source Serif 4, Georgia, serif"
    fontSize: "1.563rem"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Inter, DM Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, DM Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.12em"
rounded:
  sm: "4px"
  md: "8px"
  feature: "24px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "64px"
  2xl: "104px"
components:
  button-primary:
    backgroundColor: "{colors.canopy-forest}"
    textColor: "{colors.ivory-on-dark}"
    rounded: "{rounded.sm}"
    padding: "14px 26px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.canopy-deep}"
  button-accent:
    backgroundColor: "{colors.terracotta-clay}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.sm}"
    padding: "14px 26px"
    height: "44px"
  button-accent-hover:
    backgroundColor: "{colors.terracotta-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.canopy-forest}"
    rounded: "{rounded.sm}"
    padding: "14px 26px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.canopy-soft}"
  button-on-dark:
    backgroundColor: "transparent"
    textColor: "{colors.ivory-on-dark}"
    rounded: "{rounded.sm}"
    padding: "14px 26px"
    height: "44px"
  button-on-dark-hover:
    backgroundColor: "rgba(241, 239, 230, 0.12)"
---

# Design System: Prime Trees

## Overview

**Creative North Star: "The Botanical Ledger"**

Prime Trees' visual system pairs the editorial authority of a botanical monograph with the precision of a wholesale specimen ledger. Grounded in sunlit Western Cape earth tones—warm limestone paper, deep canopy green, and terracotta clay—the interface balances generous editorial breathing room with crisp, tabular inventory clarity for landscape architects, contractors, and developers.

The design rejects sterile SaaS chrome, synthetic gradients, and glossy retail garden-centre clichés. Instead, real nursery photography, natural paper surfaces, and tactile hairline borders carry horticultural credibility, while interactive controls stay direct, scannable, and trade-ready.

**Key Characteristics:**
- Grounded, sunlit, and trade-credible palette built on warm limestone and deep forest tones
- Warm editorial restraint with generous vertical rhythm and crisp tabular inventory data
- Botanical authenticity anchored by real Paarl nursery photography and natural paper surfaces
- Tactile, trade-ready controls with 44px minimum touch targets and clear terracotta focus rings

## Colors

A natural, low-glare palette anchored by Canopy Forest green and Warm Limestone paper, punctuated sparingly by Terracotta Clay for high-priority actions and focus states.

### Primary
- **Canopy Forest** (primary): Core brand action color used for primary buttons, active table header rules, eyebrow labels, and interactive focus accents on light surfaces.
- **Canopy Deep** (primary deep): Hover state for primary actions and high-contrast text on soft green stock badges.
- **Canopy Soft** (primary tint): Subtle botanical wash used for secondary button hover states, table row hover highlights, and in-stock status pills.

### Secondary
- **Terracotta Clay** (accent): Warm mineral accent reserved for high-emphasis CTAs, keyboard focus-visible rings (3px solid with 3px offset), and active accent dividers.
- **Terracotta Hover** (accent deep): Hover state for terracotta accent buttons.
- **Terracotta Soft** (accent tint): Warm clay wash for subtle callout highlights and accent surface pairings.

### Neutral
- **Warm Limestone** (canvas): Default page background and sticky table header surface, eliminating harsh white glare outdoors or in studio light.
- **Surface White** (elevated card): Crisp paper surface for cards, popovers, dialogs, and map controls.
- **Sand Surface** (alternate surface): Secondary container fill and muted background for alternating bands and map canvas framing.
- **Deep Loam** (dark anchor): Rich botanical dark surface used for the global footer and high-contrast editorial sections.
- **Charcoal Ink** (primary text): Default body and heading text color on light surfaces.
- **Sage Muted** (secondary text): Supporting metadata, table column headers, and secondary descriptions on light surfaces.
- **Ivory On Dark** (light text on dark): Primary text and button foreground on Deep Loam surfaces.
- **Sage On Dark** (muted text on dark): Uppercase section headings and secondary labels on Deep Loam surfaces.
- **Limestone Line** (hairline border): Universal 1px divider and input/card border color across light surfaces.

### Semantic Status
- **In Stock / In Stock Soft**: Confirms healthy wholesale availability on catalogue and availability views.
- **Low Stock / Low Stock Text**: Amber warning indicator when container stock drops to 150 units or fewer.
- **Sold Out**: Muted rust-red indicator for depleted or unavailable stock lines.

### Named Rules
**The Terracotta Restraint Rule.** Terracotta Clay is reserved for primary conversion actions, key accent rules, and keyboard focus rings. Do not use it as a broad background fill.
**The Limestone Ground Rule.** Pages rest on Warm Limestone rather than pure white; reserve Surface White for distinct cards, overlays, and interactive controls.

## Typography

**Display Font:** Fraunces (with Playfair Display, Source Serif 4, Georgia, serif fallback)
**Body Font:** Inter (with DM Sans, system-ui, sans-serif fallback)

**Character:** Fraunces brings organic, optical-size serif warmth suited to botanical specimen names and editorial headlines, while Inter provides neutral, high-legibility clarity for species specs, container volumes, and trade tables.

### Hierarchy
- **Display** (600, clamp(2.75rem, 5.5vw, 4.75rem), line-height 1.08, -0.02em tracking): Hero headlines and primary landing statements.
- **Headline** (600, 2.441rem, line-height 1.15, -0.015em tracking): Major section headings and page titles.
- **Title** (600, 1.563rem, line-height 1.25): Feature card titles, drawer headers, and sub-section headings.
- **Body** (400, 1rem, line-height 1.6): Narrative paragraphs and product descriptions, constrained to comfortable reading measures (65–75ch).
- **Label** (600, 0.75rem, line-height 1.2, 0.12em tracking, uppercase): Section eyebrows, footer directory headings, and status/metadata tags.

### Named Rules
**The Tabular Ledger Rule.** All container sizes (100L–2000L), quantities, phone numbers, operating hours, and availability table cells must use tabular numerals (`font-variant-numeric: tabular-nums`) so columns align vertically.

## Layout

Content sits inside a centered container (`max-w-350` / 1400px) with responsive horizontal gutters (`16px` mobile, `24px` tablet, `32px` desktop). Sections follow a deliberate six-step spacing scale (`8px`, `16px`, `24px`, `40px`, `64px`, `104px`) that separates editorial storytelling bands from dense trade tools.

On catalogue and availability views, sticky table headers remain anchored to the viewport top against the Warm Limestone canvas, allowing specifiers to scan long species lists without losing column context.

## Elevation & Depth

Surfaces rely on tonal layering by default: Warm Limestone canvas, Sand Surface bands, and Surface White cards separated by crisp 1px Limestone Line borders. Shadows are never decorative; a single soft ambient shadow is reserved exclusively for floating overlays, map controls, and popovers.

### Shadow Vocabulary
- **Soft Ambient** (`box-shadow: 0 6px 24px rgba(20, 37, 28, 0.08)`): Applied to floating map controls, Leaflet popups, and elevated overlay surfaces.

### Named Rules
**The Tonal Layering Rule.** Cards and sections establish hierarchy through surface contrast and 1px hairline borders at rest, never drop shadows.

## Shapes

The system favors crisp, architectural corners: **4px** (`sm`) for buttons, status badges, and map controls; **8px** (`md`) for standard cards, inputs, and map popups; and **24px** (`feature`) exclusively for large animated bento showcase cards. Borders are 1px solid Limestone Line on light surfaces and low-opacity ivory hairlines on Deep Loam.

## Components

Controls are tactile and trade-ready: crisp 4px–8px corners, generous 44px minimum touch targets, clear 3px terracotta focus rings, and tabular numerals throughout.

### Buttons
- **Shape:** Crisp, slightly softened corners (4px radius), minimum height 44px, internal padding 14px vertical by 26px horizontal.
- **Primary:** Canopy Forest fill with Ivory On Dark text; shifts to Canopy Deep on hover.
- **Accent:** Terracotta Clay fill with white text; shifts to darker clay on hover.
- **Secondary:** Transparent fill with Canopy Forest text and 1px Canopy Forest border; fills with Canopy Soft on hover.
- **On-Dark:** Transparent fill with Ivory On Dark text and 45% opacity ivory border; fills with 12% ivory tint and solid ivory border on hover.
- **Focus:** 3px solid Terracotta Clay outline with 3px offset across all variants.

### Stock Status Badges
- **Style:** Compact 4px-radius inline pills (`12px` medium text, `4px 10px` padding) pairing a 14px Lucide status icon with concise status text.
- **States:**
  - *In stock* (>150 units): Canopy Soft background with Canopy Deep text and green check icon.
  - *Limited* (1–150 units): Soft amber tint with deep amber text and warning triangle icon.
  - *Sold out* (0 or unavailable): Soft rust tint with rust-red text and circle-x icon.

### Trade Catalogue Table
- **Style:** Full-width separated-border table with sticky Warm Limestone headers underlined by a 2px inset Canopy Forest rule (`12px 16px` cell padding).
- **Rows:** 1px Limestone Line bottom border, `14px 16px` padding, tabular numerals, and Canopy Soft row highlight on hover.

### Inputs & Drawers
- **Style:** 1px Limestone Line stroke on Surface White with 8px radius (`md`), paired with slide-over quote basket drawer patterns for trade enquiry assembly.

## Do's and Don'ts

### Do:
- **Do** use tabular numerals on all container volumes, stock counts, phone numbers, and opening hours.
- **Do** pair every interactive button and control with at least a 44px hit target and the 3px terracotta focus-visible ring.
- **Do** keep typography grounded in Fraunces for display/headings and Inter for body/tables/labels.
- **Do** respect `prefers-reduced-motion: reduce` by disabling transitions, animations, and smooth scrolling.

### Don't:
- **Don't** display public unit prices anywhere; pricing is strictly handled via the trade quote workflow.
- **Don't** use pure `#ffffff` as the main page background; anchor pages on Warm Limestone (`#f6f3ec`).
- **Don't** apply drop shadows to static cards or tables; use tonal surface shifts and 1px Limestone Line borders instead.
- **Don't** replace real nursery photography or SALI/testimonial assets with generic stock or synthetic illustrations.
