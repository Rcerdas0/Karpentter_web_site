"use client"

import { Container } from "@/components/ui/container"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

export default function GuiasUsuarioContent() {
  return (
    <main className="min-h-screen bg-white py-8">
      <Container className="px-4">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center text-sm mb-6 text-gray-600">
          <Link href="/" className="flex items-center hover:text-blue-600">
            <Home size={16} />
          </Link>
          <ChevronRight size={16} className="mx-2" />
          <Link href="/informacion-soporte" className="hover:text-blue-600">
            Artículos de soporte
          </Link>
          <ChevronRight size={16} className="mx-2" />
          <span className="text-gray-900 font-medium">Guías del portal de atención al cliente</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Guías del portal de atención al cliente</h1>
            <p className="text-sm text-gray-600 mb-6">Última modificación: 30 de enero de 2025</p>

            <div className="prose max-w-none">
              <p className="text-gray-700 mb-8">
                Información detallada sobre registro, acceso, uso y más para ayudarle a aprovechar al máximo el portal
                de atención al cliente de Karpentter.
              </p>

              <section id="empezando" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Empezando</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <Link href="/guias-usuario/funciones-responsabilidades" className="text-blue-600 hover:underline">
                      Funciones y responsabilidades del portal
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/como-registrarse" className="text-blue-600 hover:underline">
                      Cómo registrarse e iniciar sesión
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/como-utilizar-ask" className="text-blue-600 hover:underline">
                      Cómo utilizar Ask Karpentter
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/actualizar-perfil" className="text-blue-600 hover:underline">
                      Cómo actualizar tu perfil del portal
                    </Link>
                  </li>
                </ul>
              </section>

              <section id="guias-administracion" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Guías de administración del portal</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <Link href="/guias-usuario/descripcion-general-admin" className="text-blue-600 hover:underline">
                      Descripción general del portal para administradores
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/videotutorial-admin" className="text-blue-600 hover:underline">
                      Videotutorial para administradores del portal
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/guia-admin-enviar-casos" className="text-blue-600 hover:underline">
                      Guía del administrador del portal del cliente para enviar casos
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/gestionar-casos-admin" className="text-blue-600 hover:underline">
                      Cómo gestionar sus casos
                    </Link>
                  </li>
                </ul>
              </section>

              <section id="guias-usuario" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Guías de usuario del portal</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <Link href="/guias-usuario/trabajar-con-admin" className="text-blue-600 hover:underline">
                      Cómo trabajar con el administrador de su portal
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/videotutorial-usuarios" className="text-blue-600 hover:underline">
                      Videotutorial para usuarios del portal
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/preparar-informacion" className="text-blue-600 hover:underline">
                      Prepare información clave del caso para el administrador de su portal
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/gestionar-casos-usuario" className="text-blue-600 hover:underline">
                      Cómo gestionar sus casos
                    </Link>
                  </li>
                </ul>
              </section>

              <section id="recursos-adicionales" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Recursos adicionales</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <Link href="/guias-usuario/utilizar-portal-remitente" className="text-blue-600 hover:underline">
                      Utilizar el portal como remitente de casos de socios
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias-usuario/preguntas-respuestas" className="text-blue-600 hover:underline">
                      Preguntas y respuestas del portal de atención al cliente
                    </Link>
                  </li>
                </ul>
              </section>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-12">
                <Link
                  href="/informacion-soporte"
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                  ← Anterior
                </Link>
                <Link
                  href="/guias-usuario/funciones-responsabilidades"
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                  Próximo →
                </Link>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4">En este artículo</h3>
              <nav className="space-y-2">
                <a href="#empezando" className="block text-blue-600 hover:underline">
                  Empezando
                </a>
                <a href="#guias-administracion" className="block text-blue-600 hover:underline">
                  Guías de administración del portal
                </a>
                <a href="#guias-usuario" className="block text-blue-600 hover:underline">
                  Guías de usuario del portal
                </a>
                <a href="#recursos-adicionales" className="block text-blue-600 hover:underline">
                  Recursos adicionales
                </a>
              </nav>
            </div>
          </div>
        </div>
      </Container>
    </main>
  )
}
