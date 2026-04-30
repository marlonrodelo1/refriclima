import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/content";

const posts: BlogPost[] = [
  {
    title:
      "Servicio Técnico Grundig Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico Grundig Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Grundig Tenerife especializado en...",
    image: "/images/images-3.png",
    href: "/#contactar",
  },
  {
    title:
      "Servicio Técnico Firstline Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico Firstline Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Firstline Tenerife...",
    image: "/images/servicio-tecnico-firstline-madrid-400x177.png",
    href: "/#contactar",
  },
  {
    title:
      "Servicio Técnico DeLonghi Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico Delonghi Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Delonghi Tenerife especializado...",
    image: "/images/servicio-tecnico-delonghi-madrid-400x177.png",
    href: "/#contactar",
  },
  {
    title:
      "Servicio Técnico Cointra Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico Cointra Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Cointra Tenerife especializado en...",
    image: "/images/es-guias-cointra-calentadores-825x293.png-400x250.webp",
    href: "/#contactar",
  },
  {
    title:
      "Servicio Técnico General Electric Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico General Electric Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico General Electric ...",
    image:
      "/images/servicio-tecnico-general-electric-tenerife-535x160-1-400x160.jpg",
    href: "/#contactar",
  },
  {
    title:
      "Servicio Técnico Dyson Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico Dyson Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Dyson Tenerife especializado en la...",
    image: "/images/images-1.png",
    href: "/#contactar",
  },
  {
    title:
      "Servicio Técnico daitsu Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico daitsu Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico daitsu Tenerife especializado en...",
    image: "/images/daitsu-400x250.png",
    href: "/#contactar",
  },
  {
    title:
      "Servicio Técnico Fujitsu Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico Fujitsu Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Fujitsu Tenerife especializado en...",
    image: "/images/images-2.png",
    href: "/#contactar",
  },
  {
    title:
      "Servicio Técnico DENVER Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico Denver Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Denver Tenerife especializado en...",
    image: "/images/SER_TEC-400x250.jpg",
    href: "/#contactar",
  },
  {
    title:
      "Servicio Técnico Daikin Tenerife – Reparación e Instalación de Electrodomésticos",
    date: "28 Ago 2025",
    excerpt:
      "Servicio Técnico Daikin Tenerife — Profesionalidad y confianza. En Electrorefriclima ofrecemos un Servicio Técnico Daikin Tenerife especializado en...",
    image: "/images/af2ef6a0e2c9c528b09655df79f3b312_XL-400x250.jpg",
    href: "/#contactar",
  },
];

export function BlogSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1180px] px-4">
        <div className="text-center">
          <p className="text-[22px] font-medium text-neutral-700">
            Explora en nuestro blog ideas y soluciones pensadas para ti.
          </p>
          <p
            className="mt-2 text-[54px] leading-none text-[#88d4ef]"
            style={{ fontFamily: "var(--font-allura)" }}
          >
            blog
          </p>
          <p className="mt-3 text-[16px] font-bold uppercase tracking-wide text-neutral-800">
            ELECTROREFRICLIMA
          </p>
          <p className="mx-auto mt-2 max-w-[720px] text-[13px] text-neutral-500">
            Reparación de Electrodomésticos, climatización y refrigeración en
            Tenerife, transporte gratis y garantía de 1 año
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="hover-lift group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.06)] ring-1 ring-black/5 cursor-pointer"
            >
              <div className="img-zoom relative aspect-[16/10] bg-neutral-100">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width:1280px) 22vw, (min-width:768px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-3 text-[15px] font-bold leading-snug text-neutral-900 group-hover:text-[#0a0a3a]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[12px] uppercase tracking-wide text-[#88d4ef]">
                  {p.date}
                </p>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-neutral-600">
                  {p.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/#contactar"
            className="inline-flex items-center rounded-md border-2 border-[#88d4ef] px-5 py-2 text-sm uppercase tracking-wide text-neutral-700 transition-colors hover:bg-[#88d4ef] hover:text-[#0a0a3a]"
          >
            « Entradas más antiguas
          </Link>
        </div>
      </div>
    </section>
  );
}
