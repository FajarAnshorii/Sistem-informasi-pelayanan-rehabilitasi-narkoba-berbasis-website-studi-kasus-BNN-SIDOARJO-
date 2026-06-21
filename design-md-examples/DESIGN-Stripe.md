# Design System — Stripi-Inspired

## Overview

This design system is inspired by Stripi's design language — a financial-infrastructure brand built on a deep navy ink, an electric indigo primary, and a recurring atmospheric gradient mesh that occupies the upper third of nearly every marketing page.

### Key Characteristics

- Gradient-mesh backdrop on every marketing hero — cream/orange/lavender/indigo/ruby horizontally washed across the upper third of the page.
- Single-indigo CTA hierarchy: filled pill is the only filled button on marketing surfaces.
- Thin weight (weight 300) display tier with negative tracking from -1.4px to -0.2px.
- Tabular-figure body type (tnum) for any cell containing money or numerics.
- Pill-shaped buttons (9999px border-radius) with tight 8px 16px padding.
- Cream-band feature cards introduce a warm interlude between blue/white sections.

---

## Colors

### Brand & Accent

| Name | Hex Code | Role |
|------|----------|------|
| Primary | #533afd | Brand's signature CTA color |
| Primary Deep | #4434d4 | Deeper indigo, gradient mid-stops |
| Primary Press | #2e2b8c | Pressed-state lift of primary |
| Primary Soft | #665efd | Lighter indigo for accents |
| Brand Dark 900 | #1c1e54 | Deep navy for featured tiers |
| Ruby | #ea2261 | Gradient accent (never a button) |
| Magenta | #f96bee | Gradient mesh stop |

### Surface

| Name | Hex Code | Role |
|------|----------|------|
| Canvas | #ffffff | Default page background |
| Canvas Soft | #f6f9fc | Cool-tinted off-white |
| Canvas Cream | #f5e9d4 | Warm cream for feature bands |
| Hairline | #e3e8ee | 1px borders on cards and tables |

### Text

| Name | Hex Code | Role |
|------|----------|------|
| Ink | #0d253f | Default body text (deep navy, never pure black) |
| Ink Secondary | #273951 | Secondary text on white |
| Ink Mute | #64748d | Helper text, captions |
| On Primary | #ffffff | Text on indigo/dark-navy |

---

## Typography

### Font Family
- **Primary**: Inter (Google Fonts) at weight 300-400
- **Monospace**: SF Mono or Menlo for code/numbers

### Hierarchy

| Token | Size | Weight | Letter Spacing | Use |
|-------|------|--------|----------------|-----|
| display-xxl | 56px | 300 | -1.4px | Hero headline |
| display-xl | 48px | 300 | -0.96px | Section opener |
| display-lg | 32px | 300 | -0.64px | Card title |
| heading-lg | 22px | 300 | -0.22px | Pricing tier name |
| body-lg | 16px | 300 | 0 | Marketing body lead |
| body-md | 15px | 300 | 0 | Default UI body |
| button-md | 16px | 400 | 0 | Pill button label |
| caption | 13px | 400 | -0.39px | Helper, table labels |

---

## Spacing

| Token | Value | Use |
|-------|-------|-----|
| xs | 4px | Fine work |
| sm | 8px | Default |
| md | 12px | Forms, compact |
| lg | 16px | Standard |
| xl | 24px | Section |
| xxl | 32px | Cards |
| huge | 64px | Large section gaps |

---

## Border Radius

| Token | Value | Use |
|-------|-------|-----|
| xs | 4px | Hairline tags |
| sm | 6px | Form inputs |
| lg | 12px | Pricing cards, feature cards |
| pill | 9999px | All buttons, tag pills |

---

## Components

### Buttons

#### button-primary-pill
- Background: #533afd (Primary)
- Text: #ffffff (white)
- Padding: 8px 16px
- Border Radius: 9999px (pill)

#### button-secondary
- Background: #ffffff (Canvas)
- Text: #533afd (Primary)
- Border: 1px solid #533afd
- Padding: 8px 16px
- Border Radius: 9999px

### Cards

#### card-feature-light
- Background: #ffffff
- Border Radius: 12px
- Padding: 32px

#### card-pricing-featured
- Background: #1c1e54 (Brand Dark)
- Text: #ffffff
- Border Radius: 12px
- Padding: 32px

#### card-cream-band
- Background: #f5e9d4 (Cream)
- Border Radius: 12px
- Padding: 32px

---

## Layout

- Marketing pages center in ~1200px container
- Gradient mesh extends edge-to-edge above container
- Section padding: 64–96px on marketing surfaces
- Pricing collapses 4-up → 2-up → 1-up at 1024 / 768 breakpoints

---

## Do's and Don'ts

### Do
- Reserve Primary color for filled CTAs and inline link emphasis
- Apply the gradient mesh to every marketing hero
- Render display tiers at weight 300 with negative letter-spacing
- Use pill-shaped buttons (9999px radius)

### Don't
- Don't bump display weight above 300
- Don't use indigo as body-text color
- Don't shrink button padding below 8px 16px
- Don't replace the pill shape with rounded-rectangles for buttons
