export function ContactForm() {
  return (
    <section className="bg-[#f2f7f8] py-16">
      <div className="mx-auto max-w-[720px] px-4">
        <div className="text-center">
          <p className="text-[16px] font-bold uppercase tracking-wide text-neutral-900">
            Contacta con nosotros
          </p>
          <p className="mt-2 text-[14px] text-neutral-600">
            Un técnico te llamará en 24 horas máximo
          </p>
        </div>

        <form
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
          action="mailto:guadalupanoparasiempre@gmail.com"
          method="post"
          encType="text/plain"
        >
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            required
            className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-[#88d4ef] focus:ring-2 focus:ring-[#88d4ef]/30 sm:col-span-1"
          />
          <input
            type="email"
            name="email"
            placeholder="Dirección de correo electrónico"
            required
            className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-[#88d4ef] focus:ring-2 focus:ring-[#88d4ef]/30 sm:col-span-1"
          />
          <input
            type="tel"
            name="telefono"
            placeholder="Teléfono"
            className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-[#88d4ef] focus:ring-2 focus:ring-[#88d4ef]/30 sm:col-span-2"
          />
          <textarea
            name="mensaje"
            placeholder="Mensaje"
            rows={5}
            required
            className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-[#88d4ef] focus:ring-2 focus:ring-[#88d4ef]/30 sm:col-span-2"
          />
          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-[#e02b20] px-7 py-3 text-[16px] font-bold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-[#c6241b] sm:col-span-2"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
}
