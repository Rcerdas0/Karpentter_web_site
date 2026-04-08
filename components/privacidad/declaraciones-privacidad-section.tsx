import Link from "next/link"

export default function DeclaracionesPrivacidadSection() {
  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Declaraciones de Privacidad</h2>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Para Consumidores</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacidad/declaracion/consumidores" className="text-blue-700 hover:underline">
                  Declaración
                </Link>
              </li>
            </ul>
            <p className="text-gray-700 mb-4 text-justify">
              Esta declaración explica cómo recopilamos, usamos y protegemos tu información personal cuando utilizas
              nuestros servicios como consumidor.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Para Solicitantes y Empleados</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacidad/declaracion/empleados" className="text-blue-700 hover:underline">
                  Declaración
                </Link>
              </li>
            </ul>
            <p className="text-gray-700 mb-4 text-justify">
              Esta declaración describe cómo manejamos la información personal de los solicitantes de empleo y empleados
              de Karpentter.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Para Trabajadores Contingentes</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacidad/declaracion/contingentes" className="text-blue-700 hover:underline">
                  Declaración
                </Link>
              </li>
            </ul>
            <p className="text-gray-700 mb-4 text-justify">
              Esta declaración explica nuestras prácticas de privacidad para los trabajadores contingentes que colaboran
              con Karpentter.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Karpentter Servicios Financieros</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacidad/declaracion/financieros" className="text-blue-700 hover:underline">
                  Declaración
                </Link>
              </li>
            </ul>
            <p className="text-gray-700 mb-4 text-justify">
              Esta declaración detalla cómo protegemos la información financiera de nuestros clientes de servicios
              financieros.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
