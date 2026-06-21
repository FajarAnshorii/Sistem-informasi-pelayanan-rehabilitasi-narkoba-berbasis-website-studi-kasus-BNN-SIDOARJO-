# Design System — Vercel-Inspired

## Overview

A stark black-and-white system with multi-color mesh gradient decoration. This developer-platform brand aesthetic features near-white canvas backgrounds, ink-near-black primary (#171717), and a multi-stop mesh gradient (cyan/blue/magenta/amber) used at hero scale only.

### Key Characteristics
- **Gradient mesh** on marketing heroes — cyan/blue/magenta/amber mesh, used sparingly at hero scale only.
- **Stark contrast** — near-white canvas (#ffffff, #f4f4f4) against ink-near-black (#171717).
- **Aggressive negative letter-spacing** on headlines (-2.4px to -0.6px).
- **Sentence-case, period-terminated headlines.**
- **100px pill shape** for marketing CTAs, 6px for nav buttons.
- No shadows. No surface elevation. Depth through mesh gradient only.
- Dense information hierarchy with tight spacing.

---

## Colors

### Brand & Accent

| Name | Hex Code | Role |
|------|----------|------|
| Primary | #171717 | Primary text, CTA backgrounds |
| Primary Hover | #404040 | Hovered primary states |
| Primary Soft | #6b6b6b | Secondary text on light |

### Gradient

| Name | Description | Role |
|------|-------------|------|
| Mesh Gradient | Cyan → Blue → Magenta → Amber | Hero decoration only |

### Surface

| Name | Hex Code | Role |
|------|----------|------|
| Canvas | #ffffff | Default page background |
| Surface | #f4f4f4 | Secondary backgrounds |
| Overlay | #e5e5e5 | Subtle dividers |

### Text

| Name | Hex Code | Role |
|------|----------|------|
| Ink | #171717 | Primary text |
| Ink Secondary | #666666 | Secondary text |
| Ink Tertiary | #999999 | Muted text, captions |
| Inverse | #ffffff | Text on dark backgrounds |

---

## Typography

### Font Family
- **Primary Sans**: Geist or Inter
- **Monospace**: Geist Mono

### Hierarchy

| Token | Size | Weight | Letter Spacing | Use |
|-------|------|--------|----------------|-----|
| display-xxl | 80px | 600 | -2.4px | Hero headline |
| display-xl | 64px | 600 | -1.8px | Section opener |
| display-lg | 48px | 600 | -1.2px | Large headings |
| display-md | 36px | 600 | -0.9px | Medium headings |
| heading-lg | 28px | 500 | -0.6px | Card titles |
| heading-md | 20px | 500 | -0.3px | Section headings |
| body-lg | 18px | 400 | -0.2px | Lead paragraphs |
| body | 16px | 400 | 0 | Default body |
| body-sm | 14px | 400 | 0 | Small text |
| caption | 12px | 400 | 0 | Captions |

### Principles
- **Aggressive negative tracking** on display text
- **Sentence-case headlines** with period terminators
- **Tight line heights** on display (1.0-1.1)

---

## Spacing

| Token | Value | Use |
|-------|-------|-----|
| xs | 4px | Micro spacing |
| sm | 8px | Compact |
| md | 16px | Standard |
| lg | 24px | Section |
| xl | 32px | Large section |
| xxl | 48px | Extra large |
| huge | 80px | Hero spacing |

---

## Border Radius

| Token | Value | Use |
|-------|-------|-----|
| none | 0 | Sharp, squared-off edges |
| sm | 4px | Small elements |
| md | 6px | Nav buttons, inputs |
| lg | 12px | Cards |
| xl | 16px | Large cards |
| pill | 100px | Marketing CTAs |

---

## Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| 0 | Flat | Default — no shadows |
| 1 | Gradient mesh backdrop | Hero sections only |

---

## Components

### Buttons

#### button-primary-pill (Marketing CTA)
- Background: #171717
- Text: #ffffff
- Padding: 12px 32px
- Border Radius: 100px (pill)
- Font: body, weight 500

#### button-primary-nav (Nav Button)
- Background: #171717
- Text: #ffffff
- Padding: 8px 16px
- Border Radius: 6px

#### button-ghost
- Background: transparent
- Text: #171717
- Border: 1px solid #171717
- Padding: 8px 16px
- Border Radius: 6px

### Cards

#### card-default
- Background: #ffffff
- Border: 1px solid #e5e5e5
- Border Radius: 12px
- Padding: 24px

#### card-surface
- Background: #f4f4f4
- Border Radius: 12px
- Padding: 24px

#### card-dark
- Background: #171717
- Text: #ffffff
- Border Radius: 12px
- Padding: 32px

### Inputs

#### input-default
- Background: #ffffff
- Border: 1px solid #e5e5e5
- Border Radius: 6px
- Padding: 10px 14px

#### input-focused
- Border: 1px solid #171717

### Navigation

#### nav-bar
- Background: #ffffff
- Border-bottom: 1px solid #e5e5e5
- Height: 64px
- Padding: 0 24px

---

## Layout

- Max content width: 1200px
- Marketing hero height: 80px top padding
- Grid: 12-column system
- Cards: 3-up at desktop, 2-up at tablet, 1-up at mobile
- Dense information hierarchy with tight spacing

---

## Responsive Breakpoints

| Name | Width | Changes |
|------|-------|---------|
| Desktop XL | 1440px | Full layout |
| Desktop | 1024px | Default content max-width |
| Tablet | 768px | Card grid 2-up |
| Mobile | 480px | Single column |

---

## Do's and Don'ts

### Do
- Use gradient mesh on hero sections only
- Apply aggressive negative letter-spacing on display text
- Use sentence-case, period-terminated headlines
- Use pill-shaped buttons (100px radius) for marketing CTAs
- Use 6px radius for navigation buttons
- Keep design flat — no shadows or elevation

### Don't
- Don't use gradient mesh on inner pages
- Don't add shadows or surface elevation
- Don't use uppercase headlines
- Don't skip negative letter-spacing on display
- Don't mix pill and sharp corner buttons
- Don't use gradients on cards or secondary sections
