import Image from "next/image";
import Link from "next/link";
import { StarIcon } from "@/components/icons";
import type { Testimonial } from "@/types/content";

const testimonials: Testimonial[] = [
  {
    quote:
      "Recomiendo ELECTROREFRICLIMA sin reservas. El proceso fue sencillo y eficiente, y la calidad del servicio fue destacable. Definitivamente confiaré en ELECTROREFRICLIMA nuevamente.",
    author: "Diego Herrera",
  },
  {
    quote:
      "Estoy muy satisfecha con ELECTROREFRICLIMA. Atendieron mi problema con el aire acondicionado al instante. Recomiendo a ELECTROREFRICLIMA a cualquiera que busque fiabilidad.",
    author: "Carmen Torres",
  },
  {
    quote:
      "Llevo muchos años confiando en ELECTROREFRICLIMA para la reparación y el mantenimiento de mis electrodomésticos. Sin duda volveré a elegir ELECTROREFRICLIMA en el futuro.",
    author: "Alejandro Ortiz",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-white py-16 md:py-24">
      <Image
        src="/images/decorative_border04-1.webp"
        alt=""
        width={1200}
        height={60}
        className="pointer-events-none absolute left-0 right-0 top-4 mx-auto h-auto w-[80%] max-w-[900px] opacity-70"
      />
      <div className="mx-auto max-w-[1180px] px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t.author}
              className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.06)] ring-1 ring-black/5"
            >
              <div className="flex gap-1 text-[#f5b301]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="mt-5 text-[15px] italic leading-relaxed text-neutral-700">
                “{t.quote}”
              </blockquote>
              <p
                className="mt-5 text-[22px] text-neutral-900"
                style={{ fontFamily: "var(--font-allura)" }}
              >
                {t.author}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <Image
            src="/images/google.webp"
            alt="Google reseñas"
            width={120}
            height={48}
            className="h-10 w-auto object-contain"
          />
          <Link
            href="/#contactar"
            className="inline-flex items-center justify-center rounded-md border-2 border-[#88d4ef] px-6 py-3 text-[15px] font-semibold uppercase tracking-wide text-[#0a0a3a] transition-colors hover:bg-[#88d4ef] hover:text-white"
          >
            Déjanos tu reseña en ELECTROREFRICLIMA
          </Link>
        </div>
      </div>
    </section>
  );
}
