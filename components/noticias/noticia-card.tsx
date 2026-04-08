"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, User } from "lucide-react"

interface Noticia {
  id: number
  titulo: string
  resumen: string
  fecha: string
  categoria: string
  imagen: string
  autor: string
}

interface NoticiaCardProps {
  noticia: Noticia
  delay: number
}

export default function NoticiaCard({ noticia, delay }: NoticiaCardProps) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  // Formatear fecha
  const formatearFecha = (fechaStr: string) => {
    const fecha = new Date(fechaStr)
    return fecha.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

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

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      if (cardRef.current) {
        observer.disconnect()
      }
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className={`
        noticia-card bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl 
        transition-all duration-500 ease-out transform hover:-translate-y-2
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}
      `}
      style={{
        transitionDelay: `${delay}s`,
        animationDelay: `${delay}s`,
      }}
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={noticia.imagen || "/placeholder.svg"}
          alt={noticia.titulo}
          fill
          className="object-cover transition-transform duration-700 hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <span className="categoria-badge px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white">
            {noticia.categoria.replace(/-/g, " ")}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
          <Link href={`/noticias/${noticia.id}`} className="hover:underline">
            {noticia.titulo}
          </Link>
        </h3>

        <p className="text-gray-600 mb-4 line-clamp-3">{noticia.resumen}</p>

        <div className="flex items-center justify-between text-sm text-gray-500 mt-auto">
          <div className="flex items-center">
            <Calendar size={16} className="mr-1" />
            <span>{formatearFecha(noticia.fecha)}</span>
          </div>

          <div className="flex items-center">
            <User size={16} className="mr-1" />
            <span>{noticia.autor}</span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <Link
          href={`/noticias/${noticia.id}`}
          className="inline-block w-full text-center py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-300 font-medium"
        >
          Leer más
        </Link>
      </div>
    </div>
  )
}
