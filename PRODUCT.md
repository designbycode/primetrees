# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Trade specifiers and bulk buyers — landscape architects, landscaping contractors, property developers, and municipalities sourcing specimen-scale trees for commercial, residential estate, and civic projects across the Western Cape and nationally.
- **Secondary:** Private/estate homeowners purchasing mature specimen trees directly from the nursery.

## Product Purpose

Prime Trees exists to let trade buyers and private clients browse specimen-scale tree inventory, check live stock availability by container size (100L to 2000L), and assemble a trade quote request or arrange a nursery visit at Mistico Equestrian Centre in Paarl.

Success means a specifier or contractor can quickly verify species suitability and current availability, build an accurate quote list without public unit pricing, and submit an enquiry or download an availability schedule.

## Positioning

- **Uniform specimen scale (100L–2000L):** Producing and supplying uniform shade, ornamental, indigenous, and exotic trees ready for immediate project specification.
- **Live availability + trade quote workflow:** Real-time availability list paired with a persistent quote basket drawer and PDF export.
- **Dedicated flatbed & crane-offload logistics:** Direct delivery across Cape Town, Paarl, Stellenbosch, the Western Cape, and bulk national projects.
- **Established Paarl nursery & SALI accreditation:** Operating since 2014 at Mistico Equestrian Centre, R312, Suid-Agter-Paarl Rd, Paarl, as a member of the South African Landscaping Institute (SALI).

## Operating Context

- **Tree Catalogue (`/trees`, `/trees/{slug}`):** Filterable species catalogue covering shade, ornamental, indigenous, and exotic trees with container sizes from 100L to 2000L.
- **Availability List (`/availability-list`):** Structured inventory table with export capability (`jspdf` / `jspdf-autotable`) for trade specifiers and site managers.
- **Trade Quote Basket (`useQuoteBasket`):** Slide-over quote drawer accessible across pages for compiling species/size quantities and submitting trade quote requests.
- **Nursery Visits & Delivery (`/visit`):** Location map, operating hours (Monday to Friday, 08:00–17:00; closed weekends), and delivery region details.

## Capabilities and Constraints

- **Quote-request pricing only:** No public unit prices are displayed on the site; all pricing is handled via trade quote enquiries.
- **Factual accuracy:** Preserve all existing factual copy, contact details (`021 300 5883`, `bruce@primetrees.co.za`), Mistico Equestrian Centre address, operating hours, and SALI accreditation.
- **Existing stack:** Laravel (PHP 8.4) + Inertia v3 + React 19 + Tailwind CSS v4.

## Brand Commitments

- **Name:** Prime Trees (Est. 2014).
- **Voice:** Grounded, knowledgeable, trade-credible, and practical.
- **Assets:** SALI membership badge (`public/images/nursery/sali-badge.png`) and nursery/species photography under `public/images/nursery/`.

## Evidence on Hand

- **SALI Accreditation:** `public/images/nursery/sali-badge.png`
- **Client Testimonials (`/testimonials`):** Real client photography and testimonials (`testimonial-alan-dawson.jpg`, `testimonial-paarman.jpg`, `testimonial-peninsula.jpg`, `testimonial-ross-mcgill.jpg`, `testimonial-vip-gardens.jpg`).
- **Nursery & Category Imagery:** `public/images/nursery/hero-nursery.jpg`, `cat-deciduous.jpg`, `cat-evergreen.jpg`, `cat-exotic.jpg`, `cat-flowering.jpg`, `cat-indigenous.jpg`, and botanical background/frame assets.
- **Do not fabricate:** Never invent unit prices, stock counts, customer quotes, or delivery guarantees beyond what is in the database or confirmed copy.

## Product Principles

1. **Trade-first clarity:** Make species specs, container sizes (100L–2000L), and stock status effortless to scan and filter.
2. **Frictionless quote assembly:** Keep adding trees to the quote basket and exporting availability lists fast and reliable across all routes.
3. **Grounded horticultural authority:** Let real nursery photography, SALI membership, and documented client projects carry trust without marketing hype.
4. **Preserve factual truth:** Never alter verified contact details, operating hours, or pricing-by-quote policy without explicit approval.

## Accessibility & Inclusion

- Target **WCAG AA** compliance across catalogue filters, the availability table, navigation, and the trade quote drawer (keyboard navigation, contrast, semantic landmarks, and focus states).
