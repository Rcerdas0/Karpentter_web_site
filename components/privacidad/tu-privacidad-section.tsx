export default function TuPrivacidadSection() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Tu Privacidad</h2>
        <p className="text-gray-700 text-justify">
          En Karpentter Cloud Solutions, nos comprometemos a proteger tu privacidad y tus datos personales. Entendemos
          la importancia de la privacidad en el mundo digital actual y trabajamos constantemente para garantizar que tus
          datos estén seguros y protegidos.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Nuestro Compromiso</h3>
        <p className="text-gray-700 text-justify">
          Nos comprometemos a ser transparentes sobre cómo recopilamos, utilizamos y compartimos tus datos personales.
          Nuestras políticas de privacidad están diseñadas para informarte sobre tus derechos y opciones con respecto a
          tus datos personales.
        </p>
        <p className="text-gray-700 mt-3 text-justify">
          Cumplimos con todas las leyes y regulaciones de privacidad aplicables, incluido el Reglamento General de
          Protección de Datos (RGPD) y otras leyes de privacidad locales e internacionales.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Tus Derechos</h3>
        <p className="text-gray-700 text-justify">
          Respetamos tus derechos de privacidad y te proporcionamos control sobre tus datos personales. Tienes derecho
          a:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mt-3">
          <li>Acceder a tus datos personales</li>
          <li>Rectificar datos inexactos</li>
          <li>Eliminar tus datos personales</li>
          <li>Restringir u oponerte al procesamiento de tus datos</li>
          <li>Solicitar la portabilidad de tus datos</li>
          <li>Retirar tu consentimiento en cualquier momento</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Contacto</h3>
        <p className="text-gray-700 text-justify">
          Si tienes alguna pregunta o inquietud sobre nuestra política de privacidad o el tratamiento de tus datos
          personales, no dudes en contactarnos a través de nuestro correo electrónico{" "}
          <a href="mailto:privacidad@karpentter.com" className="text-blue-600 hover:underline">
            privacidad@karpentter.com
          </a>{" "}
          o completando nuestro formulario de contacto en la sección de Contacto.
        </p>
      </div>
    </div>
  )
}
