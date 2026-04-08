"use client"

import { useState, useRef, useEffect } from "react"
import { Share2, Copy, X, Facebook, Twitter, Linkedin, Send } from "lucide-react"
import { toast } from "sonner"

interface ShareButtonProps {
  url: string
  title: string
}

export default function ShareButton({ url, title }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [webShareSupported, setWebShareSupported] = useState(false)
  const fullUrl = typeof window !== "undefined" ? `${window.location.origin}${url}` : url
  const menuRef = useRef<HTMLDivElement>(null)

  // Detectar si es dispositivo móvil y si soporta Web Share API
  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
      const mobileRegex = /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i
      setIsMobile(mobileRegex.test(userAgent.toLowerCase()))
    }

    // Verificar si el navegador soporta Web Share API de forma segura
    const checkWebShareSupport = () => {
      try {
        setWebShareSupported(
          typeof navigator !== "undefined" &&
            !!navigator.share &&
            !!navigator.canShare &&
            navigator.canShare({ url: "https://example.com" }),
        )
      } catch (e) {
        setWebShareSupported(false)
      }
    }

    checkMobile()
    checkWebShareSupport()
    window.addEventListener("resize", checkMobile)

    return () => {
      window.removeEventListener("resize", checkMobile)
    }
  }, [])

  // Cerrar el menú al hacer clic fuera
  const handleClickOutside = (e: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
      setIsOpen(false)
    }
  }

  // Agregar/quitar event listener
  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  // Función para compartir usando Web Share API si está disponible
  const handleShare = async () => {
    // Verificar si la Web Share API está disponible y puede compartir este contenido
    const shareData = { title, url: fullUrl }

    if (webShareSupported && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData)
        toast.success("¡Contenido compartido!")
      } catch (error: any) {
        console.error("Error al compartir:", error)

        // Si el error es por cancelación del usuario, no mostrar error
        if (error.name === "AbortError") {
          return
        }

        // Para otros errores, mostrar el menú de compartir alternativo
        setIsOpen(true)

        // Solo mostrar toast de error en desarrollo
        if (process.env.NODE_ENV === "development") {
          toast.error(`No se pudo compartir: ${error.message || "Error desconocido"}`)
        }
      }
    } else {
      // Si Web Share API no está disponible, mostrar el menú alternativo
      setIsOpen(!isOpen)
    }
  }

  // Función para copiar enlace al portapapeles
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl)
      toast.success("Enlace copiado al portapapeles")
      setIsOpen(false)
    } catch (error) {
      console.error("Error al copiar:", error)

      // Fallback para navegadores que no soportan clipboard API
      const textArea = document.createElement("textarea")
      textArea.value = fullUrl
      textArea.style.position = "fixed"
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      try {
        const successful = document.execCommand("copy")
        if (successful) {
          toast.success("Enlace copiado al portapapeles")
        } else {
          toast.error("No se pudo copiar el enlace")
        }
      } catch (err) {
        toast.error("No se pudo copiar el enlace")
      }

      document.body.removeChild(textArea)
      setIsOpen(false)
    }
  }

  // Funciones para compartir en redes sociales con detección de app nativa
  const shareOnFacebook = () => {
    const encodedUrl = encodeURIComponent(fullUrl)
    const encodedTitle = encodeURIComponent(title)

    if (isMobile) {
      // Intentar abrir la app nativa de Facebook
      const fbAppUrl = `fb://share?link=${encodedUrl}`
      const webUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`

      // Usar window.open para evitar problemas de permisos
      const appWindow = window.open(fbAppUrl, "_blank")

      // Si no se pudo abrir la app, abrir la versión web
      setTimeout(() => {
        if (!appWindow || appWindow.closed || appWindow.closed === undefined) {
          window.open(webUrl, "_blank")
        }
      }, 1000)
    } else {
      // En desktop, abrir la versión web directamente
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, "_blank")
    }

    setIsOpen(false)
  }

  const shareOnTwitter = () => {
    const encodedUrl = encodeURIComponent(fullUrl)
    const encodedTitle = encodeURIComponent(title)
    const webUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`

    if (isMobile) {
      // Intentar abrir la app nativa de Twitter/X
      const twitterAppUrl = `twitter://post?message=${encodedTitle}%20${encodedUrl}`

      // Usar window.open para evitar problemas de permisos
      const appWindow = window.open(twitterAppUrl, "_blank")

      // Si no se pudo abrir la app, abrir la versión web
      setTimeout(() => {
        if (!appWindow || appWindow.closed || appWindow.closed === undefined) {
          window.open(webUrl, "_blank")
        }
      }, 1000)
    } else {
      // En desktop, abrir la versión web directamente
      window.open(webUrl, "_blank")
    }

    setIsOpen(false)
  }

  const shareOnLinkedIn = () => {
    const encodedUrl = encodeURIComponent(fullUrl)
    const webUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`

    if (isMobile) {
      // Intentar abrir la app nativa de LinkedIn
      const linkedinAppUrl = `linkedin://shareArticle?mini=true&url=${encodedUrl}`

      // Usar window.open para evitar problemas de permisos
      const appWindow = window.open(linkedinAppUrl, "_blank")

      // Si no se pudo abrir la app, abrir la versión web
      setTimeout(() => {
        if (!appWindow || appWindow.closed || appWindow.closed === undefined) {
          window.open(webUrl, "_blank")
        }
      }, 1000)
    } else {
      // En desktop, abrir la versión web directamente
      window.open(webUrl, "_blank")
    }

    setIsOpen(false)
  }

  const shareOnWhatsApp = () => {
    const encodedText = encodeURIComponent(`${title} ${fullUrl}`)
    const webUrl = `https://wa.me/?text=${encodedText}`

    if (isMobile) {
      // En móviles, intentar abrir la app de WhatsApp
      window.open(webUrl, "_blank")
    } else {
      // En desktop, abrir WhatsApp Web
      window.open(`https://web.whatsapp.com/send?text=${encodedText}`, "_blank")
    }

    setIsOpen(false)
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={handleShare}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
        aria-label="Compartir"
      >
        <Share2 size={18} className="share-icon" />
        <span>Compartir</span>
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-10 animate-fade-in-up">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-medium">Compartir</h4>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700" aria-label="Cerrar">
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3 mb-4">
            <button
              onClick={shareOnFacebook}
              className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-blue-50 transition-colors"
              aria-label="Compartir en Facebook"
            >
              <Facebook size={24} className="text-blue-600 mb-1 social-icon" />
              <span className="text-xs">Facebook</span>
            </button>

            <button
              onClick={shareOnTwitter}
              className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-blue-50 transition-colors"
              aria-label="Compartir en Twitter"
            >
              <Twitter size={24} className="text-blue-400 mb-1 social-icon" />
              <span className="text-xs">Twitter</span>
            </button>

            <button
              onClick={shareOnLinkedIn}
              className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-blue-50 transition-colors"
              aria-label="Compartir en LinkedIn"
            >
              <Linkedin size={24} className="text-blue-700 mb-1 social-icon" />
              <span className="text-xs">LinkedIn</span>
            </button>

            <button
              onClick={shareOnWhatsApp}
              className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-blue-50 transition-colors"
              aria-label="Compartir en WhatsApp"
            >
              <Send size={24} className="text-green-500 mb-1 social-icon" />
              <span className="text-xs">WhatsApp</span>
            </button>
          </div>

          <button
            onClick={copyToClipboard}
            className="flex items-center justify-center gap-2 w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            aria-label="Copiar enlace"
          >
            <Copy size={16} />
            <span>Copiar enlace</span>
          </button>
        </div>
      )}
    </div>
  )
}
