"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  TrendingUp,
  Building,
  Briefcase,
  ArrowRight,
  Clock,
  Calendar,
  Users,
  CheckCircle,
  XCircle,
  FileText,
  Download,
  Search,
} from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"

// Categorías de casos de estudio
const caseCategories = [
  {
    id: "todos",
    title: "Todos",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    id: "finanzas",
    title: "Finanzas",
    icon: <BarChart className="w-5 h-5" />,
  },
  {
    id: "retail",
    title: "Retail",
    icon: <Building className="w-5 h-5" />,
  },
  {
    id: "servicios",
    title: "Servicios",
    icon: <Users className="w-5 h-5" />,
  },
]

// Casos de estudio
const caseStudies = [
  {
    id: "caso-finanzas-1",
    title: "Transformación Digital en Banco Nacional",
    category: "finanzas",
    summary:
      "Implementación de un sistema de contabilidad en la nube que redujo los tiempos de cierre mensual en un 70%.",
    challenge:
      "El Banco Nacional enfrentaba largos procesos de cierre mensual que tomaban hasta 10 días, con alta dependencia de procesos manuales y riesgo de errores.",
    solution:
      "Implementamos nuestra solución de contabilidad en la nube con automatización de procesos, integración con sistemas existentes y dashboards en tiempo real.",
    results: [
      { metric: "Reducción del tiempo de cierre", value: "70%", positive: true },
      { metric: "Disminución de errores contables", value: "95%", positive: true },
      { metric: "ROI en el primer año", value: "320%", positive: true },
    ],
    testimonial: {
      quote:
        "La solución de Karpentter transformó completamente nuestros procesos financieros, permitiéndonos dedicar más tiempo al análisis estratégico y menos a tareas operativas.",
      author: "María González",
      position: "Directora Financiera, Banco Nacional",
    },
    image: "/placeholder.svg?height=400&width=600",
    logo: "/placeholder.svg?height=100&width=100",
    duration: "6 meses",
    year: 2022,
  },
  {
    id: "caso-retail-1",
    title: "Optimización de Gestión Fiscal para Cadena de Tiendas",
    category: "retail",
    summary:
      "Implementación de un sistema automatizado de facturación electrónica y gestión fiscal para una cadena con 50+ tiendas.",
    challenge:
      "La cadena de tiendas enfrentaba dificultades para gestionar la facturación electrónica en múltiples ubicaciones, con riesgos de incumplimiento fiscal y pérdida de tiempo en procesos manuales.",
    solution:
      "Desarrollamos una solución centralizada de facturación electrónica con integración a puntos de venta, validación automática y reportes fiscales en tiempo real.",
    results: [
      { metric: "Tiempo ahorrado en procesos fiscales", value: "85%", positive: true },
      { metric: "Reducción de multas por incumplimiento", value: "100%", positive: true },
      { metric: "Aumento en satisfacción de clientes", value: "45%", positive: true },
    ],
    testimonial: {
      quote:
        "El sistema no solo nos ayudó a cumplir con las regulaciones fiscales, sino que también mejoró significativamente la experiencia de nuestros clientes al agilizar el proceso de facturación.",
      author: "Carlos Ramírez",
      position: "Director de Operaciones, MegaRetail",
    },
    image: "/placeholder.svg?height=400&width=600",
    logo: "/placeholder.svg?height=100&width=100",
    duration: "4 meses",
    year: 2023,
  },
  {
    id: "caso-servicios-1",
    title: "Automatización de Nómina para Empresa de Servicios",
    category: "servicios",
    summary:
      "Implementación de un sistema de gestión de nómina que automatizó el cálculo de horas extras y beneficios para 500+ empleados.",
    challenge:
      "La empresa de servicios tenía dificultades para gestionar la nómina de sus empleados con diferentes horarios, ubicaciones y beneficios, resultando en errores frecuentes y descontento del personal.",
    solution:
      "Implementamos nuestra solución de gestión de nómina con registro biométrico, cálculo automático de horas extras y beneficios, y portal de autoservicio para empleados.",
    results: [
      { metric: "Reducción de errores en nómina", value: "98%", positive: true },
      { metric: "Tiempo ahorrado en procesamiento", value: "75%", positive: true },
      { metric: "Aumento en satisfacción de empleados", value: "60%", positive: true },
    ],
    testimonial: {
      quote:
        "La solución de Karpentter ha sido transformadora para nuestra gestión de recursos humanos. Los empleados ahora tienen total transparencia sobre sus pagos y beneficios, y nuestro equipo de RH puede enfocarse en tareas estratégicas.",
      author: "Laura Méndez",
      position: "Directora de RRHH, ServiPlus",
    },
    image: "/placeholder.svg?height=400&width=600",
    logo: "/placeholder.svg?height=100&width=100",
    duration: "3 meses",
    year: 2023,
  },
  {
    id: "caso-finanzas-2",
    title: "Consolidación Financiera para Grupo Empresarial",
    category: "finanzas",
    summary:
      "Implementación de un sistema de consolidación financiera para un grupo con 12 empresas en 5 países diferentes.",
    challenge:
      "El grupo empresarial enfrentaba dificultades para consolidar la información financiera de sus diferentes empresas, con distintas monedas, sistemas contables y regulaciones locales.",
    solution:
      "Desarrollamos una solución de consolidación financiera en la nube con conversión automática de monedas, ajustes de consolidación y reportes personalizados por país y empresa.",
    results: [
      { metric: "Reducción del tiempo de consolidación", value: "90%", positive: true },
      { metric: "Mejora en precisión de reportes", value: "99.8%", positive: true },
      { metric: "Ahorro anual en costos operativos", value: "$250,000", positive: true },
    ],
    testimonial: {
      quote:
        "La plataforma nos ha permitido tener una visión clara y precisa de nuestras finanzas a nivel global, facilitando la toma de decisiones estratégicas basadas en datos confiables y actualizados.",
      author: "Roberto Sánchez",
      position: "CFO, Grupo Empresarial Internacional",
    },
    image: "/placeholder.svg?height=400&width=600",
    logo: "/placeholder.svg?height=100&width=100",
    duration: "8 meses",
    year: 2022,
  },
]

