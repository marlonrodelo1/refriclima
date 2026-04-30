import Image from "next/image";

export function WelcomeBanner() {
  return (
    <section id="nosotros" className="relative bg-[#8bd4ef] text-white">
      <Image
        src="/images/home-appliances-household-kitchen-technics-in-app-2023-11-27-04-55-37-utc-scaled.webp"
        alt=""
        fill
        sizes="100vw"
        priority={false}
        className="object-cover opacity-25 mix-blend-multiply"
      />
      <div className="absolute inset-0 bg-[#8bd4ef] opacity-80 mix-blend-multiply" />
      <div className="relative mx-auto max-w-[1080px] px-4 py-20 text-center md:py-28">
        <p className="mx-auto max-w-3xl text-[15px] leading-relaxed text-white md:text-[16px]">
          Te damos la bienvenida a <strong>ELECTROREFRICLIMA</strong>, tu mejor
          opción de Reparación de Electrodomésticos, climatización y
          refrigeración en Tenerife, transporte gratis y garantía de 1 año.
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-relaxed text-white/95">
          Somos expertos en la reparación, instalación y mantenimiento de
          sistemas de refrigeración, climatización y electrodomésticos. Con más
          de <strong>10 años de experiencia</strong> en el sector, nuestro
          compromiso es brindar un servicio técnico de alta calidad en toda la
          isla de Tenerife.
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-relaxed text-white/95">
          Ofrecemos refrigeración desde domésticos hasta industrial, incluyendo
          reparaciones de neveras domésticas o servicio técnico para botelleros
          de hostelería.
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-relaxed text-white/95">
          Te ofrecemos los mejores resultados de Reparación de Electrodomésticos,
          climatización y refrigeración en Tenerife, transporte gratis y
          garantía de 1 año.
        </p>

        <div className="mt-12">
          <p
            className="text-[28px] font-extrabold uppercase tracking-tight text-white md:text-[40px]"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            DESDE 2010.
          </p>
          <p
            className="-mt-1 text-[26px] text-white/95 md:text-[34px]"
            style={{ fontFamily: "var(--font-allura)" }}
          >
            Superando tus expectativas
          </p>
        </div>
      </div>
    </section>
  );
}
