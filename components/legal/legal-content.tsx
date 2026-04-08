import { useScrollTop } from "@/hooks/use-scroll-top"
import { Container } from "@/components/ui/container"

export default function LegalContent() {
  useScrollTop()
  return (
    <div className="bg-white py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">Información Legal</h1>
          <p className="text-gray-500 text-center mb-12">Última actualización: 1 de mayo de 2024</p>

          <div className="prose prose-lg max-w-none text-justify">
            <h2 className="text-2xl font-semibold mt-8 mb-4">Información de Patentes</h2>
            <p>
              Las características y servicios dentro de los productos de Karpentter Cloud Solutions S.R.L.
              ("Karpentter") pueden estar sujetos a patentes pendientes y emitidas asignadas a Karpentter.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Información de Marcas Registradas</h2>
            <p>
              Karpentter, el logotipo de Karpentter, y otros nombres de productos y servicios mencionados en este sitio
              son marcas registradas y/o marcas de servicio registradas de Karpentter Cloud Solutions S.R.L. en Costa
              Rica y otros países. Todas las demás marcas comerciales son propiedad de sus respectivos dueños.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Información de Derechos de Autor</h2>
            <p>
              Los productos, servicios, contenido web y materiales relacionados de Karpentter (colectivamente,
              "Ofertas") son propiedad de Karpentter y/o sus licenciantes, y todos los derechos sobre dichas Ofertas
              están reservados por Karpentter y/o sus licenciantes. Para obtener información sobre el permiso para usar
              pantallas y otro contenido, por favor contacte a nuestro equipo legal en legal@karpentter.com.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Notificación de Infracción de Propiedad Intelectual</h2>
            <p>
              Karpentter respeta los derechos de propiedad intelectual de terceros y espera que los usuarios de nuestras
              Ofertas hagan lo mismo. Las personas que crean que su propiedad intelectual ha sido utilizada de una
              manera que pueda constituir una infracción y es accesible a través de una Oferta de Karpentter pueden
              notificarnos contactando a nuestro Agente Designado:
            </p>
            <blockquote>
              Karpentter Cloud Solutions S.R.L.
              <br />
              Attn: Departamento Legal
              <br />
              San José, Costa Rica
              <br />
              Correo electrónico: legal@karpentter.com
            </blockquote>
            <p>
              Las notificaciones o consultas que no se relacionen con reclamaciones de infracción de propiedad
              intelectual no serán revisadas ni respondidas.
            </p>
            <p>
              Antes de enviar una notificación, puede comunicarse con la persona o entidad que cree que infringe sus
              derechos. Es posible que pueda resolver el problema directamente con ellos sin contactar a Karpentter.
              Cualquier información proporcionada a Karpentter en una notificación de infracción, incluida su
              información de contacto, puede ser enviada a la persona o entidad que proporcionó los materiales
              supuestamente infractores.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Riesgo de Pérdida</h2>
            <p>
              Todos los artículos comprados y enviados desde Karpentter se cumplen de conformidad con un contrato de
              envío entre Karpentter y nuestros transportistas. Esto significa que tanto el riesgo de pérdida como el
              título de dichos artículos pasan a usted tras nuestra entrega de los artículos al transportista.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Licencias</h2>
            <p>
              Para los términos de licencia de software de las Ofertas de Karpentter, consulte la página de Términos y
              Condiciones.
            </p>
            <p>
              Para información de licencias relacionada con los servicios ofrecidos por Karpentter, consulte la página
              de Licencias.
            </p>
            <p>
              Para los términos de servicio de los productos de nómina independientes que utilizan los servicios de
              transmisión de dinero con licencia, consulte los Avisos Legales de Nómina Independiente de Karpentter.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Descripción de Servicios</h2>
            <p>
              Karpentter ofrece diferentes paquetes de servicios diseñados para satisfacer las necesidades específicas
              de diferentes tipos de negocios. A continuación se describen los servicios incluidos en cada paquete:
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Paquete BÁSICO</h3>
            <p>Dirigido a: Independientes y micro-negocios</p>
            <p>Servicios principales:</p>
            <ul>
              <li>Emisión/recepción de facturación electrónica</li>
              <li>Contabilidad general simplificada (1 usuario, 1 empresa)</li>
              <li>IA lite → clasificación automática básica + conciliación bancaria simple</li>
              <li>Reportes esenciales (P&L, balance, impuestos mensuales)</li>
              <li>Soporte técnico por chat/email</li>
            </ul>
            <p>La asesoría profesional se vende por separado para este paquete.</p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Paquete PRO</h3>
            <p>Dirigido a: PYMES (en crecimiento)</p>
            <p>Incluye todos los servicios del paquete BÁSICO, más:</p>
            <ul>
              <li>Módulos completos: CxC, CxP, bancos, inventarios, POS, nómina local, proyectos</li>
              <li>Facturación electrónica ilimitada</li>
              <li>IA completa → alertas de flujo de caja y proyecciones</li>
              <li>Cierre contable mensual + reporte automático</li>
              <li>2 horas/mes de asesoría contable-fiscal incluida + reunión trimestral</li>
              <li>Hasta 5 usuarios / 3 empresas</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">Paquete PREMIUM</h3>
            <p>Dirigido a: Empresas medianas-grandes</p>
            <p>Incluye todos los servicios del paquete PRO, más:</p>
            <ul>
              <li>
                Módulos avanzados: consolidación multi-país, IFRS 16 arrendamientos, activos fijos, API abierta, BI con
                IA predictiva
              </li>
              <li>Integraciones personalizadas (ERP, e-commerce, bancos)</li>
              <li>CFO virtual & firma semestral de EEFF por CPA</li>
              <li>Revisión de resultados mensual, soporte 24/7 priorizado</li>
              <li>Usuarios y entidades ilimitados</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Soporte</h2>
            <p>
              Para consultas relacionadas con licencias y soporte de productos, consulte nuestro Centro de Soporte de
              Karpentter.
            </p>
            <ul>
              <li>Consultas sobre Asesoría Profesional</li>
              <ul className="pl-6">
                <li>
                  Para preguntas relacionadas con nuestros servicios de asesoría profesional, por favor contacte a
                  nuestro equipo de soporte a través de soporte@karpentter.com.
                </li>
                <li>
                  Para conectarse con un asesor profesional de Karpentter, puede realizar una búsqueda en nuestra
                  plataforma. Nota: Los asesores profesionales de Karpentter no son empleados de Karpentter y sus
                  acciones, opiniones y posiciones no necesariamente representan las de Karpentter.
                </li>
              </ul>
              <li>Consultas sobre la Plataforma de Socios de Karpentter</li>
              <ul className="pl-6">
                <li>
                  Para preguntas relacionadas con el programa de la Plataforma de Socios de Karpentter, por favor
                  contacte a Soporte para Desarrolladores.
                </li>
              </ul>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Otra Ayuda</h2>
            <p>
              Por favor, consulte nuestra página de{" "}
              <a href="/contact" className="text-blue-600 hover:underline">
                contacto
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </div>
  )
}
