import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SubpageLayout } from "@/components/SubpageLayout";
import { ContactForm } from "@/components/ContactForm";
import { brands, getBrandBySlug } from "@/lib/brands";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata(props: { params: Params }) {
  const { slug } = await props.params;
  const brand = getBrandBySlug(slug);
  if (!brand) return { title: "ELECTROREFRICLIMA" };
  const title = `Servicio Técnico ${brand.name} Tenerife – Reparación e Instalación de Electrodomésticos`;
  return {
    title,
    description: `Servicio técnico ${brand.name} en Tenerife. Reparación, instalación y mantenimiento de electrodomésticos con garantía de 1 año.`,
  };
}

export default async function BrandPostPage(props: { params: Params }) {
  const { slug } = await props.params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const fullTitle = `Servicio Técnico ${brand.name} Tenerife – Reparación e Instalación de Electrodomésticos`;

  return (
    <SubpageLayout title={fullTitle} showHero={false}>
      <article className="bg-white pb-8 pt-32">
        <div className="mx-auto max-w-[860px] px-4">
          <p className="text-[12px] uppercase tracking-[0.18em] text-[#88d4ef]">
            Información · 28 Ago 2025 · por ELECTROREFRICLIMA
          </p>
          <h1
            className="mt-3 text-[28px] font-extrabold leading-tight text-[#0a0a3a] md:text-[40px]"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            {fullTitle}
          </h1>

          {brand.image ? (
            <div className="img-zoom relative mt-8 aspect-[16/9] overflow-hidden rounded-xl bg-neutral-100 ring-1 ring-black/5">
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                sizes="(min-width:1024px) 860px, 90vw"
                className="object-contain"
              />
            </div>
          ) : null}

          <div className="mt-10 space-y-5 text-[15px] leading-relaxed text-neutral-700">
            <h2 className="text-[22px] font-bold text-[#0a0a3a]">
              Servicio Técnico {brand.name} Tenerife — Profesionalidad y
              confianza
            </h2>
            <p>
              En <strong>Electrorefriclima</strong> ofrecemos un Servicio
              Técnico {brand.name} Tenerife especializado en la reparación,
              instalación, colocación, arreglo y mantenimiento de
              electrodomésticos. Nuestro objetivo es garantizar que tus equipos
              funcionen siempre en perfecto estado, con la seguridad y
              eficiencia que necesitas.
            </p>
            <p>
              Si quieres conocer más sobre nuestros servicios, accede a la
              sección de{" "}
              <Link
                href="/#servicios"
                className="font-semibold text-[#0a0a3a] underline decoration-[#88d4ef] underline-offset-2 hover:text-[#88d4ef]"
              >
                Servicios
              </Link>{" "}
              o ponte en contacto directo desde la página de{" "}
              <Link
                href="/#contactar"
                className="font-semibold text-[#0a0a3a] underline decoration-[#88d4ef] underline-offset-2 hover:text-[#88d4ef]"
              >
                Contacto
              </Link>
              .
            </p>

            <h3 className="mt-8 text-[20px] font-bold text-[#0a0a3a]">
              Ventajas de elegir nuestro Servicio Técnico {brand.name} Tenerife
            </h3>
            <p>
              Con nosotros encontrarás un equipo profesional y cercano. Estas
              son algunas de las principales ventajas:
            </p>
            <ul className="list-inside list-disc space-y-1 marker:text-[#88d4ef]">
              <li>
                <strong>Respuesta rápida:</strong> solucionamos incidencias en
                el menor tiempo posible.
              </li>
              <li>
                <strong>Especialistas en la marca {brand.name}:</strong>{" "}
                técnicos con experiencia específica en sus electrodomésticos.
              </li>
              <li>
                <strong>Cobertura total en Tenerife:</strong> llegamos a
                cualquier punto de la isla.
              </li>
              <li>
                <strong>Garantía real:</strong> todos los trabajos cuentan con
                respaldo de 1 año.
              </li>
            </ul>
            <p>
              Por lo tanto, elegir Electrorefriclima significa contar con
              tranquilidad y un servicio de calidad contrastada.
            </p>

            <h3 className="mt-8 text-[20px] font-bold text-[#0a0a3a]">
              Servicios especializados para electrodomésticos {brand.name}
            </h3>
            <ul className="list-inside list-disc space-y-1 marker:text-[#88d4ef]">
              <li>
                <strong>Instalación profesional:</strong> lavadoras,
                frigoríficos, lavavajillas, hornos y microondas.
              </li>
              <li>
                <strong>Colocación segura:</strong> montaje correcto para
                asegurar el máximo rendimiento desde el inicio.
              </li>
              <li>
                <strong>Mantenimiento preventivo:</strong> revisiones
                periódicas que alargan la vida útil de tus equipos.
              </li>
              <li>
                <strong>Reparación eficiente:</strong> diagnóstico preciso y
                soluciones rápidas para cualquier avería.
              </li>
              <li>
                <strong>Atención a hogares y negocios:</strong> nos adaptamos a
                tus necesidades específicas.
              </li>
            </ul>

            <h3 className="mt-8 text-[20px] font-bold text-[#0a0a3a]">
              Atención personalizada y transparente
            </h3>
            <p>
              En nuestro Servicio Técnico {brand.name} Tenerife, cada cliente
              recibe una atención personalizada. Esto incluye un presupuesto
              detallado antes de comenzar el trabajo y comunicación directa con
              el técnico asignado. De este modo, evitas costes ocultos y sabes
              exactamente qué se realiza en tu electrodoméstico.
            </p>

            <h3 className="mt-8 text-[20px] font-bold text-[#0a0a3a]">
              Cómo solicitar el servicio en Tenerife
            </h3>
            <p>El proceso es sencillo y práctico:</p>
            <ol className="list-inside list-decimal space-y-1 marker:font-bold marker:text-[#88d4ef]">
              <li>
                Contáctanos por teléfono o a través del formulario de nuestra
                web.
              </li>
              <li>Programamos la visita del técnico en tu domicilio.</li>
              <li>
                Realizamos la intervención necesaria: instalación, reparación o
                mantenimiento.
              </li>
              <li>Entregamos garantía de un año sobre el trabajo realizado.</li>
            </ol>
            <p>
              En consecuencia, solo necesitas un paso para volver a disfrutar de
              tu electrodoméstico {brand.name} funcionando como nuevo.
            </p>

            <h3 className="mt-8 text-[20px] font-bold text-[#0a0a3a]">
              Servicio de confianza en Tenerife
            </h3>
            <p>
              Nuestra experiencia y el respaldo de cientos de clientes nos
              convierten en un referente en el Servicio {brand.name} Tenerife.
              Ofrecemos soluciones prácticas, rápidas y con total
              profesionalidad.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-8">
            <Link
              href="/#contactar"
              className="inline-flex items-center justify-center rounded-md bg-[#e02b20] px-6 py-3 text-[14px] font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#c6241b]"
            >
              Pedir presupuesto
            </Link>
            <a
              href="tel:634330740"
              className="inline-flex items-center justify-center rounded-md border-2 border-[#88d4ef] px-6 py-3 text-[14px] font-bold uppercase tracking-wide text-[#0a0a3a] hover:bg-[#88d4ef] hover:text-white"
            >
              Llamar 634 330 740
            </a>
          </div>
        </div>
      </article>

      <ContactForm />
    </SubpageLayout>
  );
}
