import Image from "next/image";
import Link from "next/link";
import { MapPinIcon, ClockIcon, PhoneIcon, MailIcon } from "@/components/icons";

export function Footer() {
  return (
    <>
      <section id="contactar" className="relative overflow-hidden bg-neutral-900 text-white">
        <Image
          src="/images/worker-with-burner-repairs-cooling-system-2023-11-27-05-13-06-utc-scaled.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[rgba(10,10,58,0.8)]" />
        <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-4 py-16 md:grid-cols-4">
          <div className="flex items-start gap-4">
            <MapPinIcon className="mt-1 h-6 w-6 shrink-0 text-[#88d4ef]" />
            <div>
              <p className="text-[13px] uppercase tracking-wide text-white/70">
                Servicio a domicilio
              </p>
              <p className="mt-1 text-[16px] font-semibold">
                En toda la isla de Tenerife
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <ClockIcon className="mt-1 h-6 w-6 shrink-0 text-[#88d4ef]" />
            <div>
              <p className="text-[13px] uppercase tracking-wide text-white/70">
                Horario
              </p>
              <p className="mt-1 text-[16px] font-semibold">
                De lunes a sábado: 9 a 18h
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <PhoneIcon className="mt-1 h-6 w-6 shrink-0 text-[#88d4ef]" />
            <div>
              <p className="text-[13px] uppercase tracking-wide text-white/70">
                Teléfono
              </p>
              <a
                href="tel:634330740"
                className="mt-1 inline-block text-[18px] font-bold tracking-wide text-white hover:text-[#88d4ef]"
              >
                634 330 740
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-[13px] text-white/80">
            <p className="mb-1 text-[13px] uppercase tracking-wide text-white/70">
              Legal
            </p>
            <Link href="/politica-de-privacidad" className="hover:text-[#88d4ef]">
              Política de Privacidad
            </Link>
            <Link href="/aviso-legal" className="hover:text-[#88d4ef]">
              Aviso legal
            </Link>
            <Link href="/mapa-del-sitio" className="hover:text-[#88d4ef]">
              Mapa del sitio
            </Link>
          </div>
        </div>
      </section>

      <section id="legal" className="bg-white py-10">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-6 px-4 md:flex-row">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logoe.webp"
              alt="Electrorefriclima"
              width={160}
              height={60}
              className="h-12 w-auto object-contain"
            />
          </div>
          <div className="flex items-center gap-8 text-neutral-700">
            <a
              href="tel:634330740"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-[#0a0a3a]"
            >
              <Image
                src="/images/1-Smartphone.png"
                alt=""
                width={28}
                height={28}
                className="h-6 w-6"
              />
              634 330 740
            </a>
            <Link
              href="/#contactar"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-[#0a0a3a]"
            >
              <Image
                src="/images/42-Mail-Box.png"
                alt=""
                width={28}
                height={28}
                className="h-6 w-6"
              />
              Contacto
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Image
              src="/images/CONBANDERA_KITDIGITAL-1-1.jpg"
              alt="Kit Digital"
              width={180}
              height={70}
              className="h-12 w-auto rounded object-contain"
            />
            <MailIcon className="h-5 w-5 text-neutral-500" />
          </div>
        </div>
      </section>
    </>
  );
}

export function CopyrightBar() {
  return (
    <div className="bg-[#88d4ef] py-4">
      <div className="mx-auto max-w-[1180px] px-4 text-center text-[13px] text-[#0a0a3a]">
        ELECTROREFRICLIMA – Reparación de Electrodomésticos, climatización y
        refrigeración en Tenerife, transporte gratis y garantía de 1 año.{" "}
        <span className="font-semibold">Todos los derechos reservados</span>
      </div>
    </div>
  );
}
