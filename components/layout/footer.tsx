"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronUp } from "lucide-react"
import { traducciones } from "@/utils/translations"
import { sanitizeInput } from "@/lib/validation"

export default function Footer() {
  const [idioma, setIdioma] = useState("es")
  const [mostrarVolverArriba, setMostrarVolverArriba] = useState(false)
  const t = traducciones[idioma] || traducciones.es

  const [showWhatsApp, setShowWhatsApp] = useState(false)
  const [whatsAppMessage, setWhatsAppMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const phoneNumber = "50684906751" // Número de WhatsApp de Karpentter

  // Referencias para anti-spam
  const formOpenTime = useRef<number | null>(null)
  const messageAttempts = useRef<number>(0)
  const honeypotRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const manejarScroll = () => {
      setMostrarVolverArriba(window.scrollY > 200)
    }

    window.addEventListener("scroll", manejarScroll)
    return () => {
      window.removeEventListener("scroll", manejarScroll)
    }
  }, [])

  // Registrar el tiempo cuando se abre el formulario
  useEffect(() => {
    if (showWhatsApp) {
      formOpenTime.current = Date.now()
    }
  }, [showWhatsApp])

  const volverArriba = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const mailtoLink = `mailto:info@karpentter.com?subject=Solicitud de información - Cliente desde Página Web&body=Hola equipo de Karpentter,%0D%0A%0D%0AEstoy interesado en saber más sobre sus servicios. Me encantaría que me contactaran para conversar sobre cómo podemos trabajar juntos.%0D%0A%0D%0A¡Espero su mensaje!%0D%0A%0D%0ASaludos,`

  const navLinks = [
    { key: "inicio", label: t.encabezado?.nav?.inicio || "Inicio", href: "/" },
    { key: "acerca", label: t.encabezado?.nav?.acerca || "Acerca de", href: "/aboutus" },
    { key: "servicios", label: t.encabezado?.nav?.servicios || "Servicios", href: "/servicios" },
    { key: "beneficios", label: t.encabezado?.nav?.beneficios || "Beneficios", href: "/beneficios" },
    { key: "info", label: t.encabezado?.nav?.info || "Información y Soporte", href: "/informacion-soporte" },
    {
      key: "caracteristicas",
      label: t.encabezado?.nav?.caracteristicas || "Características",
      href: "/caracteristicas",
    },
    { key: "noticias", label: t.encabezado?.nav?.noticias || "Noticias", href: "/noticias" },
    { key: "contacto", label: t.encabezado?.nav?.contacto || "Contacto", href: "/contact" },
  ]

  const handleWhatsAppSubmit = () => {
    // Prevenir múltiples envíos
    if (isSubmitting) return
    setIsSubmitting(true)
    setErrorMessage("")

    try {
      // Verificar honeypot (si está rellenado, es probablemente un bot)
      if (honeypotRef.current && honeypotRef.current.value !== "") {
        console.log("Posible bot detectado")
        setTimeout(() => {
          setIsSubmitting(false)
          setShowWhatsApp(false)
        }, 1000)
        return
      }

      // Verificar tiempo de llenado (si es demasiado rápido, es probablemente un bot)
      const timeTaken = formOpenTime.current ? Date.now() - formOpenTime.current : 10000
      if (timeTaken < 1500) {
        // menos de 1.5 segundos es sospechoso
        console.log("Envío demasiado rápido, posible bot")
        setTimeout(() => {
          setIsSubmitting(false)
        }, 1000)
        return
      }

      // Verificar límite de intentos
      messageAttempts.current += 1
      if (messageAttempts.current > 5) {
        setErrorMessage("Has enviado demasiados mensajes. Por favor, inténtalo más tarde.")
        setTimeout(() => {
          setIsSubmitting(false)
        }, 1000)
        return
      }

      // Sanitizar el mensaje
      const sanitizedMessage = sanitizeInput(whatsAppMessage)

      // Verificar que el mensaje no esté vacío después de sanitizar
      if (!sanitizedMessage.trim()) {
        setErrorMessage("Por favor, escribe un mensaje válido.")
        setIsSubmitting(false)
        return
      }

      const encodedMessage = encodeURIComponent(sanitizedMessage)

      // Detectar si es dispositivo móvil
      const isMobile = /Android|iPhone|iPad|iPod|Windows Phone|BlackBerry/i.test(navigator.userAgent)

      // Usar la URL adecuada según el dispositivo
      const url = isMobile
        ? `https://wa.me/${phoneNumber}?text=${encodedMessage}`
        : `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`

      window.open(url, "_blank")
      setShowWhatsApp(false)
      setWhatsAppMessage("")
    } catch (error) {
      console.error("Error al procesar el mensaje:", error)
      setErrorMessage("Ocurrió un error al procesar tu mensaje. Por favor, inténtalo de nuevo.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault()
    setShowWhatsApp(true)
  }

  return (
    <>
      <footer className="bg-gray-100 text-gray-600 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Primera columna - Logo e información de contacto */}
            <div className="col-span-1 md:col-span-1">
              <Link href="/" className="flex items-start mb-4" prefetch={false}>
                <Image
                  src="/logo-karpentter-4k.png"
                  alt="Karpentter Cloud Solutions Logo"
                  width={200}
                  height={40}
                  className="h-10 w-auto bg-gray-50 rounded-lg p-1"
                  quality={95}
                />
              </Link>
              <p className="mb-2">San José, Costa Rica</p>
              <p className="mb-2">+506 4070-0955</p>
              <p className="mb-2">
                <a href={mailtoLink} className="hover:underline">
                  info@karpentter.com
                </a>
              </p>
            </div>

            {/* Segunda columna - Enlaces rápidos */}
            <div>
              <h3 className="font-semibold mb-4">Enlaces rápidos</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="hover:underline underline-offset-4">
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link href="/aboutus" className="hover:underline underline-offset-4">
                    Sobre Nosotros
                  </Link>
                </li>
                <li>
                  <Link href="/servicios" className="hover:underline underline-offset-4">
                    Servicios
                  </Link>
                </li>
                <li>
                  <Link href="/beneficios" className="hover:underline underline-offset-4">
                    Beneficios
                  </Link>
                </li>
                <li>
                  <Link href="/informacion-soporte" className="hover:underline underline-offset-4">
                    Información y Soporte
                  </Link>
                </li>
                <li>
                  <Link href="/caracteristicas" className="hover:underline underline-offset-4">
                    Características
                  </Link>
                </li>
                <li>
                  <Link href="/noticias" className="hover:underline underline-offset-4">
                    Noticias
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline underline-offset-4">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>

            {/* Tercera columna - Tendencia */}
            <div>
              <h3 className="font-semibold mb-4">Tendencia</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/que-es-karpentter-lite" className="hover:underline underline-offset-4">
                    ¿Qué es Karpentter Lite?
                  </Link>
                </li>
                <li>
                  <Link href="/precios" className="hover:underline underline-offset-4">
                    Planes y precios
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:underline underline-offset-4">
                    Karpentter Lite para profesionales
                  </Link>
                </li>
                <li>
                  <Link href="/facturacion-karpentter-lite" className="hover:underline underline-offset-4">
                    Facturación con Karpentter Lite
                  </Link>
                </li>
                <li>
                  <Link href="/guia-fiscal-y-facturacion" className="hover:underline underline-offset-4">
                    Pasos a seguir con mis impuestos
                  </Link>
                </li>
              </ul>
            </div>

            {/* Cuarta columna - Acerca de */}
            <div>
              <h3 className="font-semibold mb-4">Acerca de</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="hover:underline underline-offset-4">
                    Información global de la empresa
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:underline underline-offset-4">
                    Directorio mundial
                  </Link>
                </li>
                <li>
                  <Link href="/carreras" className="hover:underline underline-offset-4">
                    Carreras
                  </Link>
                </li>
                <li>
                  <Link href="/noticias" className="hover:underline underline-offset-4">
                    Noticias y prensa
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quinta columna - Información del sitio */}
            <div>
              <h3 className="font-semibold mb-4">Información del sitio</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/privacidad" className="hover:underline underline-offset-4">
                    Privacidad
                  </Link>
                </li>
                <li>
                  <Link href="/condiciones-uso" className="hover:underline underline-offset-4">
                    Condiciones de uso
                  </Link>
                </li>
                <li>
                  <Link href="/politica-devoluciones" className="hover:underline underline-offset-4">
                    Política de devoluciones
                  </Link>
                </li>
                <li>
                  <Link href="/legal" className="hover:underline underline-offset-4">
                    Legal
                  </Link>
                </li>
                <li>
                  <Link href="/legal/derechos-autor" className="hover:underline underline-offset-4">
                    Derechos de autor
                  </Link>
                </li>
                <li>
                  <Link href="/legal/marcas-registradas" className="hover:underline underline-offset-4">
                    Marca registrada
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Derechos de autor y aviso legal */}
          <div className="mt-8 pt-8 border-t border-gray-300 text-center">
            <p className="text-sm mb-4">© 2024 karpentter Cloud Solutions S.R.L. Todos los derechos reservados.</p>
            <p className="text-xs text-gray-500 max-w-4xl mx-auto">
              Se advierte al público que Karpentter Cloud Solutions SRL es supervisada solamente en materia de
              prevención de legitimación de capitales, financiamiento al terrorismo y financiamiento de la proliferación
              de armas de destrucción masiva, y además se encuentra sujeta a disposiciones vinculantes de la Unidad de
              Inteligencia Financiera del Instituto Costarricense sobre Drogas. Por lo tanto, la SUGEF no supervisa en
              materia financiera a Karpentter Cloud Solutions S.R.L, ni los negocios que ofrece, ni su seguridad,
              estabilidad o solvencia.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Chat Widget */}
      <div className="fixed bottom-4 left-4 z-50">
        {!showWhatsApp ? (
          <button
            onClick={() => setShowWhatsApp(true)}
            className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            aria-label="Abrir chat de WhatsApp"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="white"
              stroke="currentColor"
              strokeWidth="0"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 6.628 5.373 12 12 12s12-5.373 12-12c0-6.628-5.373-12-12-12zm0 22c-5.523 0-10-4.477-10-10S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
          </button>
        ) : (
          <div className="bg-white rounded-lg shadow-xl p-4 w-72 animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center">
                <div className="bg-green-500 rounded-full p-2 mr-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="white"
                    stroke="currentColor"
                    strokeWidth="0"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800">Chat con Karpentter</h3>
              </div>
              <button
                onClick={() => setShowWhatsApp(false)}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Cerrar chat"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="bg-green-50 p-3 rounded-lg mb-3">
              <p className="text-sm text-gray-700">Hola 👋 ¿En qué podemos ayudarte hoy?</p>
            </div>

            {/* Campo honeypot (invisible para usuarios, pero los bots lo rellenarán) */}
            <div className="absolute opacity-0 pointer-events-none" aria-hidden="true">
              <input type="text" name="website" ref={honeypotRef} tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-col">
              <textarea
                className="border border-gray-300 rounded-lg p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Escribe tu mensaje aquí..."
                rows={3}
                value={whatsAppMessage}
                onChange={(e) => setWhatsAppMessage(e.target.value)}
                aria-label="Tu mensaje para WhatsApp"
              ></textarea>

              {errorMessage && <p className="text-red-500 text-sm mb-2">{errorMessage}</p>}

              <button
                onClick={handleWhatsAppSubmit}
                className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center"
                disabled={!whatsAppMessage.trim() || isSubmitting}
              >
                <span>{isSubmitting ? "Enviando..." : "Enviar mensaje"}</span>
                {!isSubmitting && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-2"
                  >
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {mostrarVolverArriba && (
        <button
          onClick={volverArriba}
          className="fixed bottom-4 right-4 bg-blue-700 text-white p-2 rounded-full shadow-lg transition-opacity duration-300 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-opacity-50 w-12 h-12 flex items-center justify-center"
          aria-label="Volver arriba"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </>
  )
}
