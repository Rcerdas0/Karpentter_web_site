"use client"

import { useState } from "react"
import Link from "next/link"
import { Container } from "@/components/ui/container"
import { ChevronDown, ChevronRight, Home, Bell, ExternalLink } from "lucide-react"

export default function NotasVersionContent() {
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>({
    "2025": true,
    "2024": true,
  })

  const toggleYear = (year: string) => {
    setExpandedYears((prev) => ({
      ...prev,
      [year]: !prev[year],
    }))
  }

  const expandAll = () => {
    setExpandedYears({
      "2025": true,
      "2024": true,
      "2023": true,
      Otro: true,
    })
  }

  return (
    <main className="min-h-screen pb-16 bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-2 border-b border-gray-200">
        <Container className="px-4">
          <div className="flex items-center text-sm text-gray-600">
            <Link href="/" className="flex items-center hover:text-blue-600">
              <Home className="h-4 w-4 mr-1" />
            </Link>
            <span className="mx-2">›</span>
            <span>Notas de la versión</span>
          </div>
        </Container>
      </div>

      <Container className="px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Notas de la versión</h1>

        {/* Notification Banner */}
        <div className="border border-blue-200 bg-blue-50 rounded-md p-4 mb-8">
          <div className="flex items-start">
            <div className="flex-shrink-0 mt-0.5">
              <Bell className="h-5 w-5 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                Para recibir notificaciones sobre actualizaciones de esta página,{" "}
                <Link href="/suscribirse" className="text-blue-600 hover:underline inline-flex items-center">
                  suscríbase aquí
                  <ExternalLink className="h-3.5 w-3.5 ml-1" />
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Expand All Button */}
        <div className="flex justify-end mb-4">
          <button onClick={expandAll} className="flex items-center text-sm text-blue-600 hover:text-blue-800">
            <ChevronDown className="h-4 w-4 mr-1" />
            Expandir todo
          </button>
        </div>

        {/* Release Notes Accordion */}
        <div className="border-t border-gray-200">
          {/* 2025 */}
          <div className="border-b border-gray-200">
            <button
              onClick={() => toggleYear("2025")}
              className="w-full flex items-center justify-between py-4 text-left"
            >
              <span className="text-lg font-medium text-gray-900">2025</span>
              {expandedYears["2025"] ? (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronRight className="h-5 w-5 text-gray-500" />
              )}
            </button>

            {expandedYears["2025"] && (
              <div className="pb-4 space-y-2 pl-6">
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/marzo-2025">Lanzamiento de marzo de 2025</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/febrero-2025">Lanzamiento de febrero de 2025</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/cambio-marca-2025">Cambio de marca de Karpentter</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/enero-2025">Lanzamiento de enero de 2025</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/graficos-red-2025">Gráficos de red</Link>
                </p>
              </div>
            )}
          </div>

          {/* 2024 */}
          <div className="border-b border-gray-200">
            <button
              onClick={() => toggleYear("2024")}
              className="w-full flex items-center justify-between py-4 text-left"
            >
              <span className="text-lg font-medium text-gray-900">2024</span>
              {expandedYears["2024"] ? (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronRight className="h-5 w-5 text-gray-500" />
              )}
            </button>

            {expandedYears["2024"] && (
              <div className="pb-4 space-y-2 pl-6">
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/diciembre-2024">Lanzamiento de diciembre de 2024</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/noviembre-2024">Lanzamiento de noviembre de 2024</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/acceso-paginas-roles">Acceso a páginas basado en roles</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/octubre-2024">Lanzamiento de octubre de 2024</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/organizador-datos">Organizador de datos de Karpentter</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/septiembre-2024">Lanzamiento de septiembre de 2024</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/agosto-2024">Lanzamiento de agosto de 2024</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/julio-2024">Lanzamiento de julio de 2024</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/junio-2024">Lanzamiento de junio de 2024</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/mayo-2024">Lanzamiento de mayo de 2024</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/abril-2024">Lanzamiento de abril de 2024 y adelanto de mayo</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/marzo-2024">Lanzamiento de marzo de 2024 y adelanto de abril</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/febrero-2024">Lanzamiento de febrero de 2024 y adelanto de marzo</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/enero-2024">Lanzamiento de enero de 2024 y adelanto de febrero</Link>
                </p>
                <p className="text-blue-600 hover:underline">
                  <Link href="/notas-version/experiencia-clasica">
                    No hay retorno a la experiencia clásica de modelado
                  </Link>
                </p>
              </div>
            )}
          </div>

          {/* 2023 */}
          <div className="border-b border-gray-200">
            <button
              onClick={() => toggleYear("2023")}
              className="w-full flex items-center justify-between py-4 text-left"
            >
              <span className="text-lg font-medium text-gray-900">2023</span>
              {expandedYears["2023"] ? (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronRight className="h-5 w-5 text-gray-500" />
              )}
            </button>

            {expandedYears["2023"] && (
              <div className="pb-4 space-y-2 pl-6">
                {/* Contenido de 2023 - vacío por ahora */}
                <p className="text-gray-500 italic">Historial de versiones disponible al hacer clic en cada enlace.</p>
              </div>
            )}
          </div>

          {/* Otro */}
          <div className="border-b border-gray-200">
            <button
              onClick={() => toggleYear("Otro")}
              className="w-full flex items-center justify-between py-4 text-left"
            >
              <span className="text-lg font-medium text-gray-900">Otro</span>
              {expandedYears["Otro"] ? (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronRight className="h-5 w-5 text-gray-500" />
              )}
            </button>

            {expandedYears["Otro"] && (
              <div className="pb-4 space-y-2 pl-6">
                {/* Contenido de Otro - vacío por ahora */}
                <p className="text-gray-500 italic">Historial de versiones anteriores y documentación adicional.</p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </main>
  )
}
