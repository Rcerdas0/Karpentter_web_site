import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/ui/container"
import { ChevronLeft, Home } from "lucide-react"

export const metadata: Metadata = {
  title: "Lanzamiento de marzo de 2025 | Notas de la versión | Karpentter",
  description: "Descubre las últimas actualizaciones y mejoras en los servicios de Karpentter para marzo de 2025.",
}

export default function MarzoNotasVersionPage() {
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
            <Link href="/notas-version" className="hover:text-blue-600">
              Notas de la versión
            </Link>
            <span className="mx-2">›</span>
            <span>Lanzamiento de marzo de 2025</span>
          </div>
        </Container>
      </div>

      <Container className="px-4 py-8">
        <div className="mb-6">
          <Link href="/notas-version" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Volver a notas de la versión
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Lanzamiento de marzo de 2025</h1>
        <p className="text-gray-600 mb-8">Publicado el 15 de marzo de 2025</p>

        <div className="prose max-w-none">
          <h2>Nuevas características</h2>
          <ul>
            <li>
              <strong>Integración con IA avanzada:</strong> Hemos mejorado nuestro sistema de inteligencia artificial
              para ofrecer recomendaciones más precisas basadas en el comportamiento del usuario.
            </li>
            <li>
              <strong>Panel de control personalizable:</strong> Ahora los usuarios pueden personalizar completamente su
              panel de control, arrastrando y soltando widgets según sus necesidades.
            </li>
            <li>
              <strong>Exportación de datos mejorada:</strong> Se han añadido nuevos formatos de exportación, incluyendo
              Excel, CSV y JSON, con opciones avanzadas de filtrado.
            </li>
          </ul>

          <h2>Mejoras</h2>
          <ul>
            <li>
              <strong>Rendimiento optimizado:</strong> Hemos mejorado significativamente los tiempos de carga en todas
              las páginas, con una reducción promedio del 40%.
            </li>
            <li>
              <strong>Interfaz de usuario renovada:</strong> Nueva paleta de colores y elementos de interfaz más
              intuitivos para mejorar la experiencia del usuario.
            </li>
            <li>
              <strong>Mejoras en la accesibilidad:</strong> Implementación completa de ARIA para mejorar la
              compatibilidad con lectores de pantalla y otras tecnologías de asistencia.
            </li>
          </ul>

          <h2>Correcciones de errores</h2>
          <ul>
            <li>
              Solucionado un problema que causaba que los gráficos no se mostraran correctamente en dispositivos
              móviles.
            </li>
            <li>Corregido un error que impedía a algunos usuarios guardar sus preferencias de notificación.</li>
            <li>
              Solucionado un problema de sincronización que podía causar duplicación de datos en ciertas circunstancias.
            </li>
            <li>Mejorada la estabilidad general del sistema con más de 50 correcciones menores.</li>
          </ul>

          <h2>Próximamente</h2>
          <p>Estamos trabajando en varias características emocionantes para nuestro próximo lanzamiento, incluyendo:</p>
          <ul>
            <li>Integración con plataformas de terceros</li>
            <li>Nuevas herramientas de colaboración en tiempo real</li>
            <li>Sistema de notificaciones mejorado</li>
          </ul>

          <p>
            Agradecemos a todos nuestros usuarios por sus valiosos comentarios que nos ayudan a mejorar constantemente
            nuestros servicios.
          </p>
        </div>

        <div className="mt-12 flex justify-between">
          <Link
            href="/notas-version/febrero-2025"
            className="inline-flex items-center text-blue-600 hover:text-blue-800"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Lanzamiento anterior: Febrero 2025
          </Link>
          <span></span> {/* Placeholder para cuando haya un lanzamiento posterior */}
        </div>
      </Container>
    </main>
  )
}
