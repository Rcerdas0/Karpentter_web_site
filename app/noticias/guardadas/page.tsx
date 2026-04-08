"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Container } from "@/components/ui/container"
import { BookmarkX, Calendar, ArrowLeft } from "lucide-react"
import { toast } from "sonner"

interface SavedNoticia {
  id: number
  titulo: string
  fechaGuardado: string
  url: string
}

export default function NoticiasGuardadas() {
  const [savedNoticias, setSavedNoticias] = useState<SavedNoticia[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Cargar noticias guardadas
  useEffect(() => {
    const loadSavedNoticias = () => {
      if (typeof window !== "undefined") {
        const saved = JSON.parse(localStorage.getItem("savedNoticias") || "[]") as SavedNoticia[]
        setSavedNoticias(
          saved.sort((a, b) => new Date(b.fechaGuardado).getTime() - new Date(a.fechaGuardado).getTime()),
        )
        setIsLoading(false)
      }
    }

    loadSavedNoticias()
  }, [])

  // Formatear fecha
  const formatearFecha = (fechaStr: string) => {
    const fecha = new Date(fechaStr)
    return fecha.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  // Eliminar noticia guardada
  const removeNoticia = (id: number) => {
    const updatedNoticias = savedNoticias.filter((noticia) => noticia.id !== id)
    localStorage.setItem("savedNoticias", JSON.stringify(updatedNoticias))
    setSavedNoticias(updatedNoticias)
    toast.success("Noticia eliminada de guardados")
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-16">
      <Container>
        <div className="mb-8">
          <Link
            href="/noticias"
            className="inline-flex items-center text-gray-600 hover:text-blue-600 mb-4 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Volver a noticias
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold">Noticias guardadas</h1>
          <p className="text-gray-600 mt-2">Accede a las noticias que has guardado para leer más tarde.</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : savedNoticias.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 animate-fade-in">
            {savedNoticias.map((noticia) => (
              <div
                key={noticia.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 md:p-6 flex flex-col md:flex-row gap-4 items-center"
              >
                <div className="relative w-full md:w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                  <Image
                    src={`/news-article.png?height=200&width=200&query=news article ${noticia.id}`}
                    alt={noticia.titulo}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 96px"
                  />
                </div>

                <div className="flex-grow">
                  <h3 className="text-xl font-semibold mb-2">
                    <Link href={noticia.url} className="hover:text-blue-600 transition-colors">
                      {noticia.titulo}
                    </Link>
                  </h3>

                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar size={16} className="mr-1" />
                    <span>Guardado el {formatearFecha(noticia.fechaGuardado)}</span>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <button
                    onClick={() => removeNoticia(noticia.id)}
                    className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    aria-label="Eliminar de guardados"
                  >
                    <BookmarkX size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <BookmarkX size={32} className="text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No tienes noticias guardadas</h2>
            <p className="text-gray-600 mb-6">Guarda noticias para leerlas más tarde.</p>
            <Link
              href="/noticias"
              className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Explorar noticias
            </Link>
          </div>
        )}
      </Container>
    </main>
  )
}
