import Link from "next/link";
import { SubpageLayout } from "@/components/SubpageLayout";

export const metadata = {
  title: "Mapa del Sitio - ELECTROREFRICLIMA",
  description: "Mapa del sitio de Electrorefriclima.",
};

const sections: { title: string; links: { label: string; href: string }[] }[] =
  [
    {
      title: "Páginas",
      links: [
        { label: "Inicio", href: "/" },
        { label: "Nosotros", href: "/#nosotros" },
        { label: "Contacto", href: "/#contactar" },
      ],
    },
    {
      title: "Servicios",
      links: [
        { label: "Refrigeración", href: "/refrigeracion" },
        { label: "Climatización", href: "/climatizacion" },
        { label: "Electrodomésticos", href: "/electrodomesticos" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Política de Privacidad", href: "/politica-de-privacidad" },
        { label: "Política de cookies (UE)", href: "/politica-de-cookies-ue" },
        { label: "Aviso Legal", href: "/aviso-legal" },
      ],
    },
  ];

export default function MapaSitioPage() {
  return (
    <SubpageLayout title="Mapa del Sitio">
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[860px] px-4">
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-[18px] font-bold uppercase tracking-wide text-[#0a0a3a]">
                  {s.title}
                </h2>
                <ul className="mt-4 space-y-2 text-[14px] text-neutral-700">
                  {s.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="transition-colors hover:text-[#88d4ef]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
