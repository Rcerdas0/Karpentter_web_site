"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

interface ExternalLinkModalProps {
  isOpen: boolean
  url: string
  onClose: () => void
  onConfirm: () => void
}

export function ExternalLinkModal({ isOpen, url, onClose, onConfirm }: ExternalLinkModalProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between bg-[#1a2f5a] text-white p-4">
          <h3 className="text-lg font-semibold">Salir de Karpentter</h3>
          <button
            onClick={onClose}
            className="rounded-full p-1 hover:bg-white/20 transition-colors"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-gray-700 mb-4">Estás a punto de salir del sitio web de Karpentter para visitar:</p>
          <p className="text-[#1a2f5a] font-medium bg-blue-50 p-3 rounded-md mb-6 break-all">{url}</p>
          <p className="text-gray-600 text-sm mb-6">
            Este enlace te llevará a un sitio web externo que no es operado por Karpentter. Karpentter no es responsable
            por el contenido o las políticas de privacidad de sitios externos.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Mantenerse en la página
            </button>
            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-[#1a2f5a] text-white rounded-md hover:bg-blue-800 transition-colors"
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
