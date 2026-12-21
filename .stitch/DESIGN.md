---
name: Aizhiwei Editorial BBQ
colors:
  background: '#ede0ca'
  on-background: '#1c1b19'
  surface: '#ede0ca'
  surface-dim: '#dfcfba'
  surface-bright: '#f2e5cd'
  surface-container-lowest: '#f6ecda'
  surface-container-low: '#efe3ce'
  surface-container: '#e6d7be'
  surface-container-high: '#dfcfba'
  surface-container-highest: '#d4c2a8'
  on-surface: '#1c1b19'
  on-surface-variant: '#5c5349'
  inverse-surface: '#1c1b19'
  inverse-on-surface: '#ede0ca'
  outline: '#857b70'
  outline-variant: '#cbbba4'
  primary: '#a12d1d'
  on-primary: '#ede0ca'
  primary-container: '#852416'
  on-primary-container: '#f5e8d3'
  secondary: '#1c1b19'
  on-secondary: '#ede0ca'
  secondary-container: '#2e2c29'
  on-secondary-container: '#ede0ca'
  tertiary: '#9fa8ae'
  on-tertiary: '#1c1b19'
  error: '#b42318'
  on-error: '#fff8f0'
typography:
  display-lg:
    fontFamily: Bricolage Grotesque, Noto Sans TC
    fontSize: 96px
    fontWeight: '700'
    lineHeight: 0.92
    letterSpacing: -0.05em
  headline-lg:
    fontFamily: Bricolage Grotesque, Noto Sans TC
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 1.02
    letterSpacing: -0.04em
  headline-md:
    fontFamily: Bricolage Grotesque, Noto Sans TC
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 1.15
    letterSpacing: -0.025em
  body-base:
    fontFamily: Noto Sans TC
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 1.7
    letterSpacing: 0.01em
  label-mono:
    fontFamily: IBM Plex Mono, Noto Sans TC
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 1.4
    letterSpacing: 0.12em
rounded:
  none: 0px
  DEFAULT: 0px
  pill: 999px
  full: 9999px
spacing:
  unit: 8px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 40px
---

# Design System: Aizhiwei Editorial BBQ

## 1. Visual Theme & Atmosphere
An editorial, high-contrast culinary brand system for Aizhiwei All-You-Can-Eat BBQ in Yilan, Taiwan. The interface feels like a tactile print monograph paired with warm charcoal hospitality: alternating warm sesame-paper canvases with deep ember-charcoal bands and culminating in a full-bleed terracotta-chili footer. Generous negative space, razor-sharp 1px structural hairlines, and asymmetric 12-column grids create effortless authority without drop shadows or decorative clutter.

## 2. Color Palette & Roles
- **Warm Sesame Paper (`#EDE0CA`)** — Primary light canvas and typography on dark surfaces.
- **Translucent Paper (`#F2E5CD`)** — Sticky header backdrop with subtle blur.
- **Deep Paper (`#DFCFBA`)** — Subtle hover states and image framing fallback.
- **Charcoal Ink (`#1C1B19`)** — Primary text, dark full-bleed sections, and solid pill CTA buttons. Pure black (`#000000`) is forbidden.
- **Soft Charcoal (`#2E2C29`)** — Hover surfaces and subtle borders inside dark sections.
- **Gochujang Terracotta (`#A12D1D`)** — Single brand accent for display highlights, tilted editorial stamp, active indicators, focus outlines, and full-bleed footer surface.
- **Muted Umber (`#5C5349`)** — Secondary body copy and captions on light paper.
- **Brushed Steel (`#9FA8AE`)** — Technical monospace labels and secondary metadata on dark charcoal.

## 3. Typography Rules
- **Display & Headings**: `Bricolage Grotesque` paired with `Noto Sans TC` (`600–700`), tight tracking (`-0.04em` to `-0.05em`), fluid `clamp()` sizing, and two-tone emphasis (Charcoal + Gochujang Terracotta).
- **Body Copy**: `Noto Sans TC` (`16px`, `line-height: 1.7`, max `65ch` measure) for calm editorial readability.
- **Technical Metadata**: `IBM Plex Mono` (`10px–12px`, uppercase, wide letter-spacing `0.10em–0.14em`) for utility strips, section eyebrows, index numbers (`01`–`04`), and tags.
- **Forbidden Fonts**: `Inter` and generic system serifs.

## 4. Component Stylings
- **Buttons**: Pill-shaped (`999px`) solid Charcoal or Paper CTAs with crisp directional arrows (`↘`, `↗`), subtle `-1px` tactile press, minimum `44px` tap height, zero outer glow.
- **Media & Cards**: Sharp `0px` rectangular photography with `1px` top hairline metadata bars instead of boxed shadows. Only the Hero grill centerpiece uses an organic oval (`48%`) crop accompanied by a tilted circular Gochujang stamp.
- **Navigation**: Dark charcoal 32px top utility strip above a 76px sticky blurred paper bar; collapses cleanly to a full-screen mobile drawer below `800px`.
- **Accordions**: Full-width hairline-divided rows on deep charcoal with `+` rotating `45deg` into Gochujang Terracotta when expanded.

## 5. Layout Principles & Anti-Patterns
- **Asymmetric Rhythm**: 12-column hero and story splits, staggered 2-column offset editorial grid for menu highlights (varying aspect ratios, vertical offsets), and `5fr 7fr` sticky-media splits for pricing and store visit sections.
- **Strict Mobile Collapse**: All multi-column grids collapse cleanly to single-column below `800px` with zero horizontal scroll and `min-h-[100dvh]` full-height framing.
- **Banned Patterns**: No emojis, no drop-shadow cards, no 3-column equal card rows, no purple/neon gradients, no fabricated prices or fake statistics, no "scroll to explore" filler text.

## 6. Design System Notes for Stitch Generation
Use an editorial high-contrast culinary layout with Warm Sesame Paper (`#EDE0CA`), Charcoal Ink (`#1C1B19`), and Gochujang Terracotta (`#A12D1D`) accents. Rely on 1px hairlines, sharp rectangular food photography, monospace numbered eyebrows (`01`–`04`), asymmetric 12-column grids, pill CTAs, and a full-bleed terracotta red footer.
