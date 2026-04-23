# Behaviors & Interactions

## Scroll sweep
- Page uses native scroll. **No Lenis / Locomotive detected.**
- Header (first `et_pb_section_0`, height 40px, bg rgba(1,0,35,0.62)) is part of the Divi global header template. Stays visible on scroll.
- No scroll-triggered transforms on the hero or other sections (Divi static by default).

## Click sweep
- Nav items "Servicios" and "Legal" have chevron-down → these are hover dropdowns (Divi theme).
- Blog pagination: "Anterior" / "1 2 3 4" / "Siguiente" — standard prev/next click pagination loading `?paged=N`.
- WhatsApp floating button (bottom-right green round button) → opens wa.me link.
- Spanish flag (bottom-left) → gtranslate language switcher.
- Search icon in nav → opens search form.

## Hover sweep
- Service intro cards: light scale + shadow lift on hover.
- Blog post cards: image zoom and shadow lift on hover.
- Nav links: underline-slide / color change.

## Responsive sweep (estimated Divi defaults)
- **1440px (desktop):** 3-column service cards, 3-col testimonials, 4-col features, 4-col blog grid.
- **768px (tablet):** Services stack to 2+1, testimonials to 2+1, features to 2x2, blog to 2-col.
- **390px (mobile):** Everything stacks to single column, nav collapses to hamburger, WhatsApp button remains fixed.

## Animations
- Divi's subtle fade-in on section enter (imperceptible, skip cloning).
- Card hover transitions: `transition: all 0.3s ease`.

## Interaction model per section
All sections are **static** in terms of clone-relevant behavior. The only dynamic piece is:
- Blog pagination (static link-based — skip for clone demo, link to #).
- Dropdown menu on nav items (hover reveal).
