import { SubpageLayout } from "@/components/SubpageLayout";

export const metadata = {
  title: "Política de cookies (UE) - ELECTROREFRICLIMA",
  description: "Política de cookies de Electrorefriclima conforme a la UE.",
};

export default function PoliticaCookiesPage() {
  return (
    <SubpageLayout title="Política de Cookies">
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[860px] px-4 text-[15px] leading-relaxed text-neutral-700">
          <h2 className="text-[20px] font-bold text-[#0a0a3a]">
            1. Introducción
          </h2>
          <p className="mt-3">
            En Raúl Samuel Gutiérrez Cabeza, utilizamos cookies y tecnologías
            similares en nuestro sitio web electrorefriclima.com («Sitio Web»)
            para mejorar la experiencia del usuario y asegurarnos de que el
            sitio web funcione de manera eficiente. Esta Política de Cookies
            explica qué son las cookies, cómo las utilizamos y cómo puede usted
            gestionar sus preferencias.
          </p>

          <h2 className="mt-10 text-[20px] font-bold text-[#0a0a3a]">
            2. ¿Qué son las cookies?
          </h2>
          <p className="mt-3">
            Las cookies son pequeños archivos de texto que se almacenan en su
            dispositivo (ordenador, tablet, smartphone) cuando visita un sitio
            web. Permiten que el sitio web reconozca su dispositivo y recuerde
            información sobre sus preferencias o acciones anteriores. Existen
            diferentes tipos de cookies:
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>
              <strong>Cookies esenciales:</strong> son necesarias para el
              funcionamiento del sitio web y no pueden ser desactivadas en
              nuestros sistemas.
            </li>
            <li>
              <strong>Cookies de rendimiento:</strong> nos permiten contar las
              visitas y fuentes de tráfico, para que podamos medir y mejorar el
              rendimiento de nuestro sitio.
            </li>
            <li>
              <strong>Cookies de funcionalidad:</strong> se utilizan para
              mejorar la funcionalidad y personalización de nuestro sitio web,
              como recordar sus preferencias de idioma.
            </li>
            <li>
              <strong>Cookies de publicidad:</strong> pueden ser colocadas en
              nuestro sitio por nuestros socios publicitarios para mostrar
              anuncios relevantes para usted en otros sitios web.
            </li>
          </ul>

          <h2 className="mt-10 text-[20px] font-bold text-[#0a0a3a]">
            3. Cómo utilizamos las cookies
          </h2>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>
              <strong>Autenticación y seguridad:</strong> para identificarlo
              cuando inicia sesión en nuestro sitio web y proteger su cuenta.
            </li>
            <li>
              <strong>Personalización:</strong> para recordar sus preferencias y
              personalizar el contenido según sus intereses.
            </li>
            <li>
              <strong>Análisis:</strong> para recopilar datos sobre cómo
              interactúa con nuestro sitio web, lo que nos ayuda a mejorar su
              funcionalidad.
            </li>
            <li>
              <strong>Publicidad:</strong> para mostrarle anuncios relevantes
              basados en su comportamiento de navegación.
            </li>
          </ul>

          <h2 className="mt-10 text-[20px] font-bold text-[#0a0a3a]">
            4. Tipos de cookies que utilizamos
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-[14px]">
              <thead>
                <tr className="bg-[#f2f7f8]">
                  <th className="border border-neutral-200 px-3 py-2 text-left font-semibold">
                    Tipo de cookie
                  </th>
                  <th className="border border-neutral-200 px-3 py-2 text-left font-semibold">
                    Propósito
                  </th>
                  <th className="border border-neutral-200 px-3 py-2 text-left font-semibold">
                    Duración
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-neutral-200 px-3 py-2">
                    Cookies esenciales
                  </td>
                  <td className="border border-neutral-200 px-3 py-2">
                    Permiten la navegación y el uso de las funciones básicas
                    del sitio web.
                  </td>
                  <td className="border border-neutral-200 px-3 py-2">
                    Sesión o persistente
                  </td>
                </tr>
                <tr>
                  <td className="border border-neutral-200 px-3 py-2">
                    Cookies de rendimiento
                  </td>
                  <td className="border border-neutral-200 px-3 py-2">
                    Recopilan información sobre el uso del sitio web,
                    ayudándonos a mejorar.
                  </td>
                  <td className="border border-neutral-200 px-3 py-2">
                    Persistente
                  </td>
                </tr>
                <tr>
                  <td className="border border-neutral-200 px-3 py-2">
                    Cookies de funcionalidad
                  </td>
                  <td className="border border-neutral-200 px-3 py-2">
                    Permiten recordar sus elecciones y mejorar la experiencia
                    del usuario.
                  </td>
                  <td className="border border-neutral-200 px-3 py-2">
                    Persistente
                  </td>
                </tr>
                <tr>
                  <td className="border border-neutral-200 px-3 py-2">
                    Cookies de publicidad
                  </td>
                  <td className="border border-neutral-200 px-3 py-2">
                    Se utilizan para entregar anuncios relevantes en otros
                    sitios web.
                  </td>
                  <td className="border border-neutral-200 px-3 py-2">
                    Persistente
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-10 text-[20px] font-bold text-[#0a0a3a]">
            5. Cookies de terceros
          </h2>
          <p className="mt-3">
            En algunas partes de nuestro sitio web, utilizamos cookies
            proporcionadas por terceros. Estas cookies pueden recopilar
            información sobre sus actividades en diferentes sitios web y en
            internet en general. Estas terceras partes incluyen, pero no se
            limitan a:
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1 marker:text-[#88d4ef]">
            <li>
              <strong>Google Analytics:</strong> para análisis de tráfico y
              rendimiento del sitio web.
            </li>
            <li>
              <strong>Facebook Pixel:</strong> para ofrecer anuncios
              personalizados y medir el rendimiento de nuestras campañas
              publicitarias.
            </li>
          </ul>

          <h2 className="mt-10 text-[20px] font-bold text-[#0a0a3a]">
            6. Cómo gestionar sus preferencias
          </h2>
          <p className="mt-3">
            Usted puede controlar y gestionar el uso de cookies a través de la
            configuración de su navegador. La mayoría de los navegadores le
            permiten bloquear o eliminar cookies, aunque esto puede afectar la
            funcionalidad de nuestro sitio web.
          </p>

          <h2 className="mt-10 text-[20px] font-bold text-[#0a0a3a]">
            7. Consentimiento y cambios
          </h2>
          <p className="mt-3">
            Al utilizar nuestro sitio web, usted consiente el uso de cookies de
            acuerdo con esta Política de Cookies. Podemos actualizar esta
            política ocasionalmente para reflejar cambios en nuestras prácticas
            de uso de cookies o en las leyes aplicables. Le notificaremos
            cualquier cambio relevante mediante la publicación de la nueva
            Política de Cookies en nuestro sitio web.
          </p>

          <h2 className="mt-10 text-[20px] font-bold text-[#0a0a3a]">
            8. Contacto
          </h2>
          <p className="mt-3">
            Si tiene alguna pregunta sobre nuestra Política de Cookies o sobre
            cómo gestionamos sus datos personales, por favor, contáctenos a
            través de:
          </p>
          <ul className="mt-4 space-y-1">
            <li>
              <strong>Correo electrónico:</strong>{" "}
              guadalupanoparasiempre@gmail.com
            </li>
            <li>
              <strong>Dirección postal:</strong> C/ San Luís, 13 Bajo Derecha,
              La Laguna, Tenerife, 38108
            </li>
            <li>
              <strong>Teléfono:</strong> 634 330 740
            </li>
          </ul>
        </div>
      </section>
    </SubpageLayout>
  );
}
