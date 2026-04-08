import { Container } from "@/components/ui/container"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Declaración de Privacidad para Solicitantes y Empleados | Karpentter Cloud Solutions",
  description:
    "Conozca cómo Karpentter Cloud Solutions protege la privacidad y gestiona los datos personales de nuestros solicitantes de empleo y empleados.",
}

export default function DeclaracionEmpleadosPage() {
  return (
    <div className="bg-white">
      <Container>
        <div className="py-12 max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Declaración de Privacidad para Solicitantes y Empleados
          </h1>

          <div className="prose prose-lg max-w-none">
            <p>
              ¡Nos alegramos de que se una o considere unirse a la familia Karpentter! Karpentter se toma muy en serio
              la privacidad y la protección de los Datos Personales de sus Solicitantes de Empleo y Miembros de Trabajo.
              Este Aviso de Privacidad de Solicitantes y Miembros de Trabajo describe los tipos de información que
              recopilamos, el modo en que utilizamos y compartimos la información, y cómo puede usted tratar cierta
              información.
            </p>

            <h2>¿A quién cubre este aviso?</h2>

            <p>Este Aviso cubre lo siguiente:</p>

            <ul>
              <li>
                Todos los solicitantes y candidatos a puestos en Karpentter, así como todas las personas contactadas por
                Karpentter para un puesto de trabajo ("Solicitantes"); y
              </li>
              <li>
                Todos los empleados actuales y anteriores de Karpentter, ya sean presenciales o remotos, están cubiertos
                por este Aviso. Esto incluye a los empleados a tiempo completo, a los empleados temporales, a los
                becarios y a los empleados con horario flexible. También incluye a los miembros actuales o anteriores
                del Consejo de Administración. Nos referimos a todos estos individuos cubiertos como "Miembros de
                Trabajo".
              </li>
            </ul>

            <h2>Qué Datos Personales recopilamos y cómo los utilizamos</h2>

            <p>
              Recopilamos información sobre usted a lo largo de su proceso de contratación y de su relación laboral con
              Karpentter. Esto incluye información que le identifica o tiene el potencial de identificarle como persona
              física ("Datos Personales"). En algunos casos, los Datos Personales que recopilamos pueden incluir Datos
              Personales sensibles, como información de salud o información racial o étnica, según lo permita la
              legislación aplicable.
            </p>

            <h3>Formas de recopilar Datos Personales:</h3>

            <p>Podemos recopilar Datos Personales cuando usted nos la proporciona directamente; por ejemplo:</p>

            <ul>
              <li>
                Si es usted un Solicitante, podemos pedirle que nos proporcione información para completar una solicitud
                de empleo o complementar su candidatura a un puesto. Esto puede incluir pedirle que envíe un currículum
                vitae o CV y/o que llene formularios de solicitud. También puede proporcionarnos su información en una
                feria de trabajo o en un evento de contratación.
              </li>
              <li>
                Si usted es un Empleado, podemos pedirle que proporcione información para la contratación, la
                incorporación y los beneficios, según sea el caso.
              </li>
            </ul>

            <h2>Derechos de los datos de los Solicitantes y Miembros de Trabajo</h2>

            <p>Dependiendo de su país de residencia, usted puede tener diferentes derechos:</p>

            <h3>Si vive en el Espacio Económico Europeo (EEE) o Reino Unido</h3>
            <p>Sus derechos incluyen:</p>
            <ul>
              <li>
                <strong>Derecho de acceso:</strong> derecho a ser informado y a acceder a los Datos Personales que
                tratamos sobre usted, incluido, en determinadas circunstancias, el derecho a saber qué Datos Personales
                hemos recopilado o divulgado sobre usted, incluidos los Datos Personales concreta que se conserva.
              </li>
              <li>
                <strong>Derecho a la supresión:</strong> El derecho a solicitar la supresión de sus Datos Personales,
                con ciertas excepciones.
              </li>
              <li>
                <strong>Derecho de rectificación:</strong> derecho a solicitar que se modifique o actualice los Datos
                Personales inexacta o incompleta.
              </li>
              <li>
                <strong>Derecho a restringir el tratamiento:</strong> derecho a solicitar que dejemos de tratar temporal
                o permanentemente todos o algunos de sus Datos Personales.
              </li>
              <li>
                <strong>Derecho de oposición:</strong> derecho a oponerse al tratamiento de los Datos Personales por
                parte de Karpentter, por ejemplo, cuando se utiliza la toma de decisiones automatizada.
              </li>
              <li>
                <strong>Derecho a la portabilidad de los datos:</strong> El derecho a solicitar una copia de sus Datos
                Personales en formato electrónico y el derecho a solicitar además que enviemos dichos Datos Personales a
                otra parte.
              </li>
              <li>
                <strong>Derecho a presentar una reclamación:</strong> El derecho a presentar una reclamación ante la
                autoridad de control aplicable. Aunque no está obligado por ley a hacerlo, le pedimos que primero se
                ponga en contacto con nosotros para que podamos hacer esfuerzos razonables para atender su queja.
              </li>
            </ul>

            <h3>Si vive en Estados Unidos</h3>
            <p>Sus derechos pueden incluir:</p>
            <ul>
              <li>
                <strong>Derecho a saber:</strong> El derecho a saber qué categorías y elementos específicos de Datos
                Personales recopilamos, los fines para los que recopilamos Datos Personales, las fuentes de las que
                recopilamos Datos Personales y si los Datos Personales se divulgan, vende o comparte con terceros.
              </li>
              <li>
                <strong>Derecho a la supresión:</strong> El derecho a solicitar la supresión de sus Datos Personales,
                con ciertas excepciones.
              </li>
              <li>
                <strong>Derecho a Corrección:</strong> El derecho a solicitar que corrijamos los Datos Personales
                inexacta o incompleta.
              </li>
              <li>
                <strong>Derecho a la no discriminación:</strong> El derecho a no recibir un trato discriminatorio por
                ejercer sus derechos.
              </li>
            </ul>

            <h3>Si vive en Brasil</h3>
            <p>Bajo la Ley General de Protección de Datos (LGPD), sus derechos incluyen:</p>
            <ul>
              <li>Confirmar la existencia de tratamiento de sus datos</li>
              <li>Acceder a sus datos</li>
              <li>Corregir datos incompletos, inexactos u obsoletos</li>
              <li>Anonimizar, bloquear o eliminar datos innecesarios o excesivos</li>
              <li>Portabilidad de datos</li>
              <li>Eliminar datos tratados con su consentimiento</li>
              <li>Información sobre entidades públicas o privadas con las que se compartieron sus datos</li>
              <li>Revocar el consentimiento</li>
            </ul>

            <h3>Si vive en México</h3>
            <p>
              Bajo la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), tiene los
              derechos ARCO:
            </p>
            <ul>
              <li>
                <strong>Acceso:</strong> Conocer qué datos personales tenemos de usted, para qué los utilizamos y las
                condiciones de su uso
              </li>
              <li>
                <strong>Rectificación:</strong> Solicitar la corrección de su información personal si está
                desactualizada, es inexacta o incompleta
              </li>
              <li>
                <strong>Cancelación:</strong> Solicitar que eliminemos su información de nuestros registros o bases de
                datos
              </li>
              <li>
                <strong>Oposición:</strong> Oponerse al uso de sus datos personales para fines específicos
              </li>
            </ul>

            <h3>Si vive en Colombia</h3>
            <p>Bajo la Ley 1581 de 2012, tiene derecho a:</p>
            <ul>
              <li>Conocer, actualizar y rectificar sus datos personales</li>
              <li>Solicitar prueba de la autorización otorgada para el tratamiento de sus datos</li>
              <li>Ser informado sobre el uso que se ha dado a sus datos personales</li>
              <li>Revocar la autorización y/o solicitar la supresión de sus datos</li>
              <li>Acceder gratuitamente a sus datos personales</li>
            </ul>

            <h3>Si vive en Costa Rica</h3>
            <p>
              Bajo la Ley de Protección de la Persona frente al Tratamiento de sus Datos Personales (Ley 8968), tiene
              derecho a:
            </p>
            <ul>
              <li>Acceso a sus datos personales</li>
              <li>Rectificación o supresión de información incorrecta</li>
              <li>Revocación del consentimiento para el tratamiento de sus datos</li>
            </ul>

            <h3>Si vive en otros países de América Latina</h3>
            <p>
              Para residentes de Guatemala, El Salvador, Honduras, Nicaragua, Panamá, República Dominicana, Perú, Chile
              y Uruguay, Karpentter se compromete a respetar los siguientes derechos:
            </p>
            <ul>
              <li>Acceso a sus datos personales</li>
              <li>Rectificación de datos inexactos</li>
              <li>Cancelación o eliminación de sus datos</li>
              <li>Oposición al tratamiento de sus datos</li>
              <li>Ser informado sobre el uso de sus datos</li>
            </ul>

            <h3>Si vive en Canadá</h3>
            <p>
              Bajo la Ley de Protección de Información Personal y Documentos Electrónicos (PIPEDA), tiene derecho a:
            </p>
            <ul>
              <li>Acceder a su información personal</li>
              <li>Corregir información personal inexacta</li>
              <li>Retirar su consentimiento para la recopilación, uso o divulgación de su información personal</li>
              <li>Presentar una queja ante la Oficina del Comisionado de Privacidad de Canadá</li>
            </ul>

            <h2>Contacto</h2>

            <p>
              Si tiene preguntas o comentarios sobre este Aviso o nuestras prácticas de privacidad, póngase en contacto
              con nosotros por correo electrónico en{" "}
              <a href="mailto:privacidad@karpentter.com">privacidad@karpentter.com</a>.
            </p>
          </div>
        </div>
      </Container>
    </div>
  )
}
