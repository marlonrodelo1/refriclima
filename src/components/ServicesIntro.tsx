import Image from "next/image";
import type { ServiceCard } from "@/types/content";

const services: ServiceCard[] = [
  {
    title: "Climatización",
    description:
      "Servicio técnico para instalar tu aire acondicionado y realizamos su mantenimiento.",
    icon: "/images/air-conditioner_hires.png",
  },
  {
    title: "Refrigeración",
    description:
      "Servicio técnico para mi nevera, para mi botellero, congelador y cámara frigorífica.",
    icon: "/images/frio-industrial.jpg",
  },
  {
    title: "Electrodomésticos",
    description:
      "Reparación de lavadoras, secadoras, lavavajillas domésticos e industriales, termos de agua, placas vitro cerámicas y hornos.",
    icon: "/images/appliances_hires.png",
  },
];

export function ServicesIntro() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1180px] px-4">
        <h2 className="text-center text-[22px] font-medium text-neutral-700 md:text-[26px]">
          Contacta con nosotros, un técnico te llamará en{" "}
          <span className="text-[#e02b20] font-bold">24 horas máximo</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="hover-lift group flex flex-col items-center rounded-xl bg-white p-8 text-center shadow-[0_4px_20px_rgba(0,0,0,0.06)] ring-1 ring-black/5"
            >
              <div className="grid h-28 w-28 place-items-center rounded-full bg-[#f2f7f8] p-4">
                <Image
                  src={s.icon}
                  alt={s.title}
                  width={200}
                  height={200}
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="mt-5 text-[22px] font-bold uppercase tracking-tight text-neutral-900">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
