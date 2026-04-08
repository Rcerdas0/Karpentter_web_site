"use client"

import { useState, useEffect, useRef } from "react"
import { Container } from "@/components/ui/container"
import NoticiaCard from "./noticia-card"
import CategoriaFilter from "./categoria-filter"
import { useMobile } from "@/hooks/use-mobile"
import "../../styles/noticias-animations.css"

// Datos de ejemplo para noticias
const NOTICIAS_DATA = [
  {
    id: 1,
    titulo: "Nuevas regulaciones de factura electrónica para 2023",
    resumen: "Conoce las actualizaciones en la normativa de facturación electrónica que entrarán en vigor este año.",
    fecha: "2023-05-15",
    categoria: "factura-electronica",
    imagen: "/placeholder.svg?key=9306m",
    autor: "Equipo Karpentter",
  },
  {
    id: 2,
    titulo: "Impacto de la IA en los sistemas contables modernos",
    resumen:
      "Descubre cómo la inteligencia artificial está transformando la contabilidad y los sistemas de gestión empresarial.",
    fecha: "2023-05-10",
    categoria: "ia",
    imagen: "/placeholder.svg?key=elx2n",
    autor: "Equipo Karpentter",
  },
  {
    id: 3,
    titulo: "Guía de protección contra ciberataques en empresas financieras",
    resumen:
      "Estrategias efectivas para proteger la información financiera de tu empresa contra amenazas cibernéticas.",
    fecha: "2023-05-05",
    categoria: "ciberseguridad",
    imagen: "/placeholder.svg?key=8f81v",
    autor: "Equipo Karpentter",
  },
  {
    id: 4,
    titulo: "Cambios en las NIIF para 2023",
    resumen:
      "Análisis de las modificaciones en las Normas Internacionales de Información Financiera y su impacto en las empresas.",
    fecha: "2023-04-28",
    categoria: "normas-internacionales",
    imagen: "/placeholder.svg?key=usbhm",
    autor: "Equipo Karpentter",
  },
  {
    id: 5,
    titulo: "Mejores prácticas para auditorías internas",
    resumen:
      "Recomendaciones para implementar procesos de auditoría interna eficientes y que cumplan con los estándares actuales.",
    fecha: "2023-04-20",
    categoria: "auditorias",
    imagen: "/placeholder.svg?key=b1bpl",
    autor: "Equipo Karpentter",
  },
  {
    id: 6,
    titulo: "Reforma fiscal: Lo que debes saber",
    resumen: "Resumen de los cambios fiscales más importantes y cómo afectarán a tu empresa en el próximo ejercicio.",
    fecha: "2023-04-15",
    categoria: "fiscal",
    imagen: "/reforma-fiscal.png",
    autor: "Equipo Karpentter",
  },
  {
    id: 7,
    titulo: "Comparativa de sistemas contables en la nube",
    resumen:
      "Análisis de las principales soluciones de contabilidad en la nube y sus ventajas para diferentes tipos de empresas.",
    fecha: "2023-04-10",
    categoria: "sistemas-contables",
    imagen: "/sistemas-contables-nube.png",
    autor: "Equipo Karpentter",
  },
  {
    id: 8,
    titulo: "Automatización de procesos contables con IA",
    resumen: "Cómo implementar soluciones de inteligencia artificial para automatizar tareas contables repetitivas.",
    fecha: "2023-04-05",
    categoria: "ia",
    imagen: "/placeholder.svg?key=pl0wl",
    autor: "Equipo Karpentter",
  },
]

// Categorías disponibles
const CATEGORIAS = [
  { id: "todas", nombre: "Todas", icono: "layers" },
  { id: "factura-electronica", nombre: "Factura Electrónica", icono: "receipt" },
  { id: "fiscal", nombre: "Fiscal", icono: "landmark" },
  { id: "normas-internacionales", nombre: "Normas Internacionales", icono: "globe" },
  { id: "auditorias", nombre: "Auditorías", icono: "check-circle" },
  { id: "ciberseguridad", nombre: "Ciberseguridad", icono: "shield" },
  { id: "sistemas-contables", nombre: "Sistemas Contables", icono: "database" },
  { id: "ia", nombre: "Inteligencia Artificial", icono: "cpu" },
]

export default function NoticiasContent() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("todas")
  const [noticiasFiltradas, setNoticiasFiltradas] = useState(NOTICIAS_DATA)
  const [isVisible, setIsVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)
  const isMobile = useMobile()

  // Efecto para asegurar que la página siempre comience desde arriba
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Filtrar noticias cuando cambia la categoría seleccionada
  useEffect(() => {
    if (categoriaSeleccionada === "todas") {
      setNoticiasFiltradas(NOTICIAS_DATA)
    } else {
      setNoticiasFiltradas(NOTICIAS_DATA.filter((noticia) => noticia.categoria === categoriaSeleccionada))
    }
  }, [categoriaSeleccionada])

  // Efecto para animación de entrada
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => {
      if (headerRef.current) {
        observer.disconnect()
      }
    }
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div
        ref={headerRef}
        className={`bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
        }`}
      >
        <Container>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-title">Noticias y Actualizaciones</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto animate-subtitle">
              Mantente al día con las últimas noticias sobre factura electrónica, fiscal, normas internacionales,
              auditorías, ciberseguridad, sistemas contables e inteligencia artificial.
            </p>
          </div>
        </Container>
      </div>

      <Container className="py-12">
        <CategoriaFilter
          categorias={CATEGORIAS}
          categoriaSeleccionada={categoriaSeleccionada}
          onCategoriaChange={setCategoriaSeleccionada}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {noticiasFiltradas.map((noticia, index) => (
            <NoticiaCard key={noticia.id} noticia={noticia} delay={index * 0.1} />
          ))}
        </div>

        {noticiasFiltradas.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <div className="text-6xl mb-4 animate-bounce-slow">📰</div>
            <h3 className="text-2xl font-semibold text-gray-700">No hay noticias disponibles</h3>
            <p className="text-gray-500 mt-2">
              No se encontraron noticias en esta categoría. Intenta seleccionar otra categoría.
            </p>
          </div>
        )}
      </Container>
    </main>
  )
}
