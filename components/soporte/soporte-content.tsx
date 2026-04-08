"use client"

import { useState, useEffect, useMemo } from "react"
import { Container } from "@/components/ui/container"
import {
  Search,
  FileText,
  AlertTriangle,
  BookOpen,
  Users,
  GraduationCap,
  MessageSquare,
  User,
  Target,
  X,
  CheckCircle,
  AlertCircle,
  AlertOctagon,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function SoporteContent() {
  const [inputText, setInputText] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [showAllFaqs, setShowAllFaqs] = useState(false)
  const [filteredFaqs, setFilteredFaqs] = useState([])
  const [isSearching, setIsSearching] = useState(false)

  // Función para sanitizar el texto de entrada
  const sanitizeInput = (text: string): string => {
    // Eliminar etiquetas HTML y scripts para prevenir XSS
    return text
      .replace(/<[^>]*>/g, "")
      .replace(/javascript:/gi, "")
      .replace(/on\w+=/gi, "")
      .trim()
  }

  const faqs = [
    {
      question: "¿Cómo puedo contactar al soporte técnico?",
      answer:
        "Puedes contactar a nuestro equipo de soporte técnico las 24 horas del día, los 7 días de la semana a través de nuestro número telefónico 506 470 0955, mediante el formulario de contacto en esta página, o a través del chat en vivo disponible en nuestra plataforma.",
    },
    {
      question: "¿Cuánto tiempo tarda en responder el equipo de soporte?",
      answer:
        "Nuestro tiempo de respuesta promedio es de menos de 2 horas para consultas estándar. Para casos críticos, nuestro equipo responde en menos de 30 minutos. Nos comprometemos a resolver tu problema lo más rápido posible.",
    },
    {
      question: "¿Es necesario adquirir algún equipo especial?",
      answer:
        "Karpentter no requiere instalación ni el uso de equipos especiales para funcionar. Utiliza la tecnología SaaS (Software as a Service), donde los programas se encuentran en la nube y son ejecutados desde allí, utilizando el navegador de Internet.",
    },
    {
      question: "¿Tengo problemas con la visualización en Internet?",
      answer:
        "Algunos navegadores no permiten la ejecución de ciertas características de Karpentter. Por lo tanto, se recomienda utilizar Google Chrome como primera opción, y como segunda opción, Mozilla Firefox.",
    },
    {
      question: "¿Dónde y cómo está respaldada mi información?",
      answer:
        "Karpentter almacena toda la información en servidores de Google Cloud con las más altas certificaciones de seguridad. Utilizamos tecnología de vanguardia para garantizar la protección, redundancia y disponibilidad de tus datos. Además, realizamos copias de seguridad automáticas y contamos con protocolos de recuperación ante desastres para asegurar que tu información esté siempre protegida y accesible.",
    },
    {
      question: "¿Qué es una Certificación TIER III?",
      answer:
        "Es un sistema de clasificación para evaluar la fiabilidad de un centro de datos. Nuestros servidores en Google Cloud cumplen con estándares aún más rigurosos que el TIER III, ofreciendo una disponibilidad superior al 99.99%. La infraestructura de Google Cloud nos permite garantizar redundancia geográfica, protección contra fallos y un tiempo de actividad prácticamente ininterrumpido para todos nuestros servicios.",
    },
    {
      question: "¿La demostración del software es gratuita?",
      answer:
        "En efecto, las demostraciones del software se imparten de manera gratuita. Puedes coordinarlas a través del correo electrónico soporte@karpentter.com, llamando a la central telefónica o completando el formulario de contacto en nuestro sitio web.",
    },
    {
      question: "¿Se realizan actualizaciones al software?",
      answer:
        "Constantemente se realizan actualizaciones al software con lo último en tecnología, logrando adaptar los sistemas de acuerdo a los procesos y requerimientos de su empresa.",
    },
    {
      question: "¿Quiénes deben usar factura electrónica?",
      answer:
        "La obligatoriedad de la facturación electrónica varía según el país donde operes: \n\n" +
        "• Costa Rica: La Dirección General de Tributación estableció la obligatoriedad para profesionales del sector salud, contable, financiero-administrativo, legal, ingeniería, arquitectura, informática, meteorología, químicos, publicidad y periodismo.\n\n" +
        "• Panamá: La DGI ha implementado un plan gradual de adopción obligatoria para todos los contribuyentes, comenzando por grandes empresas y extendiéndose progresivamente a todos los sectores.\n\n" +
        "• Colombia: La DIAN requiere facturación electrónica para prácticamente todos los contribuyentes, con un calendario de implementación por sectores económicos.\n\n" +
        "• México: El SAT exige la facturación electrónica (CFDI) para todas las personas físicas y morales que realicen actividades económicas.\n\n" +
        "• Guatemala: La SAT ha establecido un cronograma de implementación obligatoria por tipo de contribuyente.\n\n" +
        "• El Salvador: El Ministerio de Hacienda está implementando gradualmente la obligatoriedad para todos los contribuyentes.\n\n" +
        "Karpentter te mantiene al día con los requisitos específicos de cada país donde operamos, asegurando que cumplas con todas las normativas locales.",
    },
    {
      question: "¿Cómo funciona el Demo de 15 días?",
      answer:
        "Durante 15 días podrás utilizar Karpentter con todas sus funciones. Crear una cuenta solo toma minutos y transcurridos los 15 días podrás seleccionar el plan que mejor se adapte a las necesidades de tu empresa, sin perder ninguna información que hayas ingresado durante el periodo de prueba.",
    },
    {
      question: "¿Puedo cambiar de plan en cualquier momento?",
      answer:
        "Puedes cambiar de Plan cada mes si así lo requieres, simplemente contáctanos a través de nuestro formulario de soporte o llamando al 506 470 0955. Nuestro equipo te asesorará para encontrar el plan que mejor se adapte a tus necesidades actuales.",
    },
    {
      question: "¿Cuándo puedo cancelar mi plan?",
      answer:
        "El plan que hayas seleccionado se puede cancelar en cualquier momento, no hay cláusulas de permanencia o contratos a largo plazo. Solo escríbenos 5 días antes de la finalización de tu plan a soporte@karpentter.com y te ayudaremos con el proceso.",
    },
    {
      question: "¿Cómo se compone el valor de facturación mensual?",
      answer:
        "El valor de facturación mensual está compuesto por el total de tus facturas de ventas más el total de tus notas débito. Nuestro sistema calcula automáticamente estos valores para facilitar tu gestión financiera y tributaria.",
    },
    {
      question: "¿Cuánto cuesta Karpentter?",
      answer:
        "Karpentter te ofrece diferentes planes para que elijas el que mejor se adapte a tu empresa. Contamos con planes desde USD 29,99 con Facturación Electrónica incluida. ¡Prueba gratis durante 15 días y comprueba por qué somos la opción preferida de muchas empresas en Costa Rica y la región!",
    },
  ]

  // Función para filtrar FAQs basado en la búsqueda
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredFaqs([])
      setIsSearching(false)
      return
    }

    setIsSearching(true)
    const query = searchQuery.toLowerCase()
    // Buscar en todas las preguntas, tanto visibles como ocultas
    const results = faqs.filter(
      (faq) => faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query),
    )
    setFilteredFaqs(results)
  }, [searchQuery]) // Solo depende de searchQuery, no de inputText

  // Función para resaltar términos de búsqueda
  const highlightText = (text, query) => {
    if (!query.trim() || !isSearching) return text

    try {
      const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi")
      const parts = text.split(regex)
      return parts.map((part, index) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={index} className="bg-yellow-200">
            {part}
          </mark>
        ) : (
          part
        ),
      )
    } catch (e) {
      // En caso de error con la expresión regular, devolver el texto sin resaltar
      return text
    }
  }

  // Determinar qué FAQs mostrar
  const faqsToDisplay = useMemo(() => {
    if (isSearching) return filteredFaqs
    return showAllFaqs ? faqs : faqs.slice(0, 4)
  }, [isSearching, filteredFaqs, showAllFaqs]) // No incluir faqs que es constante

  return (
    <main className="min-h-screen pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute right-0 top-0 w-1/2 h-full">
            <Image
              src="/placeholder.svg?key=skezn"
              alt=""
              width={800}
              height={600}
              className="object-cover"
              aria-hidden="true"
            />
          </div>
        </div>

        <Container className="px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Bienvenido al soporte de Karpentter</h1>
            <p className="text-xl mb-8">¿Cómo podemos ayudarte hoy?</p>

            <div className="relative max-w-2xl mx-auto">
              <div className="flex items-center bg-white rounded-lg overflow-hidden shadow-lg">
                <input
                  type="text"
                  placeholder="Buscar ayuda..."
                  className="flex-grow px-4 py-3 text-gray-800 focus:outline-none"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const sanitizedText = sanitizeInput(inputText)
                      setSearchQuery(sanitizedText)
                      const faqSection = document.getElementById("faq-section")
                      if (faqSection && sanitizedText.trim() !== "") {
                        setTimeout(() => {
                          faqSection.scrollIntoView({ behavior: "smooth" })
                        }, 300)
                      }
                    }
                  }}
                />
                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white p-3 transition-colors"
                  onClick={() => {
                    const sanitizedText = sanitizeInput(inputText)
                    setSearchQuery(sanitizedText)
                    const faqSection = document.getElementById("faq-section")
                    if (faqSection && sanitizedText.trim() !== "") {
                      setTimeout(() => {
                        faqSection.scrollIntoView({ behavior: "smooth" })
                      }, 300)
                    }
                  }}
                >
                  <Search className="h-6 w-6" />
                  <span className="sr-only">Buscar</span>
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Status Indicator */}
      <div className="bg-gray-100 py-2 border-b border-gray-200">
        <Container className="px-4">
          <div className="flex items-center justify-center text-sm">
            <div className="flex items-center">
              <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2"></span>
              <span className="text-gray-600">Todos los sistemas operativos</span>
            </div>
            <span className="mx-2 text-gray-400">|</span>
            <button
              onClick={() => setShowStatusModal(true)}
              className="text-blue-600 hover:underline flex items-center"
            >
              Estado completo
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </button>
          </div>
        </Container>
      </div>

      {/* Support Categories */}
      <section className="py-16 bg-white">
        <Container className="px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Portal de atención */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Portal de atención al cliente</h3>
                  <p className="text-gray-600 mb-4">Descubra cómo empezar con guías útiles para todos los usuarios.</p>
                  <Link href="/guias-usuario" className="text-blue-600 hover:underline font-medium">
                    Ver guías →
                  </Link>
                </div>
              </div>
            </div>

            {/* Problemas conocidos */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="bg-amber-100 p-3 rounded-lg mr-4">
                  <AlertTriangle className="h-8 w-8 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Problemas conocidos</h3>
                  <p className="text-gray-600 mb-4">
                    Ver soluciones alternativas y correcciones para los problemas informados.
                  </p>
                  <Link href="/problemas-conocidos" className="text-blue-600 hover:underline font-medium">
                    Ver soluciones →
                  </Link>
                </div>
              </div>
            </div>

            {/* Notas de versión */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="bg-purple-100 p-3 rounded-lg mr-4">
                  <BookOpen className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Notas de la versión</h3>
                  <p className="text-gray-600 mb-4">
                    Descubra las últimas actualizaciones de los servicios de Karpentter.
                  </p>
                  <Link href="/notas-version" className="text-blue-600 hover:underline font-medium">
                    Ver actualizaciones →
                  </Link>
                </div>
              </div>
            </div>

            {/* Documentación */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="bg-pink-100 p-3 rounded-lg mr-4">
                  <FileText className="h-8 w-8 text-pink-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Documentación técnica</h3>
                  <p className="text-gray-600 mb-4">Lea la documentación completa de los servicios de Karpentter.</p>
                  <Link href="/documentacion" className="text-blue-600 hover:underline font-medium">
                    Ver documentación →
                  </Link>
                </div>
              </div>
            </div>

            {/* Comunidad */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Comunidad</h3>
                  <p className="text-gray-600 mb-4">
                    Encuentre respuestas, comparta soluciones y conéctese con otros usuarios.
                  </p>
                  <Link href="/comunidad" className="text-blue-600 hover:underline font-medium">
                    Unirse a la comunidad →
                  </Link>
                </div>
              </div>
            </div>

            {/* Academia */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <GraduationCap className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Academia Karpentter</h3>
                  <p className="text-gray-600 mb-4">Aprenda a utilizar nuestros servicios con cursos y tutoriales.</p>
                  <Link href="/academia" className="text-blue-600 hover:underline font-medium">
                    Explorar cursos →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Servicios Section */}
      <section className="py-16 bg-gray-50">
        <Container className="px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nuestros Servicios</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Soluciones integrales para la gestión eficiente de tu empresa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Factura Electrónica */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Factura Electrónica</h3>
                  <p className="text-gray-600 mb-4">
                    Solución completa para la emisión, recepción y gestión de facturas electrónicas conforme a la
                    normativa fiscal de cada país.
                  </p>
                  <Link href="/servicios/factura-electronica" className="text-blue-600 hover:underline font-medium">
                    Conocer más →
                  </Link>
                </div>
              </div>
            </div>

            {/* Gestión de Nómina */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start">
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Gestión de Nómina</h3>
                  <p className="text-gray-600 mb-4">
                    Administra eficientemente la nómina de tu empresa, automatizando cálculos de salarios, deducciones,
                    prestaciones y generación de reportes.
                  </p>
                  <Link href="/servicios/gestion-nomina" className="text-blue-600 hover:underline font-medium">
                    Conocer más →
                  </Link>
                </div>
              </div>
            </div>

            {/* Precios de Transferencia */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start">
                <div className="bg-purple-100 p-3 rounded-lg mr-4">
                  <Target className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Precios de Transferencia</h3>
                  <p className="text-gray-600 mb-4">
                    Bases de datos especializadas para el Estudio de Precios de Transferencia, facilitando el
                    cumplimiento normativo en operaciones entre empresas vinculadas.
                  </p>
                  <Link href="/servicios/precios-transferencia" className="text-blue-600 hover:underline font-medium">
                    Conocer más →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-gray-50">
        <Container className="px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Contáctanos a cualquier hora y desde cualquier lugar</h2>
              <p className="text-lg text-gray-600 mb-8">
                Tienes soporte gratuito e ilimitado para comunicarte con nuestro equipo especializado 24/7. ¡Dinos cómo
                podemos ayudarte!
              </p>

              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <MessageSquare className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Conoce el mejor servicio para impulsar tu negocio</h3>
                  </div>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-md px-6 py-3 ml-16">
                  Llama al 506 470 0955
                </Button>
              </div>

              <div>
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <MessageSquare className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">¿Ya tienes una cuenta y necesitas ayuda?</h3>
                  </div>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-md px-6 py-3 ml-16">
                  Contactar a soporte
                </Button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold mb-6">¿Prefieres escribirnos? ¡Adelante!</h3>
              <p className="text-gray-600 mb-6">
                Nuestro equipo especializado te responderá en el menor tiempo posible.
              </p>

              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre completo*
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Juan Pérez"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Correo electrónico*
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="juanperez@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">¿En qué podemos ayudarte?*</label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="opcion1"
                        name="ayuda"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <label htmlFor="opcion1" className="ml-2 text-sm text-gray-700">
                        No tengo cuenta y quiero empezar a usar Karpentter
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="opcion2"
                        name="ayuda"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <label htmlFor="opcion2" className="ml-2 text-sm text-gray-700">
                        Soy cliente y quiero empezar a usar Karpentter
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="opcion3"
                        name="ayuda"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <label htmlFor="opcion3" className="ml-2 text-sm text-gray-700">
                        Ya tengo cuenta y necesito ayuda
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-1">
                    Cuéntanos más*
                  </label>
                  <textarea
                    id="mensaje"
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Cuéntanos un poco más, para darte una respuesta más rápida con el equipo especializado."
                  ></textarea>
                </div>

                <div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-md px-6 py-2">Enviar</Button>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {/* Solutions Section */}
      <section className="py-16 bg-blue-700 text-white">
        <Container className="px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInUp">
              <h2 className="text-3xl font-bold mb-8">Soluciones en segundos</h2>

              <div className="space-y-8">
                <div className="border-l-4 border-white pl-6 transition-all duration-300 hover:pl-8 stagger-item">
                  <h3 className="text-xl font-semibold mb-2 flex items-center">
                    <span className="bg-white p-2 rounded-md mr-3">
                      <FileText className="h-5 w-5 text-blue-600" />
                    </span>
                    Centro de soporte
                  </h3>
                  <p className="text-blue-100 mb-3">
                    Soporte 24/7 para ayudarte con tus situaciones, explorar nuevas funciones y optimizar tu trabajo.
                    Disponible para todos los clientes de Karpentter.
                  </p>
                  <Link
                    href="/centro-soporte"
                    className="text-white hover:underline font-medium inline-flex items-center group"
                  >
                    Conoce nuestro centro de soporte
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>

                <div className="border-l-4 border-white pl-6 transition-all duration-300 hover:pl-8 stagger-item">
                  <h3 className="text-xl font-semibold mb-2 flex items-center">
                    <span className="bg-white p-2 rounded-md mr-3">
                      <GraduationCap className="h-5 w-5 text-blue-600" />
                    </span>
                    Karpentter Academy
                  </h3>
                  <p className="text-blue-100 mb-3">
                    ¡El conocimiento es poder! Conviértete en un experto en Karpentter, aprende de profesionales y
                    certifícate con cursos especializados.
                  </p>
                  <Link
                    href="/karpentter-academy"
                    className="text-white hover:underline font-medium inline-flex items-center group"
                  >
                    Conoce Karpentter Academy
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>

                <div className="border-l-4 border-white pl-6 transition-all duration-300 hover:pl-8 stagger-item">
                  <h3 className="text-xl font-semibold mb-2 flex items-center">
                    <span className="bg-white p-2 rounded-md mr-3">
                      <Users className="h-5 w-5 text-blue-600" />
                    </span>
                    Karpentter Community
                  </h3>
                  <p className="text-blue-100 mb-3">
                    Únete a una gran comunidad de emprendedores y profesionales como tú que comparten sus experiencias y
                    conocimiento para crecer juntos.
                  </p>
                  <Link
                    href="/karpentter-community"
                    className="text-white hover:underline font-medium inline-flex items-center group"
                  >
                    Conoce Karpentter Community
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative animate-fadeInUp" style={{ animationDelay: "0.3s" }}>
              <div className="rounded-full bg-blue-600 overflow-hidden w-4/5 mx-auto transform transition-transform hover:scale-105 duration-300 shadow-xl">
                <div className="p-4">
                  <Image
                    src="/placeholder.svg?key=ksaor"
                    alt="Especialista de soporte de Karpentter"
                    width={600}
                    height={600}
                    className="object-cover rounded-full"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 md:bottom-4 md:right-4 bg-white text-blue-700 rounded-full p-3 shadow-lg animate-pulse-blue">
                <MessageSquare className="h-8 w-8" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 24/7 Support Section */}
      <section className="py-16 bg-gray-50">
        <Container className="px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Estamos para ti 24/7</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Tienes a todo un equipo dispuesto a ponerse la 10 por tu negocio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Soporte personalizado</h3>
              <p className="text-gray-600">
                Nos adaptamos a tu agenda y te ayudamos en el momento que lo necesites. ¡No pares las ruedas!
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <User className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Apoyo impulsado por humanos</h3>
              <p className="text-gray-600">
                Tendrás a una persona real a tu disposición para entender tu caso y brindarte la mejor solución.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Target className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Crecemos contigo</h3>
              <p className="text-gray-600">
                Tus observaciones y necesidades nutren a nuestro equipo para implementar mejoras y seguir dándote lo que
                necesitas.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white" id="faq-section">
        <Container className="px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Preguntas frecuentes</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Respuestas a las preguntas más comunes sobre nuestros servicios
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {/* Resultados de búsqueda */}
            {searchQuery.trim() !== "" && (
              <div className="mb-8 bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <p className="text-blue-700 font-medium">
                    {filteredFaqs.length === 0
                      ? "No se encontraron resultados"
                      : `Mostrando ${filteredFaqs.length} ${filteredFaqs.length === 1 ? "resultado" : "resultados"} para "${searchQuery}"`}
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("")
                      setInputText("")
                    }}
                    className="text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Limpiar búsqueda
                  </button>
                </div>
              </div>
            )}

            {/* FAQ Accordion */}
            <div className="space-y-6">
              {faqsToDisplay.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <details className="group">
                    <summary className="flex items-center justify-between p-6 cursor-pointer">
                      <h3 className="text-lg font-medium">
                        {isSearching ? highlightText(faq.question, searchQuery) : faq.question}
                      </h3>
                      <span className="ml-6 flex-shrink-0">
                        <svg
                          className="h-6 w-6 transform group-open:rotate-180"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </summary>
                    <div className="px-6 pb-6 pt-0">
                      <p className="text-gray-600 whitespace-pre-line">
                        {isSearching ? highlightText(faq.answer, searchQuery) : faq.answer}
                      </p>
                    </div>
                  </details>
                </div>
              ))}

              {!isSearching && (
                <div className="text-center mt-8">
                  {showAllFaqs ? (
                    <button
                      onClick={() => setShowAllFaqs(false)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-md transition-colors"
                    >
                      Ver menos preguntas
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowAllFaqs(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
                    >
                      Ver más preguntas
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-700 text-white">
        <Container className="px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">¿Necesitas ayuda inmediata?</h2>
            <p className="text-xl mb-8">
              Nuestro equipo de expertos está listo para ayudarte a resolver cualquier problema que tengas.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-3 rounded-md text-lg font-medium">
                Llamar ahora
              </Button>
              <Button className="bg-transparent border-2 border-white hover:bg-blue-800 px-8 py-3 rounded-md text-lg font-medium">
                Chatear con soporte
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Modal de Estado de Servicios */}
      {showStatusModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white z-10 border-b border-gray-200 flex justify-between items-center p-4">
              <h2 className="text-2xl font-bold">Estado de los Servicios de Karpentter</h2>
              <button onClick={() => setShowStatusModal(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="h-6 w-6" />
                <span className="sr-only">Cerrar</span>
              </button>
            </div>

            <div className="p-6">
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-2" />
                  <h3 className="text-xl font-bold">Todos los Sistemas Operativos</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {[
                    "Karpentter Centro de Datos - Costa Rica Este",
                    "Karpentter Centro de Datos - Costa Rica Oeste",
                    "Karpentter Centro de Datos - Panamá",
                    "Karpentter Centro de Datos - Colombia",
                    "Karpentter Amazon Cloud Público - Europa",
                    "Karpentter Google Cloud Público - EEUU Este",
                    "Karpentter Google Cloud Público - Japón",
                    "Karpentter Amazon Cloud Público - EEUU",
                    "Karpentter Google Cloud - Dedicado",
                    "Karpentter Amazon Cloud - Dedicado",
                    "Karpentter Google Cloud Público - Canadá",
                    "Karpentter Amazon Cloud - Australia",
                    "Karpentter Amazon Cloud - Europa",
                    "Karpentter Google Cloud Público - Arabia Saudita",
                  ].map((service, index) => (
                    <div key={index} className="flex items-center p-3 border border-gray-200 rounded-md">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    "Integraciones y Extensiones",
                    "Comunidad Karpentter",
                    "Sitio Web Karpentter",
                    "Academia Karpentter",
                  ].map((service, index) => (
                    <div key={index} className="flex items-center p-3 border border-gray-200 rounded-md">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 mt-6">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-1" />
                    <span className="text-sm">Operativo</span>
                  </div>
                  <div className="flex items-center">
                    <AlertCircle className="h-5 w-5 text-yellow-500 mr-1" />
                    <span className="text-sm">Rendimiento Degradado</span>
                  </div>
                  <div className="flex items-center">
                    <AlertOctagon className="h-5 w-5 text-orange-500 mr-1" />
                    <span className="text-sm">Interrupción Parcial</span>
                  </div>
                  <div className="flex items-center">
                    <AlertOctagon className="h-5 w-5 text-red-500 mr-1" />
                    <span className="text-sm">Interrupción Mayor</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-blue-500 mr-1" />
                    <span className="text-sm">Mantenimiento</span>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">Mantenimiento Programado</h3>
                <div className="border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <h4 className="font-semibold">Mantenimiento Programado de la Plataforma - 10 de Mayo</h4>
                    <span className="text-sm text-gray-500">10 Mayo, 2025 20:00 - 11 Mayo, 2025 01:00 UTC</span>
                  </div>
                  <p className="mb-2">
                    Karpentter implementará mejoras clave en la infraestructura y mejoras en la plataforma el sábado 10
                    de mayo de 2025, a partir de las 20:00 UTC.
                  </p>
                  <p className="mb-2">
                    Esta ventana de mantenimiento programada facilita la implementación de capacidades avanzadas de la
                    plataforma diseñadas para mejorar su experiencia general como usuario.
                  </p>
                  <p className="mb-2">
                    Durante esta ventana de mantenimiento, la plataforma Karpentter no estará disponible. La
                    funcionalidad completa del servicio se restaurará al finalizar, lo que le permitirá reanudar sus
                    operaciones comerciales.
                  </p>
                  <p className="mb-2">
                    Agradecemos su comprensión mientras continuamos evolucionando nuestra plataforma para satisfacer
                    mejor sus necesidades comerciales.
                  </p>
                  <p className="text-sm text-gray-500 mt-4">Publicado el 01 de Mayo, 2025 - 11:22 UTC</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Eventos Pasados</h3>

                <div className="space-y-6">
                  {[
                    { date: "4 de Mayo, 2025", events: "No se reportaron eventos." },
                    { date: "3 de Mayo, 2025", events: "No se reportaron eventos." },
                    { date: "2 de Mayo, 2025", events: "No se reportaron eventos." },
                    { date: "1 de Mayo, 2025", events: "No se reportaron eventos." },
                  ].map((day, index) => (
                    <div key={index}>
                      <h4 className="font-semibold mb-2">{day.date}</h4>
                      <p className="text-gray-600">{day.events}</p>
                    </div>
                  ))}

                  <div>
                    <h4 className="font-semibold mb-2">30 de Abril, 2025</h4>
                    <div className="border-l-4 border-yellow-500 pl-4 py-1 mb-4">
                      <h5 className="font-medium">Alertas de la Plataforma</h5>
                      <div className="space-y-3 mt-2">
                        <div>
                          <p className="font-medium">Resuelto - 16:49 UTC</p>
                          <p className="text-gray-600">Hemos confirmado que el problema ahora está resuelto.</p>
                          <p className="text-gray-600">
                            Nos disculpamos profundamente por cualquier impacto que este problema haya podido causar.
                            Agradecemos su paciencia y colaboración mientras trabajábamos en este problema.
                          </p>
                        </div>
                        <div>
                          <p className="font-medium">Monitoreo - 16:40 UTC</p>
                          <p className="text-gray-600">
                            El servicio ha sido restaurado; ahora debería poder reanudar las actividades normales.
                          </p>
                        </div>
                        <div>
                          <p className="font-medium">Investigando - 16:33 UTC</p>
                          <p className="text-gray-600">
                            Actualmente estamos investigando un problema que resulta en que los clientes experimenten un
                            rendimiento lento intermitente en la Plataforma Karpentter.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">29 de Abril, 2025</h4>
                    <div className="border-l-4 border-yellow-500 pl-4 py-1">
                      <h5 className="font-medium">Alertas de la Plataforma</h5>
                      <div className="space-y-3 mt-2">
                        <div>
                          <p className="font-medium">Resuelto - 11:10 UTC</p>
                          <p className="text-gray-600">Hemos confirmado que el problema ahora está resuelto.</p>
                        </div>
                        <div>
                          <p className="font-medium">Monitoreo - 10:55 UTC</p>
                          <p className="text-gray-600">
                            Los tiempos de carga del modelo han vuelto a la normalidad y el servicio ha sido restaurado.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-8">
                    <button className="text-blue-600 hover:underline">← Ver historial completo de eventos</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
