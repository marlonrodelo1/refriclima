"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import type { GalleryImage } from "@/types/content";

const allImages: GalleryImage[] = [
  { src: "/images/IMG_2828-400x516.jpg", alt: "Servicio técnico 1" },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_fb86bdc2-400x516.webp",
    alt: "Servicio técnico 2",
  },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_59b6c50c-400x516.webp",
    alt: "Servicio técnico 3",
  },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_47f94fff-400x516.webp",
    alt: "Servicio técnico 4",
  },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_ad09c659-400x516.webp",
    alt: "Servicio técnico 5",
  },
  { src: "/images/IMG_2806-400x516.jpg", alt: "Servicio técnico 6" },
  { src: "/images/4563EEE-1-400x516.jpg", alt: "Servicio técnico 7" },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_7ee30838-400x516.webp",
    alt: "Servicio técnico 8",
  },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_a3065c76-400x516.webp",
    alt: "Servicio técnico 9",
  },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_0212b038-400x516.webp",
    alt: "Servicio técnico 10",
  },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_16b3efb4-400x516.webp",
    alt: "Servicio técnico 11",
  },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_2f1e9c40-400x516.webp",
    alt: "Servicio técnico 12",
  },
  {
    src: "/images/Imagen_de_WhatsApp_2024-07-16_a_las_212232_4669f2b3-400x516.webp",
    alt: "Servicio técnico 13",
  },
  {
    src: "/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_b17bb6ee-400x516.webp",
    alt: "Servicio técnico 14",
  },
  { src: "/images/electrodomesticos-1-400x516.jpg", alt: "Electrodomésticos" },
  { src: "/images/IMG_2773-400x516.jpg", alt: "Servicio técnico 16" },
];

const PAGE_SIZE = 4;

export function ServicesGallery() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(allImages.length / PAGE_SIZE);
  const visible = allImages.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <>
      <section id="servicios" className="bg-white pt-16 md:pt-20">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start">
            <div className="w-full max-w-[520px]">
              <p className="text-[22px] font-medium leading-snug text-neutral-800">
                Cientos de clientes confían ya en nosotros.{" "}
                <span className="font-bold">Descubre porqué</span>
              </p>
              <p className="mt-6 text-[15px] leading-relaxed text-neutral-600">
                En <strong>ELECTROREFRICLIMA</strong>, te ofrecemos un servicio
                integral de diagnóstico, reparación de electrodomésticos en
                Tenerife y sistemas de climatización. Nos encargamos del
                mantenimiento preventivo y correctivo, asegurando el óptimo
                rendimiento y prolongando la vida útil de tus equipos. Nos
                especializamos en las últimas tecnologías de refrigeración y
                climatización, garantizando un servicio de calidad.
              </p>
              <div className="mt-8">
                <p className="text-[22px] font-bold uppercase text-neutral-900">
                  ¿QUÉ te ofrecemos?
                </p>
                <p
                  className="text-[34px] leading-none text-[#88d4ef]"
                  style={{ fontFamily: "var(--font-allura)" }}
                >
                  soluciones
                </p>
              </div>
            </div>

            <div className="flex-1">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {visible.map((img) => (
                  <div
                    key={img.src}
                    className="img-zoom relative aspect-[3/4] overflow-hidden rounded-xl ring-1 ring-black/5"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width:768px) 22vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#3a3a3a] py-12">
        <div className="mx-auto flex max-w-[1180px] items-center justify-center gap-3 px-4 text-white">
          <button
            aria-label="Anterior"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="flex items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm uppercase tracking-wide transition-colors hover:bg-white/10 disabled:opacity-40"
          >
            <ArrowLeftIcon className="h-4 w-4" /> Anterior
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`grid h-9 w-9 place-items-center rounded-md border text-sm transition-colors ${
                  i === page
                    ? "border-[#88d4ef] bg-[#88d4ef] text-[#0a0a3a]"
                    : "border-white/20 text-white hover:bg-white/10"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button
            aria-label="Siguiente"
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="flex items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm uppercase tracking-wide transition-colors hover:bg-white/10 disabled:opacity-40"
          >
            Siguiente <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </section>
    </>
  );
}
