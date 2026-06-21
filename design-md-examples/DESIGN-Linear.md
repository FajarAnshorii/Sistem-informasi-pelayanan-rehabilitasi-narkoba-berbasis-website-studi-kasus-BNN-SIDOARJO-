# Design System — Linear-Inspired

## Overview

Linear's marketing canvas is the deepest dark surface — Canvas is #010102, essentially pure black with a faint blue tint. On top sits a four-step surface ladder for cards, panels, and lifted tiles, with hairline borders.

The single chromatic accent is **Lavender-Blue** (#5e6ad2) — used on the brand mark, focus rings, and the primary CTA button.

### Key Characteristics
- **Dark-canvas marketing system** — Canvas (#010102) is near-pure black with a faint blue tint.
- **Lavender-blue brand accent** (#5e6ad2) — used scarcely on brand mark, focus, and the primary CTA.
- Four-step surface ladder (canvas → surface-1 → surface-2 → surface-3 → surface-4) carries hierarchy without shadow.
- Display tracking pulls aggressively negative (-3.0px at 80px); body holds at -0.05px.
- Cards use 12px corners with 1px hairline borders — never pill, rarely 16px.
- **Product UI screenshots** dominate the page. The marketing chrome is a dark frame for the app.
- No second chromatic color. No atmospheric gradients.

---

## Colors

### Brand & Accent

| Name | Hex Code | Role |
|------|----------|------|
| Lavender | #5e6ad2 | Primary CTA, brand mark, link emphasis |
| Lavender Hover | #828fff | Hovered state of primary CTA |
| Lavender Focus | #5e69d1 | Focus-ring tint for inputs/buttons |

### Surface

| Name | Hex Code | Role |
|------|----------|------|
| Canvas | #010102 | Page background (deepest dark) |
| Surface 1 | #0f1011 | Feature cards, pricing cards |
| Surface 2 | #141516 | Featured pricing card, hovered cards |
| Surface 3 | #18191a | Sub-nav, dropdown menus |
| Hairline | #23252a | 1px borders on cards and dividers |
| Hairline Strong | #34343a | Stronger borders |
| Inverse Canvas | #ffffff | Pure white for inverse CTAs |

### Text

| Name | Hex Code | Role |
|------|----------|------|
| Ink | #f7f8f8 | All headlines and emphasized body |
| Ink Muted | #d0d6e0 | Secondary type |
| Ink Subtle | #8a8f98 | Deselected pricing tabs, footer |
| Ink Tertiary | #62666d | Disabled, footnotes |

### Semantic

| Name | Hex Code | Role |
|------|----------|------|
| Success Green | #27a644 | Status pills, success indicators |

---

## Typography

### Font Family
- **Display**: Inter (Google Fonts) weight 500-600
- **Text**: Inter weight 400
- **Monospace**: JetBrains Mono for code snippets

### Hierarchy

| Token | Size | Weight | Letter Spacing | Use |
|-------|------|--------|----------------|-----|
| display-xl | 80px | 600 | -3.0px | Largest hero headline |
| display-lg | 56px | 600 | -1.8px | Section opener headlines |
| display-md | 40px | 600 | -1.0px | Sub-section headlines |
| headline | 28px | 600 | -0.6px | Pricing tier titles |
| card-title | 22px | 500 | -0.4px | Feature card title |
| subhead | 20px | 400 | -0.2px | Lead body, intro paragraphs |
| body-lg | 18px | 400 | -0.1px | Hero subhead, lead paragraphs |
| body | 16px | 400 | -0.05px | Default body |
| body-sm | 14px | 400 | 0 | Card body, footer columns |
| button | 14px | 500 | 0 | All button labels |
| eyebrow | 13px | 500 | +0.4px | Section eyebrow |

### Principles
- **Aggressive negative tracking on display** (-3.0px at 80px ≈ 4% of size).
- **Eyebrow uses positive tracking** (+0.4px) — contrast against the negative-tracked display.

---

## Spacing

| Token | Value | Use |
|-------|-------|-----|
| xxs | 4px | Fine work |
| xs | 8px | Default |
| sm | 12px | Compact spacing |
| md | 16px | Standard |
| lg | 24px | Section |
| xl | 32px | Large section |
| xxl | 48px | Extra large |
| section | 96px | Between major sections |

---

## Border Radius

| Token | Value | Use |
|-------|-------|-----|
| xs | 4px | Small chips, status badges |
| sm | 6px | Inline tags |
| md | 8px | All buttons, form inputs |
| lg | 12px | Pricing cards, feature cards |
| xl | 16px | Product screenshot panels |
| xxl | 24px | Oversized CTA banners (rare) |
| pill | 9999px | Pricing tab toggles, status pills |

---

## Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| 0 | No shadow, no border | Default body type, hero text |
| 1 | Surface-1 background, 1px hairline | Default cards, product panels |
| 2 | Surface-2 background | Featured pricing card, hovered cards |
| 3 | Surface-3 background | Sub-nav, dropdown menus |
| 4 | 2px Lavender Focus outline | Focused input, focused button |

---

## Components

### Buttons

#### button-primary (Lavender CTA)
- Background: #5e6ad2
- Text: #ffffff
- Padding: 8px 14px
- Border Radius: 8px (md)
- Hover: #828fff
- Pressed: #5e69d1

#### button-secondary (Charcoal)
- Background: #0f1011
- Text: #f7f8f8
- Border: 1px solid #23252a
- Padding: 8px 14px
- Border Radius: 8px

#### button-inverse (White-on-Dark)
- Background: #ffffff
- Text: #000000
- Padding: 8px 14px
- Border Radius: 8px

### Cards

#### pricing-card
- Background: #0f1011
- Border: 1px solid #23252a
- Border Radius: 12px
- Padding: 24px

#### pricing-card-featured
- Background: #141516
- Border Radius: 12px
- Padding: 24px

#### feature-card
- Background: #0f1011
- Border Radius: 12px
- Padding: 24px

#### product-screenshot-card
- Background: #0f1011
- Border Radius: 16px
- Padding: 24px

#### testimonial-card
- Background: #0f1011
- Border Radius: 12px
- Padding: 32px

#### cta-banner
- Background: #0f1011
- Border Radius: 12px
- Padding: 48px

### Inputs

#### text-input
- Background: #0f1011
- Text: #f7f8f8
- Border Radius: 8px
- Padding: 8px 12px
- Focus: 2px outline #5e69d1 at 50% opacity

---

## Layout

- Max content width: 1280px
- Card grids: 3-up at desktop, 2-up at tablet, 1-up at mobile
- Section padding: 96px between major sections
- Card interior padding: 24px on feature/pricing cards

---

## Do's and Don'ts

### Do
- Reserve Canvas (#010102) as the system's anchor surface
- Use Lavender ONLY for: brand mark, primary CTA, focus ring, link emphasis
- Use the four-step surface ladder for hierarchy
- Apply negative letter-spacing aggressively on display
- Use product UI screenshots as the protagonist of every section
- Compose CTAs as 8px corners

### Don't
- Don't ship a light-mode marketing page
- Don't use Lavender as a section background or card fill
- Don't introduce a second chromatic accent
- Don't add atmospheric gradients or spotlight cards
- Don't pill-round CTAs
- Don't use #000000 true black as the canvas
