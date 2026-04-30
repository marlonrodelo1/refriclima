import Image from "next/image";
import { SubpageLayout } from "@/components/SubpageLayout";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Refrigeración - ELECTROREFRICLIMA",
  description:
    "Reparación e instalación de equipos de refrigeración en Tenerife: neveras, congeladores, cámaras frigoríficas y sistemas industriales. Servicio técnico con garantía.",
};

export default function RefrigeracionPage() {
  return (
    <SubpageLayout title="Refrigeración">
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#88d4ef]">
                Reparación de equipos de refrigeración en Tenerife
              </p>
              <h2
                className="mt-3 text-[40px] font-extrabold leading-tight text-[#0a0a3a] md:text-[48px]"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Refrigeración
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-neutral-700">
                Reparamos desde frigoríficos domésticos hasta sistemas
                industriales. Nuestro servicio incluye el diagnóstico,
                reparación y mantenimiento de todo tipo de equipos de
                refrigeración de cualquier marca, incluyendo{" "}
                <strong>LG, Samsung, Whirlpool, Electrolux, Bosch</strong>…
              </p>
            </div>
            <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-black/5">
              <Image
                src="/images/IMG_2828-400x516.jpg"
                alt="Servicio técnico de refrigeración"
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
            Refrigeración en Tenerife
          </h3>
          <p className="mt-4">
            ¿Problemas con tu equipo de refrigeración? En{" "}
            <strong>Electrorefriclima</strong> somos expertos en refrigeración
            en Tenerife, tanto para uso doméstico como profesional. Reparamos y
            mantenemos neveras, congeladores, cámaras frigoríficas, vitrinas
            refrigeradas y más.
          </p>
          <p className="mt-4">
            Atendemos clientes en toda la isla de Tenerife, desde{" "}
            <strong>Santa Cruz</strong> y <strong>La Laguna</strong> hasta{" "}
            <strong>Arona, Adeje, Candelaria, Puerto de la Cruz, La Orotava,
            Icod de los Vinos</strong> y <strong>Los Cristianos</strong>.
          </p>
          <p className="mt-4">
            Contamos con un equipo técnico especializado, recambios originales y
            una amplia experiencia con marcas como <strong>Liebherr,
            Zanussi, Samsung, LG, Electrolux</strong> y muchas más. Nos
            adaptamos a las necesidades de tu negocio de hostelería,
            supermercado o restaurante, asegurando una solución rápida y eficaz
            para tus sistemas de frío.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            ❄️ Soluciones profesionales en refrigeración para hogar y empresas
          </h3>
          <p className="mt-4">
            En Electrorefriclima trabajamos con sistemas de refrigeración de
            alta eficiencia, adaptados tanto al uso doméstico como al
            industrial. Nuestros técnicos cuentan con experiencia en la
            instalación, reparación y mantenimiento de:
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>Neveras y congeladores</li>
            <li>Cámaras frigoríficas</li>
            <li>Vitrinas y arcones congeladores</li>
            <li>Equipos de refrigeración comercial</li>
            <li>Sistemas de refrigeración industrial y de hostelería</li>
          </ul>
          <p className="mt-4">
            Utilizamos repuestos originales y trabajamos con todas las marcas
            reconocidas del mercado: Balay, Bosch, Teka, Liebherr, Samsung, LG,
            Zanussi, Electrolux y más.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            📍 Servicio técnico en toda Tenerife
          </h3>
          <p className="mt-4">
            Atendemos urgencias y mantenimientos programados en toda la isla de
            Tenerife, incluyendo:
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              <strong>Zona norte:</strong> Puerto de la Cruz, La Orotava, Icod
              de los Vinos, Tacoronte, El Sauzal, Los Realejos.
            </li>
            <li>
              <strong>Zona sur:</strong> Arona, Adeje, Los Cristianos,
              Granadilla, San Miguel, Las Chafiras.
            </li>
            <li>
              <strong>Área metropolitana:</strong> Santa Cruz de Tenerife, San
              Cristóbal de La Laguna, Tegueste, Candelaria.
            </li>
          </ul>
          <p className="mt-4">
            Nos desplazamos a domicilio y ofrecemos diagnóstico rápido,
            asesoramiento sin compromiso y presupuestos ajustados a tus
            necesidades.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            🛠️ Mantenimiento preventivo de equipos frigoríficos
          </h3>
          <p className="mt-4">
            ¿Tu negocio depende de la refrigeración constante? Evita pérdidas
            por averías inesperadas con nuestros planes de mantenimiento
            preventivo, pensados para garantizar el funcionamiento continuo de
            tus sistemas. Ofrecemos revisiones periódicas, limpieza de
            componentes, control de temperatura y gases refrigerantes, así como
            ajustes técnicos para optimizar el rendimiento y prolongar la vida
            útil de tus equipos.
          </p>

          <h3 className="mt-12 text-[22px] font-bold text-[#0a0a3a]">
            📞 Contáctanos hoy mismo
          </h3>
          <p className="mt-4">En Electrorefriclima te garantizamos:</p>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>Atención personalizada y cercana</li>
            <li>Técnicos certificados</li>
            <li>Garantía en todas nuestras reparaciones</li>
            <li>Precios competitivos y sin sorpresas</li>
          </ul>
          <p className="mt-4">
            Solicita tu cita o presupuesto gratuito a través del formulario, por
            WhatsApp o llamando directamente. Estamos aquí para ayudarte a
            mantener el frío bajo control.
          </p>
        </div>
      </section>

      <ContactForm />
    </SubpageLayout>
  );
}
