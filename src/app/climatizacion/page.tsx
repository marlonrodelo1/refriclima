import Image from "next/image";
import { SubpageLayout } from "@/components/SubpageLayout";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Climatización - ELECTROREFRICLIMA",
  description:
    "Reparación, instalación y mantenimiento de aire acondicionado en Tenerife. Climatización doméstica, comercial e industrial con marcas líderes.",
};

export default function ClimatizacionPage() {
  return (
    <SubpageLayout title="Climatización">
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#88d4ef]">
                Reparación de aire acondicionado en Tenerife
              </p>
              <h2
                className="mt-3 text-[40px] font-extrabold leading-tight text-[#0a0a3a] md:text-[48px]"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Climatización
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-neutral-700">
                En <strong>Electrorefriclima</strong> somos especialistas en
                sistemas de climatización en Tenerife. Ofrecemos un servicio
                completo de instalación, mantenimiento y reparación de aire
                acondicionado para hogares, locales comerciales, oficinas y
                hoteles.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-700">
                Trabajamos con las principales marcas del mercado y garantizamos
                eficiencia energética, confort y ahorro a largo plazo. Prestamos
                servicio en toda la isla, con atención especial en Puerto de la
                Cruz, La Orotava, Los Realejos, Tacoronte, Icod de los Vinos,
                Santa Úrsula, La Victoria, El Sauzal, San Juan de la Rambla y
                Buenavista del Norte.
              </p>
            </div>
            <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-black/5">
              <Image
                src="/images/Imagen_de_WhatsApp_2024-08-20_a_las_212200_16b3efb4-400x516.webp"
                alt="Servicio técnico de climatización"
                fill
                sizes="(min-width:1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f2f7f8] py-16">
        <div className="mx-auto max-w-[980px] px-4 text-[15px] leading-relaxed text-neutral-700">
          <h3 className="text-[26px] font-bold text-[#0a0a3a]">
            Climatización en Tenerife
          </h3>
          <p className="mt-4">
            En Electrorefriclima ofrecemos servicios completos de climatización
            en Tenerife: instalación, reparación y mantenimiento de sistemas de
            aire acondicionado y bombas de calor. Trabajamos con equipos
            domésticos, comerciales e industriales, asegurando confort térmico y
            eficiencia energética en cualquier tipo de espacio. Nos
            especializamos en marcas como{" "}
            <strong>Daikin, Mitsubishi Electric, Fujitsu, Panasonic</strong> y{" "}
            <strong>Toshiba</strong>.
          </p>

          <h3 className="mt-10 text-[22px] font-bold text-[#0a0a3a]">
            📍 Atendemos toda la isla
          </h3>
          <ul className="mt-4 space-y-2">
            <li>
              <strong>Zona norte:</strong> Puerto de la Cruz, La Orotava, Los
              Realejos, Icod de los Vinos, Tacoronte, El Sauzal.
            </li>
            <li>
              <strong>Zona sur:</strong> Arona, Adeje, San Miguel de Abona,
              Granadilla de Abona, Guía de Isora.
            </li>
            <li>
              <strong>Área metropolitana:</strong> Santa Cruz de Tenerife, San
              Cristóbal de La Laguna, Tegueste.
            </li>
          </ul>
          <p className="mt-4">
            Ya sea para tu hogar, oficina, hotel o local comercial, en
            Electrorefriclima te garantizamos una instalación profesional, con
            asesoramiento personalizado y atención rápida en cualquier municipio
            de la isla.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            🌬️ Soluciones completas en climatización para Tenerife
          </h3>
          <p className="mt-4">
            En Electrorefriclima te ofrecemos un servicio profesional de
            climatización en Tenerife, adaptado a las condiciones climáticas de
            la isla. Instalamos, reparamos y damos mantenimiento a:
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>Sistemas de aire acondicionado split y multisplit</li>
            <li>Equipos inverter de alta eficiencia</li>
            <li>Bombas de calor</li>
            <li>Climatización centralizada para oficinas o locales</li>
            <li>
              Soluciones para hoteles, clínicas, restaurantes y viviendas
              vacacionales
            </li>
          </ul>
          <p className="mt-4">
            Somos distribuidores e instaladores de primeras marcas como
            Mitsubishi Electric, Daikin, Fujitsu, Panasonic y Samsung, entre
            otras.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            🧊 ¿Por qué confiar en Electrorefriclima?
          </h3>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>Más de 15 años de experiencia en climatización</li>
            <li>Técnicos certificados y con formación continua</li>
            <li>Instalaciones limpias, rápidas y garantizadas</li>
            <li>Servicio en toda Tenerife (norte, sur y capital)</li>
            <li>Asesoramiento personalizado para cada espacio</li>
          </ul>
          <p className="mt-4">
            Nuestro objetivo es que disfrutes de una temperatura agradable
            durante todo el año, con sistemas silenciosos, eficientes y que
            consuman menos energía.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            🛠️ Mantenimiento preventivo de climatización
          </h3>
          <p className="mt-4">
            Un sistema de aire acondicionado bien cuidado dura más, consume
            menos y rinde mejor. Por eso ofrecemos mantenimiento preventivo
            para:
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>Evitar obstrucciones o fugas de gas</li>
            <li>Limpiar filtros y conductos</li>
            <li>Verificar el correcto funcionamiento del compresor</li>
            <li>Ajustar el termostato y controles electrónicos</li>
          </ul>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            📞 Solicita presupuesto sin compromiso
          </h3>
          <p className="mt-4">
            En Electrorefriclima atendemos urgencias, nuevas instalaciones, y
            mantenimiento de sistemas ya existentes. Contacta con nosotros para
            obtener una evaluación técnica y una propuesta adaptada a tu
            necesidad. Puedes escribirnos por WhatsApp, llamar o rellenar
            nuestro formulario. ¡Estamos listos para ayudarte!
          </p>
        </div>
      </section>

      <ContactForm />
    </SubpageLayout>
  );
}
