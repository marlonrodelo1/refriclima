import {
  FacebookIcon,
  CertificateIcon,
  BookmarkIcon,
  MapPinIcon,
} from "@/components/icons";
import type { Feature } from "@/types/content";

const features: Feature[] = [
  {
    title: "Confianza",
    description:
      "Nuestra experiencia y fiabilidad nos convierten en tu mejor elección. Nos esmeramos en mantener la máxima calidad en todo momento",
    iconName: "facebook",
  },
  {
    title: "Excelencia",
    description:
      "Trabajamos siempre con los más altos estándares de calidad",
    iconName: "certificate",
  },
  {
    title: "Garantía",
    description:
      "Todos nuestros servicios cuentan con una garantía de 1 año completo",
    iconName: "bookmark",
  },
  {
    title: "Cobertura",
    description:
      "Trabajamos en toda la isla para que estés cubierto donde residas",
    iconName: "location",
  },
];

const icons = {
  facebook: FacebookIcon,
  certificate: CertificateIcon,
  bookmark: BookmarkIcon,
  location: MapPinIcon,
};

export function Features() {
  return (
    <section className="bg-[#f2f7f8] py-14">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => {
          const Icon = icons[f.iconName];
          return (
            <div
              key={f.title}
              className="flex flex-col items-center text-center"
            >
              <div className="grid h-14 w-14 place-items-center rounded-full bg-white text-[#0a0a3a] ring-1 ring-black/5 shadow-sm">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-[18px] font-bold uppercase tracking-tight text-neutral-900">
                {f.title}
              </h3>
              <p className="mt-2 max-w-[240px] text-[13.5px] leading-relaxed text-neutral-600">
                {f.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
