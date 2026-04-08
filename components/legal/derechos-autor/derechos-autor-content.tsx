"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Container } from "@/components/ui/container"

export default function DerechosAutorContent() {
  // Asegurarse de que la página comience desde el inicio
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <Container className="py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Política de Derechos de Autor</h1>

        <div className="prose prose-lg max-w-none text-justify">
          <p className="text-lg mb-6">Última actualización: 4 de mayo de 2024</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Titularidad de los Derechos de Autor</h2>
            <p>
              Todo el contenido presente en el sitio web de Karpentter Cloud Solutions S.R.L. ("Karpentter"),
              incluyendo, pero no limitado a, textos, gráficos, logotipos, iconos, imágenes, clips de audio, descargas
              digitales, compilaciones de datos y software, es propiedad de Karpentter o de sus proveedores de contenido
              y está protegido por las leyes de derechos de autor de Costa Rica y los tratados internacionales
              aplicables.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Protección del Software</h2>
            <p>
              El software de Karpentter, incluyendo pero no limitado a aplicaciones, código, diseños y algoritmos, está
              protegido por derechos de autor. Está prohibida la reproducción, modificación, distribución, transmisión,
              republicación, exhibición o ejecución del software sin el permiso expreso por escrito de Karpentter.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Uso Autorizado del Contenido</h2>
            <p>
              Se autoriza la visualización y descarga de los materiales de este sitio únicamente para uso personal, no
              comercial, siempre que se mantengan intactos todos los avisos de derechos de autor y propiedad
              intelectual. No se permite modificar los materiales de este sitio de ninguna manera ni reproducir, exhibir
              públicamente, ejecutar, distribuir o utilizar los materiales para cualquier propósito público o comercial
              sin el permiso expreso por escrito de Karpentter.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Licencias de Software</h2>
            <p>
              El software que está disponible para su descarga desde este sitio está licenciado de acuerdo con los
              términos del acuerdo de licencia de software aplicable. El uso de dicho software está gobernado por los
              términos del acuerdo de licencia que acompaña o está incluido con el software. No instale ni utilice
              ningún software a menos que esté de acuerdo con los términos del acuerdo de licencia aplicable.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Contenido Generado por Usuarios</h2>
            <p>
              Al enviar, publicar o transmitir cualquier contenido a Karpentter, usted otorga a Karpentter una licencia
              mundial, no exclusiva, libre de regalías, sublicenciable y transferible para usar, reproducir, distribuir,
              preparar trabajos derivados, mostrar y ejecutar dicho contenido en relación con los servicios
              proporcionados por Karpentter y su negocio, incluyendo, sin limitación, para promocionar y redistribuir
              parte o la totalidad del servicio.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Materiales de Terceros</h2>
            <p>
              Karpentter puede utilizar materiales de terceros en su sitio web o servicios. Estos materiales están
              protegidos por derechos de autor y son propiedad de sus respectivos titulares. Karpentter utiliza estos
              materiales con la autorización correspondiente o bajo las excepciones permitidas por la ley de derechos de
              autor.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Procedimiento para Reclamaciones de Infracción</h2>
            <p>
              Si usted cree que su trabajo ha sido copiado de una manera que constituye una infracción de derechos de
              autor, por favor proporcione a nuestro agente de derechos de autor la siguiente información:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>
                Una firma electrónica o física de la persona autorizada para actuar en nombre del propietario del
                derecho de autor.
              </li>
              <li>Una descripción del trabajo protegido por derechos de autor que usted afirma ha sido infringido.</li>
              <li>Una descripción de dónde se encuentra el material que usted afirma está infringiendo en el sitio.</li>
              <li>Su dirección, número de teléfono y dirección de correo electrónico.</li>
              <li>
                Una declaración suya de que cree de buena fe que el uso disputado no está autorizado por el propietario
                de los derechos de autor, su agente o la ley.
              </li>
              <li>
                Una declaración suya, hecha bajo pena de perjurio, de que la información anterior en su notificación es
                precisa y que usted es el propietario de los derechos de autor o está autorizado para actuar en nombre
                del propietario.
              </li>
            </ul>
            <p className="mt-4">
              Nuestro agente de derechos de autor para notificaciones de reclamaciones de infracción de derechos de
              autor puede ser contactado en:{" "}
              <a href="mailto:legal@karpentter.com" className="text-blue-600 hover:underline">
                legal@karpentter.com
              </a>
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Consecuencias de la Infracción</h2>
            <p>
              Karpentter se reserva el derecho de terminar el acceso a sus servicios a cualquier usuario que infrinja
              repetidamente los derechos de autor. Además, los infractores pueden estar sujetos a responsabilidad civil
              y penal según las leyes aplicables.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Protección de Marcas Comerciales</h2>
            <p>
              Además de los derechos de autor, Karpentter también protege sus marcas comerciales. Los nombres, logotipos
              y marcas de Karpentter no pueden ser utilizados sin el permiso previo por escrito de Karpentter, excepto
              para identificar los productos o servicios de la empresa.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Actualizaciones a esta Política</h2>
            <p>
              Karpentter se reserva el derecho de modificar esta política de derechos de autor en cualquier momento. Las
              modificaciones entrarán en vigor inmediatamente después de su publicación en el sitio web. Se recomienda a
              los usuarios revisar periódicamente esta política para estar informados de cualquier cambio.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. Contacto</h2>
            <p>Si tiene alguna pregunta sobre esta política de derechos de autor, puede contactarnos en:</p>
            <p className="mt-2">
              Karpentter Cloud Solutions S.R.L.
              <br />
              San José, Costa Rica
              <br />
              <a href="mailto:legal@karpentter.com" className="text-blue-600 hover:underline">
                legal@karpentter.com
              </a>
              <br />
              +506 4070-0955
            </p>
          </section>

          <div className="mt-12 pt-6 border-t border-gray-200">
            <Link href="/legal" className="text-blue-600 hover:underline">
              ← Volver a Legal
            </Link>
          </div>
        </div>
      </div>
    </Container>
  )
}
