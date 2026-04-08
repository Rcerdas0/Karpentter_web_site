"use client"

import { useEffect, useRef } from "react"
import { Layers, Receipt, Landmark, Globe, CheckCircle, Shield, Database, Cpu } from "lucide-react"

interface Categoria {
  id: string
  nombre: string
  icono: string
}

interface CategoriaFilterProps {
  categorias: Categoria[]
  categoriaSeleccionada: string
  onCategoriaChange: (categoria: string) => void
}

export default function CategoriaFilter({
  categorias,
  categoriaSeleccionada,
  onCategoriaChange,
}: CategoriaFilterProps) {
  const filterRef = useRef<HTMLDivElement>(null)

  // Función para obtener el icono correspondiente
  const getIcono = (nombre: string, size = 24) => {
    const iconProps = { size, className: "mr-2" }

    switch (nombre) {
      case "layers":
        return <Layers {...iconProps} />
      case "receipt":
        return <Receipt {...iconProps} />
      case "landmark":
        return <Landmark {...iconProps} />
      case "globe":
        return <Globe {...iconProps} />
      case "check-circle":
        return <CheckCircle {...iconProps} />
      case "shield":
        return <Shield {...iconProps} />
      case "database":
        return <Database {...iconProps} />
      case "cpu":
        return <Cpu {...iconProps} />
      default:
        return <Layers {...iconProps} />
    }
  }

  // Efecto para animación de entrada
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("filter-visible")
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )

    if (filterRef.current) {
      observer.observe(filterRef.current)
    }

    return () => {
      if (filterRef.current) {
        observer.disconnect()
      }
    }
  }, [])

  return (
    <div ref={filterRef} className="categoria-filter overflow-x-auto py-4">
      <div className="flex flex-nowrap min-w-max md:flex-wrap md:justify-center gap-3">
        {categorias.map((categoria, index) => (
          <button
            key={categoria.id}
            onClick={() => onCategoriaChange(categoria.id)}
            className={`
              categoria-btn flex items-center px-4 py-3 rounded-full 
              transition-all duration-300 ease-in-out
              hover:shadow-lg transform hover:-translate-y-1
              ${
                categoriaSeleccionada === categoria.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"
              }
            `}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="categoria-icon-container">{getIcono(categoria.icono)}</div>
            <span className="font-medium">{categoria.nombre}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
