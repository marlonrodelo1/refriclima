import Image from "next/image";
import { SubpageLayout } from "@/components/SubpageLayout";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Electrodomésticos - ELECTROREFRICLIMA",
  description:
    "Reparación y mantenimiento de electrodomésticos en Tenerife: lavadoras, frigoríficos, lavavajillas, secadoras, hornos y más. Servicio técnico con garantía.",
};

export default function ElectrodomesticosPage() {
  return (
    <SubpageLayout title="Electrodomésticos">
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#88d4ef]">
                Propiedad principal del servicio
              </p>
              <h2
                className="mt-3 text-[40px] font-extrabold leading-tight text-[#0a0a3a] md:text-[48px]"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Electrodomésticos
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-neutral-700">
                Ofrecemos servicios de reparación y mantenimiento para una
                amplia gama de electrodomésticos de cualquier marca:
              </p>
              <ul className="mt-4 list-inside list-disc space-y-1 text-[14px] text-neutral-700 marker:text-[#88d4ef]">
                <li>
                  <strong>Lavadoras:</strong> Bosch, Samsung, LG, Indesit…
                </li>
                <li>
                  <strong>Frigoríficos:</strong> Whirlpool, Electrolux, Beko,
                  GE…
                </li>
                <li>
                  <strong>Lavavajillas:</strong> Miele, Siemens, AEG,
                  Hotpoint…
                </li>
                <li>
                  <strong>Congeladores:</strong> Frigidaire, Amana, Haier…
                </li>
                <li>
                  <strong>Secadoras:</strong> Whirlpool, Bosch, LG…
                </li>
              </ul>
            </div>
            <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-black/5">
              <Image
                src="/images/electrodomesticos-1-400x516.jpg"
                alt="Reparación de electrodomésticos"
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
          <h3 className="text-[22px] font-bold text-[#0a0a3a]">
            🔧 Servicio técnico de confianza para todos tus electrodomésticos
          </h3>
          <p className="mt-4">
            En Electrorefriclima somos especialistas en la reparación de
            electrodomésticos en Tenerife, ofreciendo un servicio profesional,
            rápido y garantizado para resolver averías comunes y complejas en:
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>Lavadoras y secadoras</li>
            <li>Lavavajillas</li>
            <li>Frigoríficos y congeladores</li>
            <li>Hornos eléctricos y microondas</li>
            <li>Vitrocerámicas e inducción</li>
            <li>Termos eléctricos y calentadores</li>
          </ul>
          <p className="mt-4">
            Nuestros técnicos están capacitados para trabajar con todas las
            marcas del mercado: Balay, Bosch, Teka, Fagor, LG, Samsung,
            Electrolux, Zanussi, AEG, entre otras.
          </p>

          <h3 className="mt-10 text-[22px] font-bold text-[#0a0a3a]">
            📍 Servicio en toda la isla de Tenerife
          </h3>
          <p className="mt-4">
            Nos desplazamos a domicilio en menos de 24 horas y cubrimos toda la
            geografía insular:
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              <strong>Tenerife norte:</strong> Puerto de la Cruz, La Orotava,
              Tacoronte, El Sauzal, Los Realejos, Icod.
            </li>
            <li>
              <strong>Tenerife sur:</strong> Arona, Adeje, Granadilla, Guía de
              Isora, San Miguel de Abona, Las Chafiras.
            </li>
            <li>
              <strong>Zona metropolitana:</strong> Santa Cruz de Tenerife, La
              Laguna, Tegueste, Candelaria, El Rosario.
            </li>
          </ul>
          <p className="mt-4">
            Tanto si vives en una zona residencial como si gestionas un
            apartamento vacacional o negocio, te ofrecemos atención
            personalizada y precios competitivos.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            🧰 ¿Por qué elegirnos?
          </h3>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>Técnicos certificados y con experiencia</li>
            <li>Diagnóstico preciso y presupuestos sin compromiso</li>
            <li>Reparaciones con repuestos originales</li>
            <li>Garantía por escrito</li>
            <li>Trato cercano y profesional</li>
            <li>Atención urgente disponible</li>
          </ul>
          <p className="mt-4">
            Reparamos tu equipo en tu domicilio, sin necesidad de que lo
            transportes.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            🛠️ Mantenimiento preventivo para alargar la vida útil
          </h3>
          <p className="mt-4">
            Además de reparar, también ofrecemos servicios de mantenimiento
            preventivo para detectar a tiempo fallos comunes y evitar averías
            mayores. Revisamos:
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>Fugas de agua o de corriente</li>
            <li>Fallos en el termostato o motor</li>
            <li>Acumulación de cal o suciedad en componentes</li>
            <li>Malos olores o ruidos extraños</li>
          </ul>
          <p className="mt-4">
            Este servicio es ideal para propietarios de alojamientos turísticos
            o empresas que necesitan que sus equipos estén siempre en
            funcionamiento.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            📞 Contacta hoy con Electrorefriclima
          </h3>
          <p className="mt-4">
            ¿Tienes un electrodoméstico averiado? ¡No esperes más! Ponte en
            contacto con nosotros por teléfono, WhatsApp o formulario web. Uno
            de nuestros técnicos te atenderá con la rapidez y profesionalidad
            que nos caracteriza.
          </p>
          <p className="mt-4">
            Tu servicio técnico de electrodomésticos en Tenerife, siempre cerca
            de ti.
          </p>
        </div>
      </section>

      <ContactForm />
    </SubpageLayout>
  );
}
