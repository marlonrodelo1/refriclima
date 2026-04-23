# Design Tokens — electrorefriclima.com

## Color palette (extracted from computed styles)

| Token | Value | Usage |
|---|---|---|
| `--brand-cyan` | `#88D4EF` / `rgb(136, 212, 239)` | Primary brand color — copyright bar, blue banner, accents |
| `--brand-cyan-soft` | `rgb(139, 212, 239)` | Soft variant (DESDE 2010 banner) |
| `--brand-red` | text red on hero "SERVICIO ESPECIALIZADO PARA LA MARCA" | Primary CTA highlight |
| `--nav-overlay` | `rgba(1, 0, 35, 0.62)` | Top nav translucent overlay |
| `--dark-band` | `#3A3A3A` | Dark gallery section |
| `--bg-soft` | `#F2F7F8` | Features section light background |
| `--text-dark` | near black | Body text |
| `--white` | `#FFFFFF` | Cards, main background |

## Typography

Site uses several font families stacked; primary headings use custom **Dexperdy** (proprietary). We substitute with close Google Fonts equivalents:

| Original | Substitute | Purpose |
|---|---|---|
| Dexperdy extrabold/bold/medium | **Outfit** (700/800/500) | Headings (brand-style condensed) |
| Outfit | **Outfit** (native) | Body UI / nav |
| Roboto Flex | **Roboto Flex** | Utility text |
| Bree Serif | **Bree Serif** | Quote / decorative serif |
| Allura, handwriting | **Allura** | Handwritten decorative ("soluciones") |

All sourced via `next/font/google`.

## Spacing scale
Divi default 0 / 4 / 8 / 16 / 24 / 32 / 48 / 64 / 80px — mirror with Tailwind.

## Radius
- Cards: 8px (`rounded-lg`)
- Buttons: 6px
- Pills (service icons circle): full

## Shadows
- Card lift on hover: `0 8px 24px rgba(0,0,0,0.08)`
- Default section dividers use wavy SVG (extracted as inline SVG on Blue Banner top & Footer top)

## Breakpoints
- Desktop ≥1024
- Tablet 768–1023 (stacks some columns)
- Mobile <768 (single column, simpler nav — hamburger)
