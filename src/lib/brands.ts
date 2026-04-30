export type Brand = {
  slug: string;
  name: string;
  image: string;
  excerpt: string;
};

export const brands: Brand[] = [
  {
    slug: "servicio-tecnico-grundig-tenerife-reparacion-e-instalacion-de-electrodomesticos-2",
    name: "Grundig",
    image: "/images/images-3.png",
    excerpt:
      "Servicio Técnico Grundig Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Grundig Tenerife especializado en…",
  },
  {
    slug: "servicio-tecnico-firstline-tenerife-reparacion-e-instalacion-de-electrodomesticos",
    name: "Firstline",
    image: "/images/servicio-tecnico-firstline-madrid-400x177.png",
    excerpt:
      "Servicio Técnico Firstline Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Firstline Tenerife…",
  },
  {
    slug: "servicio-tecnico-delonghi-tenerife-reparacion-e-instalacion-de-electrodomesticos-2",
    name: "DeLonghi",
    image: "/images/servicio-tecnico-delonghi-madrid-400x177.png",
    excerpt:
      "Servicio Técnico Delonghi Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Delonghi Tenerife especializado…",
  },
  {
    slug: "servicio-tecnico-cointra-tenerife-reparacion-e-instalacion-de-electrodomesticos",
    name: "Cointra",
    image: "/images/es-guias-cointra-calentadores-825x293.png-400x250.webp",
    excerpt:
      "Servicio Técnico Cointra Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Cointra Tenerife especializado en…",
  },
  {
    slug: "servicio-tecnico-general-electric-tenerife-reparacion-e-instalacion-de-electrodomesticos",
    name: "General Electric",
    image:
      "/images/servicio-tecnico-general-electric-tenerife-535x160-1-400x160.jpg",
    excerpt:
      "Servicio Técnico General Electric Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico General Electric…",
  },
  {
    slug: "servicio-tecnico-dyson-tenerife-reparacion-e-instalacion-de-electrodomesticos-2",
    name: "Dyson",
    image: "/images/images-1.png",
    excerpt:
      "Servicio Técnico Dyson Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Dyson Tenerife especializado en la…",
  },
  {
    slug: "servicio-tecnico-daitsu-tenerife-reparacion-e-instalacion-de-electrodomesticos",
    name: "daitsu",
    image: "/images/daitsu-400x250.png",
    excerpt:
      "Servicio Técnico daitsu Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico daitsu Tenerife especializado en…",
  },
  {
    slug: "servicio-tecnico-fujitsu-tenerife-reparacion-e-instalacion-de-electrodomesticos-2",
    name: "Fujitsu",
    image: "/images/images-2.png",
    excerpt:
      "Servicio Técnico Fujitsu Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Fujitsu Tenerife especializado en…",
  },
  {
    slug: "servicio-tecnico-denver-tenerife-reparacion-e-instalacion-de-electrodomesticos",
    name: "DENVER",
    image: "/images/SER_TEC-400x250.jpg",
    excerpt:
      "Servicio Técnico Denver Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Denver Tenerife especializado en…",
  },
  {
    slug: "servicio-tecnico-daikin-tenerife-reparacion-e-instalacion-de-electrodomesticos-2",
    name: "Daikin",
    image: "/images/af2ef6a0e2c9c528b09655df79f3b312_XL-400x250.jpg",
    excerpt:
      "Servicio Técnico Daikin Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Daikin Tenerife especializado en…",
  },
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}
