"use client"

import { useEffect } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Container } from "@/components/ui/container"
import { Calendar, User, ArrowLeft } from "lucide-react"
import ShareButton from "@/components/noticias/share-button"
import SaveButton from "@/components/noticias/save-button"
import { toast } from "sonner"

// Datos de ejemplo para noticias (mismo que en noticias-content.tsx)
const NOTICIAS_DATA = [
  {
    id: 1,
    titulo: "Nuevas regulaciones de factura electrónica para 2023",
    resumen: "Conoce las actualizaciones en la normativa de facturación electrónica que entrarán en vigor este año.",
    fecha: "2023-05-15",
    categoria: "factura-electronica",
    imagen: "/placeholder.svg?key=au3na",
    autor: "Equipo Karpentter",
    contenido: `
      <p>La facturación electrónica ha experimentado importantes cambios regulatorios que entrarán en vigor en 2023. Estas modificaciones buscan simplificar los procesos, aumentar la seguridad y reducir la evasión fiscal.</p>
      
      <h2>Principales cambios en la normativa</h2>
      
      <p>Entre las novedades más destacadas se encuentran:</p>
      
      <ul>
        <li>Implementación obligatoria del nuevo formato XML versión 4.0</li>
        <li>Inclusión de nuevos campos para la trazabilidad fiscal</li>
        <li>Reducción de los plazos para la emisión y recepción de facturas</li>
        <li>Mayor control sobre las cancelaciones y sustituciones de facturas</li>
      </ul>
      
      <p>Las empresas deberán adaptar sus sistemas antes del 1 de julio de 2023 para cumplir con estas nuevas disposiciones.</p>
      
      <h2>Beneficios para las empresas</h2>
      
      <p>A pesar de requerir adaptaciones, estos cambios traerán ventajas significativas:</p>
      
      <ul>
        <li>Mayor seguridad en las transacciones comerciales</li>
        <li>Reducción de errores en la facturación</li>
        <li>Simplificación de los procesos de auditoría</li>
        <li>Mejor control sobre las operaciones comerciales</li>
      </ul>
      
      <p>Desde Karpentter, recomendamos a todas las empresas revisar sus procesos actuales y planificar la transición con suficiente antelación para evitar problemas de cumplimiento.</p>
    `,
  },
  {
    id: 2,
    titulo: "Impacto de la IA en los sistemas contables modernos",
    resumen:
      "Descubre cómo la inteligencia artificial está transformando la contabilidad y los sistemas de gestión empresarial.",
    fecha: "2023-05-10",
    categoria: "ia",
    imagen: "/placeholder.svg?key=32olu",
    autor: "Equipo Karpentter",
    contenido: `
      <p>La inteligencia artificial está revolucionando los sistemas contables modernos, transformando procesos que tradicionalmente requerían intervención humana intensiva.</p>
      
      <h2>Automatización inteligente</h2>
      
      <p>Los sistemas contables potenciados por IA pueden ahora:</p>
      
      <ul>
        <li>Procesar y categorizar automáticamente transacciones con precisión superior al 95%</li>
        <li>Detectar anomalías y posibles errores en tiempo real</li>
        <li>Generar informes financieros personalizados sin intervención manual</li>
        <li>Predecir flujos de caja y tendencias financieras con alta precisión</li>
      </ul>
      
      <h2>Casos de éxito</h2>
      
      <p>Empresas que han implementado soluciones de IA en sus sistemas contables han reportado:</p>
      
      <ul>
        <li>Reducción del 60% en el tiempo dedicado a tareas rutinarias</li>
        <li>Disminución del 75% en errores de procesamiento</li>
        <li>Mejora del 40% en la precisión de las previsiones financieras</li>
      </ul>
      
      <p>En Karpentter, estamos integrando estas tecnologías en nuestras soluciones para ofrecer a nuestros clientes las ventajas competitivas que la IA proporciona en el ámbito contable y financiero.</p>
    `,
  },
  // Se omiten los demás para brevedad
]

// Función para formatear fecha
function formatearFecha(fechaStr: string) {
  const fecha = new Date(fechaStr)
  return fecha.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default function NoticiaDetalle({ params }: { params: { id: string } }) {
  const id = Number.parseInt(params.id)
  const noticia = NOTICIAS_DATA.find((n) => n.id === id)

  // Registrar vista de la noticia
  useEffect(() => {
    // Aquí podríamos implementar un contador de vistas
    // Por ahora solo mostramos un toast para demostración
    toast.info("Registrando vista de la noticia", {
      duration: 2000,
      position: "bottom-right",
    })
  }, [id])

  if (!noticia) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 pb-16">
      <div className="relative h-[40vh] md:h-[50vh] w-full">
        <Image
          src={noticia.imagen || "/placeholder.svg"}
          alt={noticia.titulo}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/30"></div>

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <Container>
            <Link href="/noticias" className="inline-flex items-center text-white mb-4 hover:underline transition-all">
              <ArrowLeft size={20} className="mr-2" />
              Volver a noticias
            </Link>

            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white animate-pulse-slow">
              {noticia.categoria.replace(/-/g, " ")}
            </span>

            <h1 className="text-3xl md:text-5xl font-bold text-white mt-4 animate-fade-in">{noticia.titulo}</h1>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-white/80">
              <div className="flex items-center">
                <Calendar size={18} className="mr-2" />
                <span>{formatearFecha(noticia.fecha)}</span>
              </div>

              <div className="flex items-center">
                <User size={18} className="mr-2" />
                <span>{noticia.autor}</span>
              </div>
            </div>
          </Container>
        </div>
      </div>

      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-3">
            <div className="bg-white rounded-xl shadow-md p-6 md:p-8 animate-fade-in">
              <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: noticia.contenido }} />

              <div className="flex flex-wrap gap-4 mt-12 pt-6 border-t border-gray-200">
                <ShareButton url={`/noticias/${noticia.id}`} title={noticia.titulo} />
                <SaveButton noticiaId={noticia.id} titulo={noticia.titulo} />
              </div>
            </div>
          </div>

          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h3 className="text-xl font-bold mb-4">Noticias relacionadas</h3>

              <div className="space-y-4">
                {NOTICIAS_DATA.filter((n) => n.categoria === noticia.categoria && n.id !== noticia.id)
                  .slice(0, 3)
                  .map((noticiaRelacionada) => (
                    <Link
                      key={noticiaRelacionada.id}
                      href={`/noticias/${noticiaRelacionada.id}`}
                      className="block group"
                    >
                      <div className="flex gap-3">
                        <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden">
                          <Image
                            src={noticiaRelacionada.imagen || "/placeholder.svg"}
                            alt={noticiaRelacionada.titulo}
                            fill
                            className="object-cover transition-transform group-hover:scale-110"
                            sizes="80px"
                          />
                        </div>
                        <div>
                          <h4 className="font-medium line-clamp-2 group-hover:text-blue-600 transition-colors">
                            {noticiaRelacionada.titulo}
                          </h4>
                          <p className="text-sm text-gray-500 mt-1">{formatearFecha(noticiaRelacionada.fecha)}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <Link
                  href="/noticias/guardadas"
                  className="inline-flex items-center justify-center w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center"
                >
                  Ver noticias guardadas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  )
}
