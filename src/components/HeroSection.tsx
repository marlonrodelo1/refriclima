import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden"
      style={{
        backgroundImage:
          "url(/images/abstract-background-from-silver-metal-p.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto flex max-w-[1180px] flex-col items-center px-4 pb-40 pt-28 text-center md:pt-32">
        <div className="relative">
          <Image
            src="/images/logo-2026.png"
            alt="Electrorefriclima logo"
            width={560}
            height={560}
            priority
            className="mx-auto h-auto w-[260px] drop-shadow-sm md:w-[420px]"
          />
        </div>

        <p className="mt-4 text-[18px] font-bold uppercase tracking-wide text-[#e02b20] md:text-[22px]">
          Servicio Especializado para la Marca
        </p>

        <h1
          className="mt-10 max-w-4xl text-[32px] font-extrabold uppercase leading-[1.05] tracking-tight text-neutral-900 md:text-[56px]"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          Servicio Técnico Especializado en
        </h1>

        <p className="mt-6 text-[18px] font-medium text-neutral-700 md:text-[22px]">
          GARANTÍA DE 2 AÑOS EN CADA REPARACIÓN
        </p>

        <a
          href="tel:634330740"
          className="mt-8 inline-flex items-center justify-center rounded-md bg-[#e02b20] px-7 py-3 text-[18px] font-bold tracking-wide text-white shadow-sm transition-all hover:bg-[#c6241b] hover:shadow-md md:text-[20px]"
        >
          634 330 740
        </a>

        <div className="mt-10 flex flex-col items-center gap-2 md:flex-row md:gap-4">
          <Image
            src="/images/flechas.png"
            alt=""
            width={1709}
            height={182}
            className="h-auto w-[260px] opacity-90 md:w-[420px]"
          />
        </div>
      </div>

      {/* wavy divider at bottom */}
      <svg
        className="wavy-divider-bottom"
        viewBox="0 0 1280 140"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <g fill="#ffffff">
          <path
            d="M504.854 80.066c7.812 0 14.893.318 21.41.879-25.925 22.475-56.093 40.852-102.946 40.852-20.779 0-37.996-2.349-52.898-6.07C413.517 107.295 434.056 80.066 504.854 80.066zM775.938 51.947c19.145 18.596 39.097 35.051 77.956 35.051 46.907 0 62.299-14.986 80.912-24.98-21.357-15.783-46.804-28.348-85.489-28.348C816.829 33.671 794.233 41.411 775.938 51.947z"
            fillOpacity="0.3"
          />
          <path d="M1200.112 46.292c39.804 0 59.986 22.479 79.888 39.69v16.805c-19.903-10.835-40.084-21.777-79.888-21.777-72.014 0-78.715 43.559-147.964 43.559-56.84 0-81.247-35.876-117.342-62.552 9.309-4.998 19.62-11.011 31.371-17.306C991.3 35.82 1014.717 25.354 1054.7 25.354c40.39 0 65.817 18.596 86.957 37.604 13.068 11.75 25.113 22.608 58.455 22.608-2.013-13.144-2.013-26.287-2.013-39.274zM147.336 70.754c-40.036 0-62.144 12.584-80.905 24.56C52.32 104.588 38.972 113.118 0 116.51V68.94c11.415-3.225 20.907-9.303 30.937-15.703 21.436-13.677 47.005-29.58 99.89-29.58 45.485 0 68.523 20.47 88.826 38.428 13.59 12.008 25.904 22.917 48.65 22.917 22.615 0 33.18-10.86 44.367-22.453 12.29-12.688 26.21-26.884 54.13-30.892-12.388 19.42-24.634 47.93-29.41 77.73-7.98-2.59-15.54-6.336-22.3-10.85-17.32-11.58-29.05-28.95-52.72-43.85-6.61-4.14-13.12-8.02-19.64-11.54C234 68.34 205.86 66.754 147.336 70.754z" />
          <path d="M1280 49v87H0v-20c7.22-1.78 14.21-4.53 20.51-9.26 13.48-10.09 29.84-22.38 72.44-22.38 56.84 0 82.1 35.9 137.08 35.9 24.98 0 39.82-12.25 56.58-23.24 14.84-9.74 30.72-19.94 50.82-19.94 31.01 0 53.74 6.37 71.85 12.95 20.45 7.44 35.08 15.72 59.79 15.72 62.81 0 96.9-38.34 159.97-38.34 62.96 0 70.37 27.95 128.65 27.95 76.13 0 116.8-42.65 210.51-42.65 37.8 0 62.52 12.82 85.31 25.87 24.76 14.17 47.57 28.6 95.77 28.6 39.53 0 68.12-8.85 91.7-20.66z" />
        </g>
      </svg>
    </section>
  );
}
