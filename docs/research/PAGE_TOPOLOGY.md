# Page Topology — electrorefriclima.com

Desktop page height: **7320px** @ 1440x900. Platform: **WordPress + Divi v4.27.6**. Language: `es`.

## Sections (top → bottom)

| # | Name | Top (px) | Height | Background | Interaction |
|---|------|----------|--------|------------|-------------|
| 0 | **NavBar** (sticky dark translucent) | 0 | 40 | rgba(1,0,35,0.62) | static (hover on dropdowns) |
| 1 | **Hero** — brushed metal bg, logo + headline + phone CTA | 0 | 1095 | brushed silver image + SVG divider bottom | static |
| 2 | **Services Intro** — 3 icon cards (Climatización / Refrigeración / Electrodomésticos) | 1102 | 538 | white | hover scale/shadow on cards |
| 3 | **Testimonials** — 3 review blocks + Google badge + "Déjanos tu reseña" CTA | 1641 | 910 | white + decorative border image | static |
| 4 | **Blue Banner** — welcome + DESDE 2010 strapline | 2551 | 370 | #8BD4EF cyan | static |
| 5 | **Features** — 4 icon cards (Confianza / Excelencia / Garantía / Cobertura) | 2921 | 294 | #F2F7F8 | hover states |
| 6 | **Big Services Gallery** — "¿QUÉ te ofrecemos? soluciones" with grid of team/work photos + pagination Anterior 1234 Siguiente | 3240 | 483 | white | pagination click |
| 7 | **Dark Gallery Band** — dark gallery row | 3723 | 550 | #3A3A3A | static |
| 8 | **Blog Section** — grid of 10 post cards | 4273 | 2436 | white | hover |
| 9 | **Footer Top** — service info + phone + legal links over dark-tinted image | 6709 | 406 | dark image overlay | static |
| 10 | **Footer Brand Row** — logo, mail, subsidy banner | 7115 | 128 | white | static |
| 11 | **Copyright Bar** — final strip | 7242 | 78 | #88D4EF | static |

## Global layout
- Container max-width: Divi's standard `.et_pb_row` is ~1080-1200px wide, centered.
- Vertical scroll container: the root html/body, native scroll (no Lenis/Locomotive detected).
- Floating widgets: Spanish flag bottom-left (gtranslate), WhatsApp button bottom-right (visible in screenshot).

## Overall interaction model
Largely **static** Divi page. Notable behaviors:
- Nav bar stays fixed/top with semi-transparent dark bg
- Hover states on all service cards and blog cards
- Blog pagination is click-based (prev/next + number buttons)
- Dropdown menus "Servicios ▾" and "Legal ▾" on hover
- No scroll-triggered animations beyond Divi's default fade-up