// Componente de tarjeta de caso de estudio con animación optimizada
const CaseStudyCard = ({ caseStudy, index, onClick, isMobile }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration: 0.4,
        delay: isMobile ? 0 : index * 0.1,
        type: "spring",
        damping: 15,
      }}
      className="bg-white rounded-xl shadow-md overflow-hidden h-full cursor-pointer"
      whileHover={
        isMobile
          ? {}
          : { y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }
      }
      onClick={() => onClick(caseStudy.id)}
    >
      <div className="relative h-48 w-full">
        <Image
          src={caseStudy.image || "/placeholder.svg"}
          alt={caseStudy.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          loading="lazy"
        />
        <div className="absolute top-2 right-2">
          <Badge className="bg-blue-600">{caseStudy.category}</Badge>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start mb-4">
          <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
            <Image
              src={caseStudy.logo || "/placeholder.svg"}
              alt="Logo"
              fill
              sizes="48px"
              className="object-cover"
              loading="lazy"
            />
          </div>
          <h3 className="text-xl font-bold">{caseStudy.title}</h3>
        </div>
        <p className="text-gray-700 mb-4 line-clamp-3">{caseStudy.summary}</p>
        <div className="flex justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            <span>{caseStudy.duration}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{caseStudy.year}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Componente de detalle de caso de estudio con animación optimizada
const CaseStudyDetail = ({ caseStudy, onClose, isMobile }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{
        duration: 0.4,
        type: "spring",
        damping: 15,
      }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
    >
      <div className="relative h-64 w-full">
        <Image
          src={caseStudy.image || "/placeholder.svg"}
          alt={caseStudy.title}
          fill
          sizes="100vw"
          className="object-cover"
          loading="lazy"
          priority
        />
        <div className="absolute top-4 right-4">
          <Button variant="ghost" className="bg-white/80 hover:bg-white" onClick={onClose}>
            <XCircle className="w-5 h-5" />
          </Button>
        </div>
        <div className="absolute bottom-4 left-4 flex items-center">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-4 border-white mr-4">
            <Image
              src={caseStudy.logo || "/placeholder.svg"}
              alt="Logo"
              fill
              sizes="64px"
              className="object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <Badge className="bg-blue-600 mb-2">{caseStudy.category}</Badge>
            <h2 className="text-2xl font-bold text-white drop-shadow-lg">{caseStudy.title}</h2>
          </div>
        </div>
      </div>
      <div className="p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-blue-600" />
              El Desafío
            </h3>
            <p className="text-gray-700">{caseStudy.challenge}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
              Nuestra Solución
            </h3>
            <p className="text-gray-700">{caseStudy.solution}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
              Resultados
            </h3>
            <ul className="space-y-2">
              {caseStudy.results.map((result, index) => (
                <li key={index} className="flex items-center">
                  {result.positive ? (
                    <CheckCircle className="w-4 h-4 mr-2 text-green-600 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 mr-2 text-red-600 flex-shrink-0" />
                  )}
                  <span className="text-gray-700">{result.metric}: </span>
                  <span className={`font-semibold ml-1 ${result.positive ? "text-green-600" : "text-red-600"}`}>
                    {result.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-gray-50 p-4 md:p-6 rounded-lg mb-8">
          <blockquote className="text-lg italic text-gray-700 mb-4">"{caseStudy.testimonial.quote}"</blockquote>
          <div className="flex items-center">
            <div>
              <p className="font-semibold">{caseStudy.testimonial.author}</p>
              <p className="text-sm text-gray-600">{caseStudy.testimonial.position}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <Button variant="outline" onClick={onClose}>
            Volver a casos de estudio
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4 mr-2" />
            Descargar PDF
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

// Componente de búsqueda
const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative max-w-md mx-auto mb-8">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Buscar casos de estudio..."
        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
      />
    </div>
  )
}

// Componente principal optimizado
export default function CasosEstudioContent() {
  const [activeCategory, setActiveCategory] = useState("todos")
  const [selectedCase, setSelectedCase] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)
  const isMobile = useMobile()

  // Referencias para animaciones
  const headerRef = useRef(null)
  const casesRef = useRef(null)
  const ctaRef = useRef(null)

  // Controles de animación
  const headerControls = useAnimation()
  const casesControls = useAnimation()
  const ctaControls = useAnimation()

  // Detectar cuando los elementos están en vista
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const casesInView = useInView(casesRef, { once: true, amount: 0.1 })
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (casesInView) casesControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [headerInView, casesInView, ctaInView, headerControls, casesControls, ctaControls])

  // Efecto para simular carga de página
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Filtrar casos de estudio por categoría y término de búsqueda
  const filteredCases = useMemo(() => {
    let filtered = caseStudies

    // Filtrar por categoría
    if (activeCategory !== "todos") {
      filtered = filtered.filter((caseStudy) => caseStudy.category === activeCategory)
    }

    // Filtrar por término de búsqueda
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (caseStudy) =>
          caseStudy.title.toLowerCase().includes(term) ||
          caseStudy.summary.toLowerCase().includes(term) ||
          caseStudy.category.toLowerCase().includes(term),
      )
    }

    return filtered
  }, [activeCategory, searchTerm])

  // Encontrar el caso seleccionado
  const caseDetail = caseStudies.find((caseStudy) => caseStudy.id === selectedCase)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.div
        ref={headerRef}
        className="relative min-h-[40vh] md:min-h-[60vh] flex items-center justify-center bg-gradient-to-r from-blue-900 to-blue-700 text-white overflow-hidden"
        initial="hidden"
        animate={headerControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        {/* Elementos decorativos - reducidos en móvil para mejor rendimiento */}
        {!isMobile && (
          <>
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -mr-32 -mt-32 opacity-30"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-48 h-48 bg-blue-700 rounded-full -ml-24 -mb-24 opacity-20"
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, -90, 0],
              }}
              transition={{
                duration: 15,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />
          </>
        )}

        {/* Contenido del hero */}
        <div className="container mx-auto px-4 z-10 text-center py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">Casos de Estudio</h1>
            <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-6 md:mb-8">
              Descubre cómo nuestras soluciones han transformado los negocios de nuestros clientes.
            </p>
            <motion.div whileHover={isMobile ? {} : { scale: 1.05 }} whileTap={isMobile ? {} : { scale: 0.95 }}>
              <Button
                className="bg-white text-blue-900 hover:bg-blue-50 text-base md:text-lg px-6 py-2 md:px-8 md:py-6 rounded-full"
                onClick={() => {
                  const element = document.getElementById("cases-section")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Explorar casos
                <motion.div
                  animate={isMobile ? {} : { x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                  className="ml-2"
                >
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Casos de Estudio */}
      <motion.section
        id="cases-section"
        ref={casesRef}
        className="py-12 md:py-20 bg-white"
        initial="hidden"
        animate={casesControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.6 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={casesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 md:mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 text-blue-900">
              Nuestros Casos de Éxito
            </h2>
            <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
              Conoce cómo hemos ayudado a empresas de diferentes sectores a optimizar sus procesos contables y
              financieros, logrando resultados excepcionales.
            </p>
          </motion.div>

          {/* Barra de búsqueda */}
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          {/* Tabs de categorías */}
          <div className="flex justify-center mb-8">
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="grid w-full max-w-md grid-cols-4">
                {caseCategories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="text-sm md:text-base flex items-center justify-center"
                  >
                    <span className="mr-2">{category.icon}</span>
                    <span className="hidden md:inline">{category.title}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <AnimatePresence mode="wait">
            {selectedCase ? (
              <motion.div
                key="detail"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <CaseStudyDetail caseStudy={caseDetail} onClose={() => setSelectedCase(null)} isMobile={isMobile} />
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {filteredCases.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCases.map((caseStudy, index) => (
                      <CaseStudyCard
                        key={caseStudy.id}
                        caseStudy={caseStudy}
                        index={index}
                        onClick={(id) => setSelectedCase(id)}
                        isMobile={isMobile}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-lg text-gray-600">
                      No se encontraron casos de estudio que coincidan con tu búsqueda.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => {
                        setSearchTerm("")
                        setActiveCategory("todos")
                      }}
                    >
                      Limpiar filtros
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        ref={ctaRef}
        className="py-12 md:py-20 bg-blue-900 text-white"
        initial="hidden"
        animate={ctaControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.6 } },
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6">
                ¿Listo para transformar tu negocio?
              </h2>
              <p className="text-lg md:text-xl mb-6 md:mb-8">
                Descubre cómo nuestras soluciones pueden ayudarte a optimizar tus procesos contables y financieros.
              </p>
              <motion.div whileHover={isMobile ? {} : { scale: 1.05 }} whileTap={isMobile ? {} : { scale: 0.95 }}>
                <Link href="/contact">
                  <Button className="bg-white text-blue-900 hover:bg-blue-50 text-base md:text-lg px-5 py-2 md:px-6 md:py-3">
                    Solicitar una demostración
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
