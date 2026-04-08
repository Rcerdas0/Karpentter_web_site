"use client"

import { useScrollTop } from "@/hooks/use-scroll-top"
import { Container } from "@/components/ui/container"

export default function PoliticaDevolucionesContent() {
  useScrollTop()

  return (
    <div className="bg-white pb-20 pt-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-center mt-16 mb-8 text-gray-800">Política de Devoluciones</h1>

          <div className="prose prose-lg max-w-none text-justify">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">1. Alcance de la Política</h2>
              <p className="text-gray-600 mb-4">
                Esta política de devoluciones aplica a todos los servicios y productos adquiridos directamente a través
                de Karpentter Cloud Solutions, ya sea mediante nuestra plataforma web, aplicaciones móviles o
                contratación directa.
              </p>
              <p className="text-gray-600">
                Al contratar o adquirir cualquiera de nuestros servicios o productos, el cliente acepta automáticamente
                los términos y condiciones establecidos en esta política.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">2. Período de Garantía</h2>
              <p className="text-gray-600 mb-4">
                Todos nuestros servicios y productos cuentan con un período de garantía de 30 días calendario a partir
                de la fecha de entrega o implementación.
              </p>
              <p className="text-gray-600">
                Durante este período, atenderemos cualquier incidencia relacionada con el funcionamiento, rendimiento o
                calidad del servicio o producto adquirido, siempre que se cumplan las condiciones especificadas en esta
                política.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">3. Condiciones para Aceptar Devoluciones</h2>
              <p className="text-gray-600 mb-4">
                Aceptaremos solicitudes de devolución o compensación en los siguientes casos:
              </p>
              <ul className="list-disc pl-6 mb-4 text-gray-600">
                <li className="mb-2">
                  Servicios que no cumplan con las especificaciones acordadas en el contrato o descripción del servicio.
                </li>
                <li className="mb-2">
                  Errores técnicos o de funcionamiento que impidan el uso adecuado del servicio o producto.
                </li>
                <li className="mb-2">
                  Incumplimiento demostrable de los niveles de servicio (SLA) establecidos en el contrato.
                </li>
                <li className="mb-2">
                  Productos digitales que presenten defectos o no funcionen según lo especificado.
                </li>
              </ul>
              <p className="text-gray-600">No se aceptarán devoluciones en los siguientes casos:</p>
              <ul className="list-disc pl-6 text-gray-600">
                <li className="mb-2">
                  Servicios personalizados que hayan sido desarrollados según las especificaciones proporcionadas por el
                  cliente.
                </li>
                <li className="mb-2">
                  Servicios que ya hayan sido completamente entregados y aprobados por el cliente.
                </li>
                <li className="mb-2">
                  Productos o servicios cuyo mal funcionamiento se deba a un uso inadecuado por parte del cliente.
                </li>
                <li className="mb-2">Licencias de software de terceros una vez que hayan sido activadas.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">4. Proceso de Devolución</h2>
              <p className="text-gray-600 mb-4">Para solicitar una devolución, el cliente deberá seguir estos pasos:</p>
              <ol className="list-decimal pl-6 text-gray-600">
                <li className="mb-2">
                  Contactar a nuestro equipo de soporte a través del correo electrónico{" "}
                  <strong>soporte@karpentter.com</strong> o mediante el formulario de contacto disponible en nuestra
                  plataforma.
                </li>
                <li className="mb-2">
                  Proporcionar el número de orden, factura o contrato relacionado con el servicio o producto.
                </li>
                <li className="mb-2">
                  Describir detalladamente el motivo de la solicitud de devolución, incluyendo evidencia cuando sea
                  posible (capturas de pantalla, registros de error, etc.).
                </li>
                <li className="mb-2">
                  Nuestro equipo evaluará la solicitud y responderá en un plazo máximo de 5 días hábiles.
                </li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">5. Opciones de Resolución</h2>
              <p className="text-gray-600 mb-4">
                Dependiendo de la naturaleza del problema, ofreceremos alguna de las siguientes soluciones:
              </p>
              <ul className="list-disc pl-6 text-gray-600">
                <li className="mb-2">Corrección o reparación del servicio o producto sin costo adicional.</li>
                <li className="mb-2">Reemplazo del servicio o producto por uno equivalente o superior.</li>
                <li className="mb-2">Crédito para futuros servicios o productos.</li>
                <li className="mb-2">Reembolso parcial o total del monto pagado, según corresponda.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">6. Gastos de Envío y Devolución</h2>
              <p className="text-gray-600 mb-4">
                En caso de productos físicos o servicios que requieran desplazamiento:
              </p>
              <ul className="list-disc pl-6 text-gray-600">
                <li className="mb-2">
                  Si la devolución se debe a un error por nuestra parte, asumiremos todos los gastos relacionados con la
                  devolución y reenvío.
                </li>
                <li className="mb-2">
                  Si la devolución se debe a una preferencia del cliente sin que exista un defecto o incumplimiento de
                  nuestra parte, el cliente deberá asumir los gastos de devolución.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">7. Modificaciones a la Política</h2>
              <p className="text-gray-600">
                Karpentter Cloud Solutions se reserva el derecho de modificar esta política de devoluciones en cualquier
                momento. Las modificaciones entrarán en vigor desde su publicación en nuestra plataforma y aplicarán
                para los servicios o productos adquiridos a partir de esa fecha.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">8. Contacto</h2>
              <p className="text-gray-600">
                Para cualquier consulta relacionada con esta política de devoluciones, puede contactarnos a través del
                correo electrónico <strong>info@karpentter.com</strong> o llamando al <strong>+506 4070-0955</strong>.
              </p>
            </section>

            <div className="bg-gray-100 p-6 rounded-lg mt-10">
              <p className="text-sm text-gray-500 italic">Última actualización: Mayo 2024</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
