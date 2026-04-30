import Image from "next/image";
import Link from "next/link";
import { brands } from "@/lib/brands";

const POST_DATE = "28 Ago 2025";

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
          {brands.map((b) => {
            const title = `Servicio Técnico ${b.name} Tenerife – Reparación e Instalación de Electrodomésticos`;
            return (
              <Link
                key={b.slug}
                href={`/${b.slug}`}
                className="hover-lift group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.06)] ring-1 ring-black/5"
              >
                <div className="img-zoom relative aspect-[16/10] bg-neutral-100">
                  <Image
                    src={b.image}
                    alt={title}
                    fill
                    sizes="(min-width:1280px) 22vw, (min-width:768px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-3 text-[15px] font-bold leading-snug text-neutral-900 group-hover:text-[#0a0a3a]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[12px] uppercase tracking-wide text-[#88d4ef]">
                    {POST_DATE}
                  </p>
                  <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-neutral-600">
                    {b.excerpt}
                  </p>
                </div>
              </Link>
            );
          })}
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
