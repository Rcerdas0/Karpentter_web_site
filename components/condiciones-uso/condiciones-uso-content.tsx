"use client"

import { useScrollTop } from "@/hooks/use-scroll-top"
import { Container } from "@/components/ui/container"
import { useEffect } from "react"

export default function CondicionesUsoContent() {
  useScrollTop()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-white py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">Condiciones de Uso</h1>
          <p className="text-gray-500 text-center mb-12">Última actualización: 1 de mayo de 2024</p>

          <div className="prose prose-lg max-w-none text-justify">
            <h2 className="text-2xl font-semibold mt-8 mb-4">Introducción y Descripción General</h2>
            <p>
              Gracias por elegir Karpentter. Proporcionamos una plataforma (la "Plataforma") que abarca una variedad de
              servicios relacionados con soluciones contables, financieras y de facturación electrónica en la nube.
              Ofrecemos diferentes paquetes de servicios (Karpentter Lite™, PRO y PREMIUM) diseñados para satisfacer las
              necesidades de diferentes tipos de negocios, desde independientes y microempresas hasta empresas medianas
              y grandes. Karpentter, junto con cualquier empresa matriz, subsidiaria, afiliada o relacionada, se
              denominan en estas disposiciones como "Karpentter" o "nosotros".
            </p>
            <p>
              Cuando utiliza la Plataforma, establece un contrato vinculante con nosotros. Cada sección del acuerdo
              comienza con una anotación en cursiva que tiene como objetivo ayudarle a navegar por el acuerdo. Las
              anotaciones no resumen completamente el acuerdo, por lo que debe leer cada sección cuidadosamente y en su
              totalidad. También hemos <strong>resaltado</strong> algunas áreas que hablan sobre derechos legales
              importantes, y debe asegurarse de leer esas secciones con atención.
            </p>
            <p>
              Si usted es una persona que actúa en nombre de su empresa o cliente, acepta estas disposiciones en su
              nombre y el término "usted" se referirá a usted, su empresa o su cliente.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Aceptación de Estos Términos</h2>
            <p className="italic">
              Necesita aceptar estos términos para usar nuestra Plataforma. Al usar la Plataforma, nos está dando
              instrucciones para compartir sus datos en nuestra Plataforma con fines de marketing, elegibilidad y otros
              propósitos descritos en nuestra Política de Privacidad, de acuerdo con la ley aplicable.
            </p>
            <p>Para acceder y/o utilizar la Plataforma, usted reconoce y acepta:</p>
            <ul className="list-disc pl-6">
              <li>
                Los términos y condiciones de este acuerdo ("Acuerdo"), que incluye nuestra Política de Privacidad;
              </li>
              <li>La versión actual de los términos establecidos en esta página;</li>
              <li>
                Cualquier disposición y condición adicional proporcionada por separado para su uso de la Plataforma;
              </li>
              <li>Que tiene al menos 18 años de edad;</li>
              <li>Que es capaz de formar un contrato vinculante con Karpentter;</li>
              <li>Que no está prohibido usar la Plataforma según las leyes y regulaciones de su jurisdicción.</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Su Información Personal</h2>
            <p className="italic">
              Queremos ser transparentes sobre cómo usamos la información personal y sobre sus derechos en nuestra
              Política de Privacidad. Solo debe proporcionarnos información personal de otros si ha recibido permiso
              para hacerlo.
            </p>
            <p>
              Usted acepta que Karpentter puede usar y mantener su información personal de acuerdo con la Política de
              Privacidad de Karpentter y cualquier cambio publicado por Karpentter.
            </p>
            <p>
              En la medida en que le permitamos ingresar información personal (según se define en la ley aplicable)
              sobre otras personas que no sean usted, declara y garantiza que ha cumplido con todas las leyes aplicables
              y ha recibido la autorización o consentimiento adecuados para permitirnos recopilar y procesar dicha
              información para operar nuestro negocio, de acuerdo con nuestra Política de Privacidad.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Cambios</h2>
            <p className="italic">
              Los cambios ocurren. Cuando ocurran, actualizaremos este Acuerdo. Si los cambios son importantes, es
              posible que deba aceptarlos para seguir usando la Plataforma. Del mismo modo, puede haber circunstancias
              en las que necesitemos actualizar o descontinuar la Plataforma.
            </p>
            <p>
              Podemos modificar las disposiciones de este Acuerdo en cualquier momento. Podemos notificarle dichas
              modificaciones publicándolas a través de la Plataforma o en nuestro sitio web o por otros medios. Es
              importante que revise este Acuerdo cada vez que lo modifiquemos porque su uso continuado de la Plataforma
              indica su aceptación de las modificaciones.
            </p>
            <p>
              En algunos casos, es posible que deba aceptar los cambios a este Acuerdo para continuar usando la
              Plataforma. Si no está de acuerdo con los cambios, puede dejar de usar la Plataforma o cancelar su cuenta.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Sus Derechos para Usar la Plataforma</h2>
            <p className="italic">
              Puede usar nuestra Plataforma para su propio uso personal y legal o según lo permitido en este Acuerdo.
            </p>
            <p>
              Puede acceder y utilizar la Plataforma únicamente para sus propios fines internos, legales y no
              comerciales.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Descripción de Servicios</h2>
            <p className="italic">
              Karpentter ofrece diferentes paquetes de servicios diseñados para satisfacer las necesidades específicas
              de diferentes tipos de negocios. A continuación se describen los servicios incluidos en cada paquete.
            </p>
            <p>Karpentter ofrece los siguientes paquetes de servicios, todos multi-país y en la nube:</p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Karpentter Lite™</h3>
            <p>Dirigido a: Independientes y personas físicas con actividad lucrativa</p>
            <p>Karpentter Lite™ ofrece las siguientes funcionalidades:</p>
            <ul className="list-disc pl-6">
              <li>
                Emisión de Facturas: Genere facturas electrónicas en cumplimiento con las exigencias legales de la
                Dirección General de Tributación.
              </li>
              <li>
                Envío automático de Facturas: Envíe sus facturas al instante, en forma totalmente automática y sin
                necesidad de descargar, adjuntar o enviar la factura por correo.
              </li>
              <li>
                Reportes diversos sobre la facturación: Consulte sus facturas por fecha, monto, cliente, estado, etc., y
                prepare reportes informativos con la información que requiera.
              </li>
              <li>
                Resguardo de los documentos: Mantenemos un respaldo de los documentos digitales según lo establece
                nuestra legislación, cumpliendo con los requisitos de la Dirección General de Tributación.
              </li>
              <li>
                Listado de productos y servicios: El sistema permite almacenar el listado de productos y servicios
                utilizados, para que el proceso de facturación sea más ágil y rápido.
              </li>
              <li>
                Facturas pendientes de emitir: Nuestro sistema permite guardar las facturas antes de ser emitidas, para
                que no sea necesario volver a empezar desde el inicio, sino proseguir desde el punto donde se quedó.
              </li>
              <li>
                Factura Personalizada: A las facturas puede agregarse un logotipo, colores, tipos de letra, imágenes,
                banners y otros elementos que permiten personalizar la imagen que estarán recibiendo sus clientes.
              </li>
              <li>
                Recepción de Facturas: El sistema permite realizar la recepción de facturas para poder aceptarlas o
                rechazarlas según los lineamientos de la DGT.
              </li>
              <li>
                Facturación recurrente: La facturación recurrente permite facilitar aquellos trámites que se repiten
                periódicamente, para que la operación de facturar sea más sencilla.
              </li>
              <li>
                Buscador avanzado: El sistema permite realizar búsquedas avanzadas de los documentos requeridos,
                utilizando diversos filtros de todo tipo.
              </li>
              <li>
                Notas de Crédito y de Débito: El sistema permite emitir Facturas Electrónicas, Tiquetes Electrónicos,
                Notas de Débito y Notas de Crédito, cumpliendo con todas las regulaciones.
              </li>
              <li>
                Adjuntar Documentos: El sistema de Facturación Electrónica permite adjuntar un documento de imagen a la
                factura electrónica.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">Funcionalidades Avanzadas</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-300 my-4">
                <thead>
                  <tr>
                    <th className="border border-gray-300 px-4 py-2">Función</th>
                    <th className="border border-gray-300 px-4 py-2">Qué hace</th>
                    <th className="border border-gray-300 px-4 py-2">Beneficio inmediato</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Importe automático de facturas de proveedores
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      Conecta con la plataforma Karpentter Lite ☁️ y descarga XML/PDF sin intervención.
                    </td>
                    <td className="border border-gray-300 px-4 py-2">Ahorra tiempo y evita errores de digitación.</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">Clasificación IA Lite</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Identifica tipo de gasto, proveedor y categoría contable en segundos.
                    </td>
                    <td className="border border-gray-300 px-4 py-2">Libera al usuario de la codificación manual.</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Libro contable simplificado <span className="text-sm italic">(≤ ₡25 M anuales de ingresos)</span>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      Registra ingresos-gastos, genera asientos automáticos y aplica prorrata de IVA.
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      Cumple con la normativa para personas físicas con actividad lucrativa.
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">Declaraciones automáticas</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Calcula y presenta: D-104 IVA, D-101 Renta, D-125 Inmobiliario, D-149 Mobiliario y D-151
                      Proveedores.
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      Evita formularios manuales y reduce riesgo de multas.
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">Estados financieros 100% listos</td>
                    <td className="border border-gray-300 px-4 py-2">
                      P & L, Balance general, Cambios en Patrimonio y Flujo de caja (método indirecto).
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      Información bancaria/lista para invertir o solicitar crédito.
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">Gestión de periodos</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Permite abrir/cerrar periodos, asientos recurrentes y facturación periódica.
                    </td>
                    <td className="border border-gray-300 px-4 py-2">Orden fiscal y trazabilidad.</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">Gestión de cobros ligera</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Controla saldos de clientes, recordatorios y estado de cuenta.
                    </td>
                    <td className="border border-gray-300 px-4 py-2">Mejora el flujo de efectivo.</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">Activos fijos</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Alta, depreciación y control básico conforme a ley.
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      Siempre listo para D-101 y estados financieros.
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">Dashboards en tiempo real</td>
                    <td className="border border-gray-300 px-4 py-2">
                      • Crédito fiscal vs. gasto
                      <br />• IVA cobrado vs. pagado
                      <br />• Borradores de declaraciones
                      <br />• Ingreso/Gasto mensual y comparativo
                      <br />• Estimación de Renta
                    </td>
                    <td className="border border-gray-300 px-4 py-2">Decisiones rápidas sin hojas de cálculo.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3">Limitaciones y Condiciones Especiales</h3>
            <p>
              <strong>
                Karpentter Lite™ está diseñado exclusivamente para profesionales independientes y personas físicas con
                actividad lucrativa.
              </strong>{" "}
              El sistema permite únicamente un usuario y no debe ser utilizado para múltiples empresas. Esta versión
              está optimizada para contribuyentes bajo regímenes simplificados o con ingresos anuales por debajo de los
              umbrales establecidos en cada jurisdicción.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">
              10.1 Límites de ingresos, tarifa base y factor de recargo
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-300 my-4 text-sm">
                <thead>
                  <tr>
                    <th className="border border-gray-300 px-2 py-1">País</th>
                    <th className="border border-gray-300 px-2 py-1">
                      Tarifa mensual Karpentter Lite (sin IVA ni tributos locales)
                    </th>
                    <th className="border border-gray-300 px-2 py-1">
                      Umbral anual 2025 para permanencia en régimen simplificado
                    </th>
                    <th className="border border-gray-300 px-2 py-1">Fundamento normativo que fija el umbral</th>
                    <th className="border border-gray-300 px-2 py-1">Recargo mensual cuando se sobrepase el umbral¹</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Costa Rica</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 38 (₡ 20 700)</td>
                    <td className="border border-gray-300 px-2 py-1">₡ 25 000 000</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Ley 7092 «Impuesto sobre la Renta», art. 15 inciso b) y art. 2 bis; Res. DGT-R-033-2022
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      + 1 × tarifa por cada incremento del 40 % del umbral
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Guatemala</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 16 (Q 126)</td>
                    <td className="border border-gray-300 px-2 py-1">Q 465 381</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Decreto 27-92 «Ley del IVA», art. 48 Ter (Pequeño Contribuyente); Acuerdo SAT 13-2024
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      + 1 × tarifa por cada incremento del 40 % del umbral
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">El Salvador</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 21</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 50 000</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Art. 119 Ley del Impuesto sobre la Renta; Art. 4-A Ley del IVA
                    </td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Honduras</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 14 (L 342)</td>
                    <td className="border border-gray-300 px-2 py-1">L 1 200 000</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Decreto 19-2016 «Monotributo Emprendedor», art. 5
                    </td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Nicaragua</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 12 (C$ 440)</td>
                    <td className="border border-gray-300 px-2 py-1">C$ 1 500 000</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Ley 822 «Concertación Tributaria», art. 86 (Régimen Cuota Fija)
                    </td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Panamá</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 19</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 36 000</td>
                    <td className="border border-gray-300 px-2 py-1">Código Fiscal, art. 701 (Pequeña Empresa)</td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">México</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 19 (MX$ 320)</td>
                    <td className="border border-gray-300 px-2 py-1">MX$ 3 500 000</td>
                    <td className="border border-gray-300 px-2 py-1">LISR art. 206-C «RESICO PF»; RMF 3.13.14-2025</td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Colombia</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 12 (COP 49 000)</td>
                    <td className="border border-gray-300 px-2 py-1">3 500 UVT (aprox. COP 174 297 000)</td>
                    <td className="border border-gray-300 px-2 py-1">ET art. 437-A; Res. DIAN 000220-2023</td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">República Dominicana</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 17 (RD$ 958)</td>
                    <td className="border border-gray-300 px-2 py-1">RD$ 15 000 000</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Ley 11-92 art. 50 (Régimen Simplificado de Tributación)
                    </td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Perú</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 15 (S/ 54)</td>
                    <td className="border border-gray-300 px-2 py-1">S/ 96 000</td>
                    <td className="border border-gray-300 px-2 py-1">D.S. 104-2020-EF «Nuevo RUS» art. 1</td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Chile</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 10 (CLP 9 400)</td>
                    <td className="border border-gray-300 px-2 py-1">CLP 100 000 000</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Ley sobre Impuesto a la Renta art. 14 D N° 8 (ProPyme Transparente)
                    </td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Uruguay</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 24 (UY$ 904)</td>
                    <td className="border border-gray-300 px-2 py-1">UY$ 4 000 000</td>
                    <td className="border border-gray-300 px-2 py-1">T.O. 1996 art. 52 literal E (Monotributo)</td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Brasil</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 28.5 (R$ 135)</td>
                    <td className="border border-gray-300 px-2 py-1">R$ 81 000</td>
                    <td className="border border-gray-300 px-2 py-1">Lei Complementar 123/2006 art. 18-A (MEI)</td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Estados Unidos</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 28.5</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 50 000</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Internal Revenue Code § 448(c) Small-Taxpayer Exception
                    </td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Canadá</td>
                    <td className="border border-gray-300 px-2 py-1">US $ 19 (CA$ 26.6)</td>
                    <td className="border border-gray-300 px-2 py-1">CA$ 30 000</td>
                    <td className="border border-gray-300 px-2 py-1">Excise Tax Act s. 148 (GST/HST Small-Supplier)</td>
                    <td className="border border-gray-300 px-2 py-1">Idem recargo</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm italic">
              ¹ Recargo: cuando los ingresos brutos superen el umbral anual, se añadirá una cuota suplementaria mensual
              igual a la tarifa vigente del país por cada tramo adicional equivalente al 40 % del propio umbral.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">
              10.2 Obligaciones fiscales automatizadas por jurisdicción
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-300 my-4 text-sm">
                <thead>
                  <tr>
                    <th className="border border-gray-300 px-2 py-1">País</th>
                    <th className="border border-gray-300 px-2 py-1">Declaraciones generadas por Karpentter Lite</th>
                    <th className="border border-gray-300 px-2 py-1">Base legal y artículo / formulario</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Costa Rica</td>
                    <td className="border border-gray-300 px-2 py-1">
                      D-104 IVA mensual · D-101 Renta anual · D-125 Capital Inmobiliario · D-149 Capital Mobiliario ·
                      D-151 Clientes-Proveedores
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      Ley 6826 (IVA) arts. 13-16 · Ley 7092 (ISR) arts. 2-5 · Res. DGT-R-48-2020 (formularios)
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Guatemala</td>
                    <td className="border border-gray-300 px-2 py-1">
                      SAT-2237 IVA Pequeño Contribuyente mensual · SAT-1341 ISR Simplificado trimestral · SAT-1879
                      Declaración IFE anual
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      Decreto 27-92 art. 48 Ter; Decreto 10-2012 art. 49; Acuerdo SAT 011-2013
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">El Salvador</td>
                    <td className="border border-gray-300 px-2 py-1">
                      F-07 IVA mensual · F-14 Renta anual · F-930 Anexo de Compras y Ventas · Informe 987-Proveedores
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      Art. 62 LIVA · Art. 113 LIR · Res. DGII 031-2021
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Honduras</td>
                    <td className="border border-gray-300 px-2 py-1">
                      SAR-IVA 113 mensual · D-102 ISR Simplificado anual · DPR-504 Libro de Compras-Ventas
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      Decreto ATSG-19-2016 arts. 6-9 · Acuerdo SAR 171-2023
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Nicaragua</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Formulario 425 IVA mensual · IR-12 Cuota Fija anual · Informe 996-Proveedores
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      Ley 822 arts. 86-88 y 119 · Resol. DGI N° 328-2022
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Panamá</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Formulario 430 IVA quincenal · F-27 Renta Simplificada anual · Informe 03 Proveedores
                    </td>
                    <td className="border border-gray-300 px-2 py-1">Art. 710-A CF · Res. DGI 201-7806-2023</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">México</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Declaración Provis. RESICO PF IVA · Declaración Anual RESICO PF ISR · DIOT v2.8
                    </td>
                    <td className="border border-gray-300 px-2 py-1">LISR 206-C; LIVA 32; RMF 2.8.1.23</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Colombia</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Formato 300 IVA bimestral · Formato 210 Renta anual · Información exógena 1001-1007
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      ET arts. 420-437-A; Ley 2010/2019; Res. DIAN 000124/2021
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Rep. Dom.</td>
                    <td className="border border-gray-300 px-2 py-1">
                      IT-1 IVA mensual · IR-2 Renta anual Persona Física · Reporte 607 (ventas) y 606 (gastos)
                    </td>
                    <td className="border border-gray-300 px-2 py-1">Ley 11-92 arts. 359-363; Norma DGII 07-18</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Perú</td>
                    <td className="border border-gray-300 px-2 py-1">
                      PDT 621 IGV-Renta mensual · Formulario Virtual 1683 RUS · Libros Electrónicos PLE
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      D.S. 162-2020-EF; Ley 28424; Res. SUNAT 002-2023
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Chile</td>
                    <td className="border border-gray-300 px-2 py-1">
                      F-29 IVA mens.+PPM · F-22 Renta anual ProPyme · Registro de Compras y Ventas (RCV)
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      DL 825 arts. 64-65; DL 824 art. 14 D; Res. SII 74-2022
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Uruguay</td>
                    <td className="border border-gray-300 px-2 py-1">
                      F-2170 IVA pequeño empresario · IRPF Servicio Personal anual · Reporte 222 Declaración Compras
                    </td>
                    <td className="border border-gray-300 px-2 py-1">TO 1996 arts. 52-E y 58; Res. DGI 260/022</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Brasil</td>
                    <td className="border border-gray-300 px-2 py-1">
                      DAS-MEI Simples Mensal · DEFIS anual · NF-e Recepção/Emissão
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      LC 123/2006 arts. 18-A y 25; Res. CGSN 169/2022
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Estados Unidos</td>
                    <td className="border border-gray-300 px-2 py-1">
                      Form 1040-Schedule C · Form 1040-Schedule SE · 1099-NEC e-filing
                    </td>
                    <td className="border border-gray-300 px-2 py-1">IRC §§ 1401, 6001 y 6041; Rev. Proc. 2023-33</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-2 py-1">Canadá</td>
                    <td className="border border-gray-300 px-2 py-1">
                      GST34 arc-mensual · T1-General Self-Employed · T2125 Statement of Business
                    </td>
                    <td className="border border-gray-300 px-2 py-1">ETA s. 225; ITA s. 150; IC78-16R4</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Karpentter Lite descarga, valida, consolida, genera y deja en estado "borrador" los formularios indicados
              según la autoridad tributaria competente. La presentación oficial, firma digital y pago siguen siendo
              responsabilidad del usuario.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">10.3 Cobertura funcional (detalle técnico)</h3>
            <ul className="list-disc pl-6">
              <li>
                <strong>Módulo de Documentos Electrónicos:</strong> Recepción automática vía API oficial de cada
                Administración Tributaria con parsing XSD-1.3/UBL 2.1.
              </li>
              <li>
                <strong>Clasificación IA Lite:</strong> Algoritmo Naïve Bayes + Reglas experto entrenado con catálogo de
                cuentas NIIF sección 10; precisión media 93%.
              </li>
              <li>
                <strong>Libro Diario Simplificado:</strong> Generación de asientos conforme NIC 1 y NIC 7, estructura
                dual-moneda (moneda funcional y USD).
              </li>
              <li>
                <strong>Cálculo de prorrata de IVA:</strong> Método de la proporción general, art. 23 Dir. 2006/112/CE
                transpuesta en cada legislación.
              </li>
              <li>
                <strong>Activos Fijos (Lite):</strong> Vida útil y tasas de depreciación parametrizadas por Ley local
                (p.ej. Costa Rica art. 8 Inciso g) 3 Ley 7092, Chile DL 824 art. 31 n°5, etc.).
              </li>
              <li>
                <strong>Gestión de Periodos Fiscales:</strong> Estado OPEN, SOFT-CLOSE, HARD-CLOSE almacenado en
                FiscalPeriod con control de bloqueo de libro mayor.
              </li>
              <li>
                <strong>Dashboards en tiempo real:</strong> Renderizados con OLAP in-memory (DuckDB) sobre cubo
                fact_financial.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">10.4 Exclusiones y responsabilidad</h3>
            <ul className="list-disc pl-6">
              <li>
                <strong>Sin consultoría ni parametrización fiscal personalizada:</strong> Se presta únicamente el
                software bajo modalidad SaaS.
              </li>
              <li>
                <strong>Errores derivados de datos de entrada:</strong> XML corruptos, claves de acceso erróneas,
                inadecuada categorización manual, o cambios legislativos no publicados oficialmente quedan fuera de la
                garantía.
              </li>
              <li>
                <strong>Límite de responsabilidad económico:</strong> Conforme a la cláusula "Limitación de
                Responsabilidad" general, el tope máximo es igual a doce mensualidades del plan contratado en el país de
                uso.
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">10.5 Actualización normativa anual</h3>
            <p>
              Revisión automática de montos, tasas y formularios el 1.º de enero de cada ejercicio o dentro de los 15
              días hábiles siguientes a la publicación oficial en Gaceta, Diario Oficial, Boletín Hacienda o
              equivalente.
            </p>
            <p>
              Comunicación al usuario mediante correo certificado electrónico y banner in-app con antelación mínima de
              30 días a la entrada en vigor.
            </p>
            <p className="mt-4">
              Karpentter Lite queda, así, plenamente descrito dentro de las Condiciones de Uso con abundante detalle
              técnico-jurídico y referencias expresas de cada jurisdicción, cumpliendo la finalidad de otorgar al
              usuario toda la carga informativa y normativa pertinente.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Paquete PRO</h3>
            <p>Dirigido a: PYMES (en crecimiento)</p>
            <p>Incluye todos los servicios del Karpentter Lite™, más:</p>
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

            <h3 className="text-xl font-semibold mt-6 mb-3">
              Karpentter QuickTax™ – Descargos y Limitación Específica de Responsabilidad
            </h3>
            <h4 className="text-lg font-medium mt-4 mb-2">Naturaleza informativa de la herramienta</h4>
            <p>
              Karpentter QuickTax™ (en adelante, "QuickTax") se ofrece exclusivamente como un módulo automatizado de
              cálculo, pre-validación y confección de declaraciones tributarias. QuickTax no constituye asesoría fiscal,
              contable, financiera ni legal, ni reemplaza la revisión profesional exigida por las legislaciones
              nacionales o por los principios contables generalmente aceptados (NIIF, IFRS, US GAAP u otros).
            </p>

            <h4 className="text-lg font-medium mt-4 mb-2">Responsabilidad del usuario</h4>
            <p>
              a. <strong>Verificación de datos.</strong> Usted es el único responsable de (i) la integridad y veracidad
              de la información suministrada a QuickTax™, (ii) la selección de los parámetros fiscales (tasas,
              exenciones, regímenes especiales) aplicables a su caso y (iii) la validación final de cada declaración
              antes de su presentación a la autoridad competente.
            </p>
            <p>
              b. <strong>Cumplimiento local.</strong> Debe asegurarse de que el uso de QuickTax™ se adecua a la
              normativa fiscal, de facturación electrónica y de protección de datos vigente en su jurisdicción
              (incluyendo, sin limitarse a, Ley No. 9635 CRS para Costa Rica, Código Fiscal de la Federación MX,
              Estatuto Tributario CO, Internal Revenue Code US, etc.).
            </p>
            <p>
              c. <strong>Consultoría independiente.</strong> Karpentter le recomienda obtener asesoría de un contador
              público autorizado o profesional fiscal colegiado antes de basarse, total o parcialmente, en los cálculos
              o recomendaciones generadas por QuickTax™.
            </p>

            <h4 className="text-lg font-medium mt-4 mb-2">Ausencia de garantía de exactitud absoluta</h4>
            <p>
              Aunque Karpentter despliega algoritmos de aprendizaje automático, reglas fiscales versionadas y
              validadores sintácticos/semánticos conforme a los esquemas XSD oficiales de cada país, no garantiza que
              QuickTax™ esté libre de errores materiales, omisiones, desfases normativos, incompatibilidades de
              plataforma o interpretaciones divergentes de la ley.
            </p>

            <h4 className="text-lg font-medium mt-4 mb-2">Limitación de responsabilidad ampliada</h4>
            <p>
              Sin perjuicio de la cláusula general de "Limitación de Responsabilidad" incluida supra, Karpentter—junto
              con sus directores, empleados, filiales, licenciatarios y proveedores—no será responsable, en ninguna
              circunstancia, por:
            </p>
            <ul className="list-disc pl-6">
              <li>
                Multas, recargos, intereses, ajustes de determinación de oficio, clausuras, sanciones penales o
                administrativas derivadas de una presentación realizada (o no realizada) con QuickTax™.
              </li>
              <li>
                Cualquier perjuicio económico directo, indirecto, incidental, consecuente, emergente o punitivo que
                surja de la utilización, imposibilidad de utilización o interpretación de QuickTax™.
              </li>
              <li>
                Pérdida de datos o corrupción de expedientes electrónicos causada por virus, fallas de red, cortes de
                energía, interrupciones del proveedor de servicios en la nube, o eventos de fuerza mayor.
              </li>
            </ul>
            <p>
              La responsabilidad total agregada de Karpentter relacionada con QuickTax™, por cualquier concepto y para
              todos los países en conjunto, no excederá en ningún caso el importe equivalente a una (1) mensualidad del
              plan de servicio contratado por usted en la jurisdicción de que se trate.
            </p>

            <h4 className="text-lg font-medium mt-4 mb-2">Actualizaciones normativas y parches</h4>
            <p>
              a. Karpentter se compromete a publicar tax-packs con las modificaciones legales relevantes (p. ej., nuevas
              tablas progresivas, cambios de alícuota de IVA) dentro de un plazo comercialmente razonable desde la
              promulgación oficial.
            </p>
            <p>
              b. La publicación de un tax-pack no releva al usuario de su obligación de verificar boletines,
              resoluciones o criterios de la autoridad fiscal que puedan surgir con posterioridad a la actualización.
            </p>
            <p>
              c. Cuando la autoridad tributaria emita versiones de contingencia o regímenes transitorios, el usuario
              deberá validar que la versión de QuickTax™ empleada sea compatible con tales disposiciones.
            </p>

            <h4 className="text-lg font-medium mt-4 mb-2">Ámbito territorial y conflictos de leyes</h4>
            <p>
              QuickTax™ se distribuye en las jurisdicciones listadas en la tabla de precios vigente. En caso de
              conflicto entre (i) la funcionalidad de QuickTax™, (ii) estas Condiciones de Uso y (iii) la norma
              imperativa local, prevalecerá la norma local. El usuario se compromete a emplear QuickTax™ únicamente en
              los países donde dicha oferta se encuentra autorizada y a no exportar su uso a territorios embargados o
              restringidos por las autoridades de control de sanciones (OFAC, UE, ONU, etc.).
            </p>

            <h4 className="text-lg font-medium mt-4 mb-2">Aceptación expresa</h4>
            <p>
              Al activar o utilizar QuickTax™, usted reconoce haber leído, comprendido y aceptado integralmente las
              disposiciones precedentes, así como las secciones generales de "Descargos de Responsabilidad" y
              "Limitación de Responsabilidad" del presente Acuerdo. Si no acepta estos términos, no debe acceder ni
              utilizar QuickTax™.
            </p>
            <p className="mb-6">
              La presente cláusula complementa y no reemplaza las demás condiciones contractuales y políticas de
              Karpentter. Cualquier modificación futura de QuickTax™ será notificada conforme al apartado "Cambios" de
              este documento.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Cuenta</h2>
            <p className="italic">
              Proporcionará información de cuenta precisa y actualizada y gestionará dicha información de forma segura.
            </p>
            <p>
              Es posible que deba registrarse para obtener una cuenta para usar la Plataforma. Es posible que
              necesitemos verificar su identidad y usted nos autoriza a recopilar información (por ejemplo, fecha de
              nacimiento, dirección) de usted para hacerlo (colectivamente, con toda la información solicitada para
              habilitar su cuenta, "Información de la cuenta"). Proporcionará Información de la cuenta precisa y
              actualizada, y rechazamos cualquier responsabilidad que surja de su incumplimiento. Dicho incumplimiento
              puede limitar aún más su capacidad para usar la Plataforma y afectar la precisión y efectividad de la
              Plataforma.
            </p>
            <p>
              Usted es responsable de administrar de manera segura su Información de la cuenta, incluida cualquier
              contraseña para la Plataforma. Nos notificará inmediatamente si cree que su Información de la cuenta o el
              dispositivo que utiliza para acceder a la Plataforma se ha perdido o ha sido robado, o que alguien está
              usando su cuenta sin su permiso.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Limitaciones de Usuarios y Empresas</h2>
            <p className="italic">
              Cada paquete de servicios tiene limitaciones específicas en cuanto al número de usuarios y empresas que
              pueden acceder y utilizar la Plataforma.
            </p>
            <p>
              El paquete BÁSICO está limitado a 1 usuario y 1 empresa. El paquete PRO permite hasta 5 usuarios y 3
              empresas. El paquete PREMIUM ofrece usuarios y entidades ilimitados. Exceder estas limitaciones puede
              resultar en cargos adicionales o la necesidad de actualizar a un paquete superior.
            </p>
            <p>
              Usted es responsable de administrar el acceso de los usuarios a su cuenta y de garantizar que todos los
              usuarios cumplan con este Acuerdo. Cualquier acción realizada por un usuario asociado a su cuenta se
              considerará realizada por usted y usted será responsable de dichas acciones.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Servicios de Asesoría Profesional</h2>
            <p className="italic">
              Algunos paquetes incluyen servicios de asesoría profesional contable-fiscal, mientras que en otros estos
              servicios se venden por separado.
            </p>
            <p>
              El Karpentter Lite™ no incluye servicios de asesoría profesional, estos se venden por separado. El paquete
              PRO incluye 2 horas/mes de asesoría contable-fiscal y una reunión trimestral. El paquete PREMIUM incluye
              servicios de CFO virtual, firma semestral de estados financieros por CPA y revisión de resultados mensual.
            </p>
            <p>
              Los servicios de asesoría profesional están sujetos a disponibilidad y deben programarse con anticipación.
              Las horas de asesoría no utilizadas en un mes no se acumulan para meses posteriores. Karpentter se reserva
              el derecho de asignar a los profesionales que proporcionarán estos servicios.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Integraciones y API</h2>
            <p className="italic">
              Algunos paquetes ofrecen integraciones con sistemas de terceros y acceso a nuestra API.
            </p>
            <p>
              El paquete PREMIUM incluye acceso a nuestra API abierta e integraciones personalizadas con sistemas ERP,
              plataformas de e-commerce y bancos. El uso de la API y las integraciones está sujeto a términos
              adicionales que se proporcionarán al momento de la implementación.
            </p>
            <p>
              Karpentter no garantiza la compatibilidad con todos los sistemas de terceros y se reserva el derecho de
              modificar, suspender o descontinuar cualquier integración o funcionalidad de la API en cualquier momento.
              Las integraciones personalizadas pueden requerir desarrollo adicional y pueden estar sujetas a cargos
              adicionales.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Inteligencia Artificial y Automatización</h2>
            <p className="italic">
              Nuestros servicios incluyen funcionalidades de inteligencia artificial (IA) y automatización que varían
              según el paquete seleccionado.
            </p>
            <p>
              El Karpentter Lite™ incluye IA lite para clasificación automática básica y conciliación bancaria simple.
              El paquete PRO incluye IA completa con alertas de flujo de caja y proyecciones. El paquete PREMIUM incluye
              BI con IA predictiva avanzada.
            </p>
            <p>
              Las funcionalidades de IA y automatización están diseñadas para asistir en la gestión financiera y
              contable, pero no reemplazan el juicio profesional. Usted es responsable de revisar y verificar los
              resultados generados por estas funcionalidades. Karpentter no garantiza la precisión absoluta de las
              predicciones, clasificaciones o recomendaciones generadas por la IA.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Pago y Cancelaciones</h2>
            <p className="italic">
              Algunos Servicios pueden ser gratuitos, otros pueden tener costos asociados. Para aquellos con costos,
              podemos cobrar a su método de pago por tarifas o por suscripción. Puede cancelar su suscripción en
              cualquier momento (pero es posible que no reciba un reembolso).
            </p>
            <p>
              Algunos Servicios pueden ser gratuitos, otros tienen costos asociados según el paquete seleccionado
              (Karpentter Lite™, PRO o PREMIUM). Para aquellos con costos, podemos cobrar a su método de pago por
              tarifas o por suscripción. Puede cancelar su suscripción en cualquier momento (pero es posible que no
              reciba un reembolso). Los precios de cada paquete están disponibles en nuestra página web y pueden estar
              sujetos a cambios con previo aviso.
            </p>
            <p>
              Podemos requerir el pago de tarifas o un cargo de suscripción por el uso de la Plataforma (o ciertas
              partes de la Plataforma) y usted acepta pagar dichas tarifas. Si se registró para una prueba, es posible
              que deba comprar la Plataforma antes de que finalice la prueba para conservar el acceso a cualquier
              contenido proporcionado o creado a través de la Plataforma.
            </p>
            <p>
              Los pagos se facturarán en pesos costarricenses, y su cuenta se cargará al momento de la compra y cuando
              proporcione su información de pago, a menos que se indique lo contrario en las disposiciones de pago
              aplicables. Si su información de pago no es precisa, actual y completa, podemos suspender o cancelar su
              cuenta.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Contenido y Datos</h2>
            <p className="italic">
              Lo que es suyo sigue siendo suyo, lo que es nuestro sigue siendo nuestro, pero podemos usar la información
              que proporciona para mejorar nuestra Plataforma.
            </p>
            <p>
              Usted es el único responsable de cualquier cosa que escriba, envíe, reciba, comparta o almacene o de
              cualquier dato que ingrese en la Plataforma (colectivamente, su "Contenido"). El Contenido incluye, entre
              otros, datos, información, materiales, texto, gráficos, imágenes, audio, video que se cargan, transmiten,
              publican, generan, almacenan o se ponen a disposición a través de la Plataforma. No tiene la obligación de
              proporcionar ningún contenido a la Plataforma, y es libre de elegir el contenido que desea proporcionar.
              Reconoce que ciertas funcionalidades de la Plataforma pueden depender de la provisión de Contenido y
              pueden no estar disponibles sin dicho Contenido.
            </p>
            <p>
              Su Contenido sigue siendo suyo, lo que significa que conserva cualquier derecho de propiedad intelectual
              que tenga sobre su Contenido. Al compartir su Contenido en la Plataforma, otorga a Karpentter una licencia
              para usar su Contenido, como se describe con más detalle a continuación.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Usos Prohibidos</h2>
            <p className="italic">Esperamos que obedezca la ley y siga ciertas reglas al usar la Plataforma.</p>
            <p>
              Karpentter no aprueba ni respalda ninguna actividad que sea ilegal, viole los derechos de otros, dañe o
              perjudique la reputación de Karpentter, o pueda hacer que Karpentter sea responsable ante un tercero. Como
              mínimo, no puede usar la Plataforma para:
            </p>
            <ul>
              <li>Violar cualquier ley, regulación, orden ejecutiva u ordenanza;</li>
              <li>Publicar, generar o compartir Contenido que sea o pueda ser ilegal o inapropiado;</li>
              <li>Transmitir cualquier virus, troyano u otro software o datos disruptivos o dañinos;</li>
              <li>Enviar cualquier publicidad no solicitada o no autorizada, como spam;</li>
              <li>Hacerse pasar por Karpentter o tergiversar su afiliación con Karpentter;</li>
              <li>
                Reproducir, modificar, revender, licenciar o proporcionar acceso gratuito o no autorizado a la
                Plataforma;
              </li>
              <li>
                Intentar realizar ingeniería inversa, descompilar o desensamblar de cualquier manera cualquier parte de
                la Plataforma;
              </li>
              <li>
                Participar en acceso, monitoreo, interferencia o uso no autorizados de la Plataforma o cuentas,
                información, computadoras, sistemas o redes de terceros;
              </li>
              <li>Usar la Plataforma para archivado general o propósitos de respaldo; o</li>
              <li>
                Alentar o permitir que cualquier otra persona haga cualquiera de lo anterior o viole este Acuerdo de
                otra manera.
              </li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Terminación</h2>
            <p className="italic">
              Puede cancelar su cuenta y Karpentter puede suspender o terminar su uso de la Plataforma. Para
              aplicaciones móviles, eliminar la aplicación puede no cancelar su suscripción o eliminar sus datos.
            </p>
            <p>
              Este Acuerdo es efectivo hasta que expire su suscripción o cancele su cuenta o Karpentter termine este
              Acuerdo (o su cuenta). Karpentter puede terminar este Acuerdo (y su cuenta) o suspender la Plataforma en
              cualquier momento a su discreción.
            </p>
            <p>
              Tenga en cuenta que eliminar una aplicación móvil de Karpentter de su dispositivo puede no cancelar su
              suscripción o eliminar sus datos. Si desea cancelar su suscripción a un Servicio, siga las instrucciones
              del Servicio aplicable.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Efecto de la Terminación</h2>
            <p className="italic">
              Debe dejar de usar la Plataforma una vez que expire su suscripción o cancele su cuenta (o si este Acuerdo
              o su cuenta se termina).
            </p>
            <p>
              Al expirar su suscripción o cancelar su cuenta, o la terminación de su cuenta o este Acuerdo por parte de
              Karpentter, debe dejar de usar inmediatamente la Plataforma y pagar todas las tarifas por la Plataforma
              utilizada. Ninguna expiración o terminación afectará su obligación de pagar todas las tarifas adeudadas o
              que puedan haberse acumulado hasta la fecha efectiva de expiración o terminación o le dará derecho a
              ningún reembolso.
            </p>
            <p>
              Al terminar su suscripción, tendrá acceso limitado a sus datos durante un período de 30 días, durante el
              cual podrá exportar sus datos en formatos estándar. Después de este período, sus datos pueden ser
              eliminados de nuestros sistemas activos, aunque podemos mantener copias de seguridad según lo requiera la
              ley. Los reportes generados durante su suscripción activa seguirán siendo accesibles en formato de solo
              lectura durante este período de 30 días.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Comunicaciones de Karpentter</h2>
            <p className="italic">Podemos contactarlo de vez en cuando para apoyar su uso de la Plataforma.</p>
            <p>
              Para apoyarlo y atenderlo adecuadamente, ocasionalmente necesitamos comunicarnos con usted, y podemos
              hacerlo de diversas maneras, como a través de mensajes de texto, correo electrónico o funcionalidad de
              mensajería en la Plataforma. Queremos brindarle opciones para recibir comunicaciones de nosotros, y como
              tal, puede optar por recibir o no recibir ciertos tipos de comunicaciones de nosotros o registrarse para
              recibir ciertos tipos de mensajes de nosotros, dependiendo de la Plataforma. Deberá notificarnos cualquier
              cambio en sus datos de contacto para asegurarse de que sus preferencias estén actualizadas.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Descargos de Responsabilidad</h2>
            <p className="italic">
              No hacemos ninguna garantía sobre la Plataforma excepto las expresamente establecidas en este Acuerdo.
            </p>
            <p>
              <strong>
                Las únicas garantías que hacemos sobre la Plataforma son (1) las establecidas en este Acuerdo, o (2) las
                proporcionadas bajo las leyes aplicables. La Plataforma se proporciona "tal cual", y no hacemos ninguna
                otra garantía sobre la Plataforma. A menos que lo exija la ley, no proporcionamos garantías implícitas,
                como las garantías implícitas de comerciabilidad, idoneidad para un propósito particular o no
                infracción. No garantizamos que la Plataforma esté libre de errores, sea segura o esté libre de virus u
                otros componentes dañinos. Tampoco proporcionamos ninguna garantía con respecto a la pérdida de datos o
                a la precisión, confiabilidad o disponibilidad de la Plataforma, ni de ningún contenido (incluido
                cualquier Contenido) o información disponible en la Plataforma. Si las exclusiones para garantías
                implícitas no se aplican a usted, cualquier garantía implícita se limita a sesenta (60) días a partir de
                la fecha de compra o entrega de la Plataforma, lo que ocurra primero.
              </strong>
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Limitación de Responsabilidad</h2>
            <p className="italic">
              Nuestra responsabilidad es limitada cuando se trata de problemas que pueda encontrar con nuestra
              Plataforma.
            </p>
            <p>
              Aparte de los derechos y responsabilidades descritos en este Acuerdo y según lo permitido por la ley
              aplicable, Karpentter no será responsable de ninguna pérdida.
            </p>
            <p>
              La responsabilidad total agregada de Karpentter y nuestros proveedores, licenciantes, distribuidores o
              proveedores terceros ("Partes de Karpentter") que surja de o relacionada con este Acuerdo se limita a lo
              mayor de: (1) las tarifas que pagó para usar los Servicios relevantes en los 12 meses anteriores a la
              infracción o (2) $100.
            </p>
            <p>Las Partes de Karpentter no serán responsables de lo siguiente:</p>
            <ul>
              <li>
                Pérdida de datos, ganancias, ingresos, oportunidades de negocio, buena voluntad o ahorros anticipados;
              </li>
              <li>Pérdida indirecta, incidental o consecuente;</li>
              <li>Daños punitivos; o</li>
              <li>
                Daños relacionados con fallas de telecomunicaciones, internet, comunicaciones electrónicas, corrupción,
                seguridad, virus o spyware.
              </li>
            </ul>
            <p>
              Las limitaciones anteriores se aplican incluso si las Partes de Karpentter han sido advertidas de la
              posibilidad de tales daños. Este Acuerdo establece su recurso exclusivo con respecto a la Plataforma y su
              uso.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Obligaciones de Indemnización</h2>
            <p className="italic">
              Si alguien nos demanda porque usó la Plataforma de manera ilegal o no siguió nuestras reglas, usted será
              responsable de cualquier daño que nos cause.
            </p>
            <p>
              Usted indemnizará y eximirá de responsabilidad a las Partes de Karpentter por cualquier pérdida, daño,
              juicio, multa, costos y gastos (incluidos los honorarios legales) en relación con cualquier reclamo que
              surja de o relacionado con su uso ilegal o no autorizado de la Plataforma o violación de este Acuerdo.
              Karpentter se reserva el derecho, a su sola discreción y a su propio costo, de asumir la defensa y control
              exclusivos de cualquier reclamo. Usted acepta cooperar razonablemente según lo solicite Karpentter en la
              defensa de cualquier reclamo.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Términos Generales (Misceláneos)</h2>
            <p>
              Este Acuerdo es el acuerdo completo entre usted y Karpentter y reemplaza todos los entendimientos,
              comunicaciones y acuerdos previos, orales o escritos, con respecto a su tema.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Ley Aplicable</h3>
            <p className="italic">Las leyes de Costa Rica rigen este Acuerdo y cualquier disputa que pueda surgir.</p>
            <p>
              Las leyes de Costa Rica regirán todas las disputas que surjan de o estén relacionadas con la Plataforma,
              este Acuerdo y cualquier Término Adicional, independientemente de las reglas de conflicto de leyes.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Renuncia</h3>
            <p className="italic">
              Si renunciamos a algunos de nuestros derechos bajo este Acuerdo, no significa que renunciamos a nuestros
              derechos en otras circunstancias.
            </p>
            <p>
              El hecho de que Karpentter no actúe o haga cumplir cualquiera de sus derechos no constituye una renuncia a
              ninguno de nuestros derechos. Cualquier renuncia por parte de Karpentter a cualquiera de las disposiciones
              del Acuerdo debe hacerse por escrito y estar firmada por un funcionario debidamente autorizado de
              Karpentter.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Cesión</h3>
            <p className="italic">
              No puede transferir este Acuerdo o su derecho a usar la Plataforma a otra persona sin nuestro permiso.
            </p>
            <p>
              Karpentter puede ceder o transferir este Acuerdo a cualquier parte en cualquier momento sin previo aviso.
              Usted no puede ceder sus derechos bajo este Acuerdo, por operación de ley o de otra manera, sin nuestro
              consentimiento. Cualquier intento de hacerlo sin nuestro consentimiento será nulo.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Divisibilidad</h3>
            <p className="italic">
              Si un tribunal anula un término de este Acuerdo, los otros términos no se verán afectados.
            </p>
            <p>
              Si alguna disposición de este Acuerdo es ilegal, nula o inaplicable por cualquier motivo, entonces esa
              disposición se separará y las disposiciones restantes permanecerán en pleno vigor y efecto.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Información de Contacto</h3>
            <p>
              Si tiene alguna pregunta sobre la Plataforma o este Acuerdo, comuníquese con el soporte de Karpentter a
              través de nuestro formulario de contacto en el sitio web o enviando un correo electrónico a
              info@karpentter.com.
            </p>
          </div>
        </div>
      </Container>
    </div>
  )
}
