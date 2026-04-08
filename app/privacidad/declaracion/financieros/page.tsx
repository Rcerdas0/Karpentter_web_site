import { Container } from "@/components/ui/container"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Declaración de Privacidad para Servicios Financieros | Karpentter Cloud Solutions",
  description:
    "Conozca cómo Karpentter Cloud Solutions protege la privacidad y gestiona los datos personales de nuestros clientes de servicios financieros.",
}

export default function DeclaracionFinancierosPage() {
  return (
    <div className="bg-white">
      <Container>
        <div className="py-12 max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Declaración de Privacidad para Servicios Financieros
          </h1>

          <div className="prose prose-lg max-w-none">
            <h2>Alcance de esta Declaración de Privacidad y nuestro papel</h2>

            <p>
              Esta Declaración de Privacidad del Usuario Final de Karpentter Financial Services explica cómo nosotros,
              Karpentter Cloud Solutions y las empresas del grupo Karpentter (colectivamente "Karpentter", "nosotros",
              "nos" o "nuestro"), recopilamos, usamos, compartimos o procesamos de otro modo la información personal que
              recopilamos de las personas que eligen usar Karpentter Financial Services para conectar sus cuentas en
              línea con bancos u otras instituciones financieras ("Instituciones Financieras", y dichas cuentas "Cuentas
              de Terceros") con Karpentter y otras aplicaciones que no son de Karpentter con las que usted tiene una
              relación preexistente ("Aplicaciones para Desarrolladores").
            </p>

            <p>
              Esta Declaración de Privacidad de Karpentter Financial Services no cubre el uso que las Aplicaciones para
              Desarrolladores hacen de sus datos. Le recomendamos revisar las políticas de privacidad o las condiciones
              de servicio de dichas Aplicaciones para obtener información sobre sus prácticas. Karpentter no se
              responsabiliza de ninguna acción u omisión de las Aplicaciones para Desarrolladores, incluyendo el tipo de
              datos que recopilan ni cómo los usan o protegen.
            </p>

            <h2>Información personal que recopilamos</h2>

            <h3>Información que usted nos proporciona</h3>

            <p>
              Puede proporcionarnos la siguiente información personal cuando elija conectar sus Cuentas de Terceros
              (como sus cuentas bancarias) a una Aplicación de Desarrollador a través de Karpentter Financial Services:
            </p>

            <ul>
              <li>
                Datos de inicio de sesión, como el nombre de usuario y la contraseña de su institución financiera, o un
                token de seguridad para las instituciones financieras que lo admiten.
              </li>
              <li>
                Información de verificación de identidad cuando sea necesaria para fines de verificación de identidad
                para conectar sus Cuentas de Terceros, incluida su fecha de nacimiento, preguntas y respuestas de
                seguridad, identificación documental y contraseña de un solo uso (OTP).
              </li>
            </ul>

            <p>
              Cuando proporciona estos datos, también otorga a Karpentter permiso y autoridad para actuar en su nombre
              para acceder y transmitir sus datos hacia y desde la institución financiera correspondiente que posee su
              cuenta de terceros.
            </p>

            <h3>Fuentes de terceros</h3>

            <p>
              Datos que recopilamos de instituciones financieras al conectar su cuenta de terceros. Podemos recopilar
              los siguientes datos de instituciones financieras al conectar sus cuentas de terceros con o a través de
              los Servicios Financieros de Karpentter:
            </p>

            <ul>
              <li>
                Datos de la cuenta, incluido el nombre de la institución financiera, el nombre de la cuenta, el tipo de
                cuenta, la titularidad de la cuenta, el número de sucursal, el IBAN, el BIC, el número de cuenta, el
                número de ruta y el código de clasificación;
              </li>
              <li>Datos del saldo de la cuenta, incluido el saldo actual y disponible;</li>
              <li>
                Datos de la cuenta de crédito, incluidas fechas de vencimiento, saldos adeudados, montos y fechas de
                pago, historial de transacciones, límite de crédito, estado de pago y tasa de interés;
              </li>
              <li>
                Datos de la cuenta de préstamo, incluidas fechas de vencimiento, estado de pago, saldos, montos y fechas
                de pago, tasa de interés, garante, tipo de préstamo, plan de pago y términos;
              </li>
              <li>
                Datos de la cuenta/activo de inversión, incluida información de transacciones, tipo de activo, detalles
                de identificación del activo, cantidad, precio, tarifas y base de costos;
              </li>
              <li>
                Datos del propietario de la cuenta, incluido nombre, dirección de correo electrónico, número de
                teléfono, fecha de nacimiento e información de dirección;
              </li>
              <li>
                Datos de la transacción, incluyendo monto, fecha, pagador, beneficiario, tipo, cantidad, precio,
                ubicación, valores involucrados y una descripción de la transacción.
              </li>
            </ul>

            <h2>Derechos específicos por país para servicios financieros</h2>

            <h3>Estados Unidos</h3>
            <p>Si reside en Estados Unidos, sus derechos financieros están protegidos por varias leyes, incluyendo:</p>
            <ul>
              <li>
                <strong>Ley Gramm-Leach-Bliley (GLBA):</strong> Regula cómo las instituciones financieras manejan la
                información personal de los consumidores. Bajo esta ley, tiene derecho a ser informado sobre cómo se
                recopila, comparte y protege su información financiera personal.
              </li>
              <li>
                <strong>Ley de Informes de Crédito Justos (FCRA):</strong> Regula la recopilación y el uso de la
                información crediticia de los consumidores. Le otorga el derecho a conocer qué información se mantiene
                sobre usted y a disputar información inexacta.
              </li>
              <li>
                <strong>Leyes estatales:</strong> Varios estados como California (CCPA/CPRA), Virginia (VCDPA) y
                Colorado (CPA) tienen leyes adicionales que pueden otorgarle derechos más amplios sobre sus datos
                financieros.
              </li>
            </ul>

            <h3>Canadá</h3>
            <p>
              En Canadá, además de PIPEDA, sus datos financieros están protegidos por regulaciones específicas del
              sector:
            </p>
            <ul>
              <li>
                <strong>Ley de Bancos:</strong> Establece requisitos de privacidad para las instituciones financieras.
              </li>
              <li>
                <strong>Código de Protección al Consumidor de Servicios Financieros:</strong> Establece estándares para
                la protección de la información financiera de los consumidores.
              </li>
            </ul>

            <h3>México</h3>
            <p>En México, además de la LFPDPPP, sus datos financieros están protegidos por:</p>
            <ul>
              <li>
                <strong>Ley de Instituciones de Crédito:</strong> Establece requisitos de confidencialidad para la
                información bancaria.
              </li>
              <li>
                <strong>Disposiciones de la Comisión Nacional Bancaria y de Valores (CNBV):</strong> Regulan el manejo
                de información financiera.
              </li>
            </ul>

            <h3>Brasil</h3>
            <p>En Brasil, además de la LGPD, sus datos financieros están protegidos por:</p>
            <ul>
              <li>
                <strong>Resoluciones del Banco Central de Brasil:</strong> Establecen requisitos para la protección de
                datos financieros.
              </li>
              <li>
                <strong>Código de Defensa del Consumidor:</strong> Proporciona protecciones adicionales para la
                información financiera de los consumidores.
              </li>
            </ul>

            <h3>Colombia</h3>
            <p>En Colombia, además de la Ley 1581 de 2012, sus datos financieros están protegidos por:</p>
            <ul>
              <li>
                <strong>Ley 1266 de 2008:</strong> Regula específicamente el manejo de datos financieros, crediticios,
                comerciales y de servicios.
              </li>
              <li>
                <strong>Circulares de la Superintendencia Financiera:</strong> Establecen requisitos adicionales para la
                protección de datos financieros.
              </li>
            </ul>

            <h3>Costa Rica</h3>
            <p>En Costa Rica, además de la Ley 8968, sus datos financieros están protegidos por:</p>
            <ul>
              <li>
                <strong>Normativa del Consejo Nacional de Supervisión del Sistema Financiero (CONASSIF):</strong>{" "}
                Establece requisitos para la protección de datos financieros.
              </li>
              <li>
                <strong>Reglamentos de la Superintendencia General de Entidades Financieras (SUGEF):</strong> Regulan el
                manejo de información financiera.
              </li>
            </ul>

            <h3>Chile</h3>
            <p>En Chile, además de la Ley 19.628, sus datos financieros están protegidos por:</p>
            <ul>
              <li>
                <strong>Ley General de Bancos:</strong> Establece requisitos de confidencialidad para la información
                bancaria.
              </li>
              <li>
                <strong>Normativa de la Comisión para el Mercado Financiero (CMF):</strong> Regula el manejo de
                información financiera.
              </li>
            </ul>

            <h3>Perú</h3>
            <p>En Perú, además de la Ley 29733, sus datos financieros están protegidos por:</p>
            <ul>
              <li>
                <strong>Ley General del Sistema Financiero:</strong> Establece requisitos de confidencialidad para la
                información bancaria.
              </li>
              <li>
                <strong>Resoluciones de la Superintendencia de Banca, Seguros y AFP (SBS):</strong> Regulan el manejo de
                información financiera.
              </li>
            </ul>

            <h3>Panamá</h3>
            <p>En Panamá, además de la Ley 81, sus datos financieros están protegidos por:</p>
            <ul>
              <li>
                <strong>Ley Bancaria:</strong> Establece requisitos de confidencialidad para la información bancaria.
              </li>
              <li>
                <strong>Acuerdos de la Superintendencia de Bancos:</strong> Regulan el manejo de información financiera.
              </li>
            </ul>

            <h3>Uruguay</h3>
            <p>En Uruguay, además de la Ley 18.331, sus datos financieros están protegidos por:</p>
            <ul>
              <li>
                <strong>Normativa del Banco Central del Uruguay:</strong> Establece requisitos para la protección de
                datos financieros.
              </li>
              <li>
                <strong>Reglamentos de la Superintendencia de Servicios Financieros:</strong> Regulan el manejo de
                información financiera.
              </li>
            </ul>

            <h3>Guatemala, El Salvador, Honduras, Nicaragua y República Dominicana</h3>
            <p>
              En estos países, Karpentter se compromete a cumplir con las regulaciones financieras locales y a
              implementar las mejores prácticas internacionales para la protección de sus datos financieros, incluyendo:
            </p>
            <ul>
              <li>Mantener la confidencialidad de su información financiera</li>
              <li>Implementar medidas de seguridad adecuadas para proteger sus datos</li>
              <li>Obtener su consentimiento antes de compartir su información financiera con terceros</li>
              <li>Proporcionarle acceso a su información financiera cuando lo solicite</li>
              <li>Corregir información financiera inexacta cuando se identifique</li>
            </ul>

            <h3>Espacio Económico Europeo (EEE) y Reino Unido</h3>
            <p>
              Si reside en el EEE o Reino Unido, además del RGPD y la Ley de Protección de Datos del Reino Unido, sus
              datos financieros están protegidos por:
            </p>
            <ul>
              <li>
                <strong>Directiva de Servicios de Pago revisada (PSD2):</strong> Regula los servicios de pago y
                establece requisitos para la protección de datos financieros.
              </li>
              <li>
                <strong>Reglamento General de Protección de Datos (RGPD):</strong> Proporciona protecciones adicionales
                para datos financieros considerados sensibles.
              </li>
            </ul>

            <h2>Contacto</h2>

            <p>
              Si tiene preguntas o comentarios sobre esta Declaración de Privacidad o nuestras prácticas, contáctenos
              por correo electrónico en <a href="mailto:privacidad@karpentter.com">privacidad@karpentter.com</a>.
            </p>
          </div>
        </div>
      </Container>
    </div>
  )
}
