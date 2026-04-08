"use client"

import { useState, useEffect } from "react"
import { Bookmark, BookmarkCheck } from "lucide-react"
import { toast } from "sonner"

interface SaveButtonProps {
  noticiaId: number
  titulo: string
}

interface SavedNoticia {
  id: number
  titulo: string
  fechaGuardado: string
  url: string
}

export default function SaveButton({ noticiaId, titulo }: SaveButtonProps) {
  const [isSaved, setIsSaved] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  // Verificar si la noticia ya está guardada al cargar el componente
  useEffect(() => {
    const checkIfSaved = () => {
      if (typeof window !== "undefined") {
        const savedNoticias = JSON.parse(localStorage.getItem("savedNoticias") || "[]") as SavedNoticia[]
        setIsSaved(savedNoticias.some((noticia) => noticia.id === noticiaId))
      }
    }

    checkIfSaved()
  }, [noticiaId])

  // Función para guardar o eliminar la noticia
  const toggleSave = () => {
    if (typeof window === "undefined") return

    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 500)

    const savedNoticias = JSON.parse(localStorage.getItem("savedNoticias") || "[]") as SavedNoticia[]

    if (isSaved) {
      // Eliminar de guardados
      const updatedNoticias = savedNoticias.filter((noticia) => noticia.id !== noticiaId)
      localStorage.setItem("savedNoticias", JSON.stringify(updatedNoticias))
      setIsSaved(false)
      toast.success("Noticia eliminada de guardados")
    } else {
      // Agregar a guardados
      const newSavedNoticia: SavedNoticia = {
        id: noticiaId,
        titulo: titulo,
        fechaGuardado: new Date().toISOString(),
        url: `/noticias/${noticiaId}`,
      }

      const updatedNoticias = [...savedNoticias, newSavedNoticia]
      localStorage.setItem("savedNoticias", JSON.stringify(updatedNoticias))
      setIsSaved(true)
      toast.success("Noticia guardada correctamente")
    }
  }

  return (
    <button
      onClick={toggleSave}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
        isSaved ? "bg-blue-100 hover:bg-blue-200 text-blue-700" : "bg-gray-100 hover:bg-gray-200"
      }`}
      aria-label={isSaved ? "Quitar de guardados" : "Guardar noticia"}
    >
      {isSaved ? (
        <BookmarkCheck size={18} className={`bookmark-icon ${isAnimating ? "animate-bounce-once" : ""}`} />
      ) : (
        <Bookmark size={18} className={`bookmark-icon ${isAnimating ? "animate-bounce-once" : ""}`} />
      )}
      <span>{isSaved ? "Guardado" : "Guardar"}</span>
    </button>
  )
}
