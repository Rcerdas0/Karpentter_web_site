"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Handshake,
  Building,
  GraduationCap,
  Globe,
  ArrowRight,
  Calendar,
  FileText,
  ExternalLink,
  CheckCircle,
  Search,
  X,
} from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"

// Categorías de colaboraciones
const partnerCategories = [
  {
    id: "todos",
    title: "Todos",
    icon: <Handshake className="w-5 h-5" />,
  },
  {
    id: "empresas",
    title: "Empresas",
    icon: <Building className="w-5 h-5" />,
  },
  {
    id: "academicas",
    title: "Académicas",
    icon: <GraduationCap className="w-5 h-5" />,
  },
  {
    id: "internacionales",
    title: "Internacionales",
    icon: <Globe className="w-5 h-5" />,
  },
]

// Colaboraciones
const partnerships = [
  {
    id: "partner-empresa-1",
    name: "Microsoft",
    category: "empresas",
    description:
      "Alianza estratégica para integrar nuestras soluciones contables con Microsoft Dynamics 365 y la suite de Office 365.",
    benefits: [
      "Integración perfecta con herramientas de Microsoft",
      "Acceso a recursos de desarrollo avanzados",
      "Soporte técnico especializado",
      "Certificaciones exclusivas para nuestro equipo",
    ],
    projects: [
      {
        title: "Integración con Power BI",
        description: "Desarrollo de conectores personalizados para visualización avanzada de datos contables.",
        year: 2022,
      },
      {
        title: "Automatización con Power Automate",
        description: "Creación de flujos de trabajo automatizados para procesos contables recurrentes.",
        year: 2023,
      },
    ],
    logo: "/placeholder.svg?height=200&width=200",
    website: "https://www.microsoft.com",
    since: 2021,
  },
  {
    id: "partner-empresa-2",
    name: "SAP",
    category: "empresas",
    description:
      "Colaboración para desarrollar conectores entre nuestras soluciones contables en la nube y los sistemas ERP de SAP.",
    benefits: [
      "Acceso a APIs avanzadas de SAP",
      "Certificación oficial como partner de SAP",
      "Participación en eventos exclusivos",
      "Soporte técnico prioritario",
    ],
    projects: [
      {
        title: "Conector SAP S/4HANA",
        description:
          "Desarrollo de una solución de integración bidireccional para sincronización de datos financieros.",
        year: 2022,
      },
      {
        title: "Migración de datos legacy",
        description:
          "Herramienta para facilitar la migración de datos desde sistemas SAP antiguos a nuestra plataforma.",
        year: 2023,
      },
    ],
    logo: "/placeholder.svg?height=200&width=200",
    website: "https://www.sap.com",
    since: 2020,
  },
  {
    id: "partner-academica-1",
    name: "Universidad de Costa Rica",
    category: "academicas",
    description:
      "Colaboración académica para investigación en tecnologías contables y formación de futuros profesionales.",
    benefits: [
      "Acceso a talento emergente",
      "Colaboración en proyectos de investigación",
      "Participación en ferias de empleo",
      "Desarrollo conjunto de programas educativos",
    ],
    projects: [
      {
        title: "Programa de pasantías",
        description:
          "Oportunidades para estudiantes de contabilidad e informática para aplicar sus conocimientos en proyectos reales.",
        year: 2022,
      },
      {
        title: "Investigación en IA aplicada a contabilidad",
        description:
          "Proyecto conjunto para desarrollar algoritmos de detección de fraude y anomalías en datos contables.",
        year: 2023,
      },
    ],
    logo: "/placeholder.svg?height=200&width=200",
    website: "https://www.ucr.ac.cr",
    since: 2019,
  },
  {
    id: "partner-academica-2",
    name: "Instituto Tecnológico de Costa Rica",
    category: "academicas",
    description: "Alianza para el desarrollo de talento tecnológico y proyectos de innovación en fintech.",
    benefits: [
      "Acceso a laboratorios especializados",
      "Colaboración con investigadores",
      "Participación en hackathons",
      "Desarrollo de proyectos de graduación",
    ],
    projects: [
      {
        title: "Laboratorio Fintech",
        description: "Espacio de co-creación para el desarrollo de soluciones financieras innovadoras.",
        year: 2021,
      },
      {
        title: "Hackathon de Innovación Contable",
        description: "Evento anual para desarrollar soluciones a problemas reales del sector contable y financiero.",
        year: 2023,
      },
    ],
    logo: "/placeholder.svg?height=200&width=200",
    website: "https://www.tec.ac.cr",
    since: 2020,
  },
  {
    id: "partner-internacional-1",
    name: "XBRL International",
    category: "internacionales",
    description:
      "Membresía en el consorcio internacional que desarrolla y mantiene el estándar XBRL para reportes financieros digitales.",
    benefits: [
      "Participación en la definición de estándares",
      "Acceso temprano a nuevas especificaciones",
      "Networking internacional",
      "Certificaciones especializadas",
    ],
    projects: [
      {
        title: "Implementación de XBRL en Costa Rica",
        description: "Proyecto para adaptar el estándar XBRL a los requerimientos regulatorios costarricenses.",
        year: 2022,
      },
      {
        title: "Herramientas de validación XBRL",
        description:
          "Desarrollo de soluciones para validar la conformidad de reportes financieros con el estándar XBRL.",
        year: 2023,
      },
    ],
    logo: "/placeholder.svg?height=200&width=200",
    website: "https://www.xbrl.org",
    since: 2021,
  },
  {
    id: "partner-internacional-2",
    name: "International Federation of Accountants (IFAC)",
    category: "internacionales",
    description:
      "Colaboración con la organización global para la profesión contable para promover estándares internacionales y mejores prácticas.",
    benefits: [
      "Acceso a recursos educativos globales",
      "Participación en foros internacionales",
      "Adopción temprana de estándares",
      "Reconocimiento internacional",
    ],
    projects: [
      {
        title: "Programa de Certificación Internacional",
        description: "Desarrollo de un programa de certificación para contadores en tecnologías financieras avanzadas.",
        year: 2022,
      },
      {
        title: "Foro de Tecnología Contable",
        description: "Organización de eventos regionales sobre la transformación digital de la profesión contable.",
        year: 2023,
      },
    ],
    logo: "/placeholder.svg?height=200&width=200",
    website: "https://www.ifac.org",
    since: 2020,
  },
]

// Componente de tarjeta de colaboración con animación optimizada
const PartnerCard = ({ partner, index, onClick, isMobile }) => {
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
      onClick={() => onClick(partner.id)}
    >
      <div className="p-6">
        <div className="flex items-center mb-6">
          <div className="relative w-16 h-16 mr-4">
            <Image
              src={partner.logo || "/placeholder.svg"}
              alt={partner.name}
              fill
              sizes="64px"
              className="object-contain"
              loading="lazy"
            />
          </div>
          <div>
            <h3 className="text-xl font-bold">{partner.name}</h3>
            <Badge className="bg-teal-600 mt-1">{partner.category}</Badge>
          </div>
        </div>
        <p className="text-gray-700 mb-4 line-clamp-3">{partner.description}</p>
        <div className="flex justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            <span>Desde {partner.since}</span>
          </div>
          <div className="flex items-center text-teal-600">
            <span className="mr-1">Ver detalles</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Componente de detalle de colaboración con animación optimizada
const PartnerDetail = ({ partner, onClose, isMobile }) => {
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
      <div className="p-4 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="relative w-16 md:w-20 h-16 md:h-20 mr-4">
              <Image
                src={partner.logo || "/placeholder.svg"}
                alt={partner.name}
                fill
                sizes="(max-width: 768px) 64px, 80px"
                className="object-contain"
                loading="lazy"
                priority
              />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold">{partner.name}</h2>
              <Badge className="bg-teal-600 mt-1">{partner.category}</Badge>
            </div>
          </div>
          <Button variant="ghost" onClick={onClose} className="h-9 w-9 p-0">
            <X className="h-5 w-5" />
            <span className="sr-only">Cerrar</span>
          </Button>
        </div>

        <p className="text-gray-700 mb-6">{partner.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
              Beneficios de la Colaboración
            </h3>
            <ul className="space-y-2">
              {partner.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-teal-600" />
              Proyectos Destacados
            </h3>
            <div className="space-y-4">
              {partner.projects.map((project, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold">{project.title}</h4>
                  <p className="text-gray-600 text-sm mb-1">{project.description}</p>
                  <span className="text-xs text-gray-500">Año: {project.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center border-t pt-6 gap-4">
          <div className="flex items-center text-gray-600">
            <Calendar className="w-4 h-4 mr-2" />
            <span>Colaboración iniciada en {partner.since}</span>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" onClick={onClose}>
              Volver
            </Button>
            <a
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-teal-600 text-white hover:bg-teal-700 h-10 px-4 py-2"
            >
              <span className="mr-1">Visitar sitio web</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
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
        placeholder="Buscar colaboraciones..."
        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
      />
    </div>
  )
}

// Componente principal optimizado
export default function ColaboracionesContent() {
  const [activeCategory, setActiveCategory] = useState("todos")
  const [selectedPartner, setSelectedPartner] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)
  const isMobile = useMobile()

  // Referencias para animaciones
  const headerRef = useRef(null)
  const partnersRef = useRef(null)
  const ctaRef = useRef(null)

  // Controles de animación
  const headerControls = useAnimation()
  const partnersControls = useAnimation()
  const ctaControls = useAnimation()

  // Detectar cuando los elementos están en vista
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const partnersInView = useInView(partnersRef, { once: true, amount: 0.1 })
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (partnersInView) partnersControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [headerInView, partnersInView, ctaInView, headerControls, partnersControls, ctaControls])

  // Efecto para simular carga de página
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Filtrar colaboraciones por categoría y término de búsqueda
  const filteredPartners = useMemo(() => {
    let filtered = partnerships

    // Filtrar por categoría
    if (activeCategory !== "todos") {
      filtered = filtered.filter((partner) => partner.category === activeCategory)
    }

    // Filtrar por término de búsqueda
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (partner) =>
          partner.name.toLowerCase().includes(term) ||
          partner.description.toLowerCase().includes(term) ||
          partner.category.toLowerCase().includes(term),
      )
    }

    return filtered
  }, [activeCategory, searchTerm])

  // Encontrar la colaboración seleccionada
  const partnerDetail = partnerships.find((partner) => partner.id === selectedPartner)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.div
        ref={headerRef}
        className="relative min-h-[40vh] md:min-h-[60vh] flex items-center justify-center bg-gradient-to-r from-teal-900 to-teal-700 text-white overflow-hidden"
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
              className="absolute top-0 right-0 w-64 h-64 bg-teal-800 rounded-full -mr-32 -mt-32 opacity-30"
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
              className="absolute bottom-0 left-0 w-48 h-48 bg-teal-700 rounded-full -ml-24 -mb-24 opacity-20"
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
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">Colaboraciones</h1>
            <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-6 md:mb-8">
              Conoce nuestras alianzas estratégicas con empresas, instituciones académicas y organizaciones
              internacionales.
            </p>
            <motion.div whileHover={isMobile ? {} : { scale: 1.05 }} whileTap={isMobile ? {} : { scale: 0.95 }}>
              <Button
                className="bg-white text-teal-900 hover:bg-teal-50 text-base md:text-lg px-6 py-2 md:px-8 md:py-6 rounded-full"
                onClick={() => {
                  const element = document.getElementById("partners-section")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Explorar colaboraciones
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

      {/* Colaboraciones */}
      <motion.section
        id="partners-section"
        ref={partnersRef}
        className="py-12 md:py-20 bg-white"
        initial="hidden"
        animate={partnersControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.6 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={partnersInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 md:mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 text-teal-900">
              Nuestras Alianzas Estratégicas
            </h2>
            <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
              Colaboramos con organizaciones líderes para ofrecer soluciones innovadoras y de vanguardia a nuestros
              clientes.
            </p>
          </motion.div>

          {/* Barra de búsqueda */}
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          {/* Tabs de categorías */}
          <div className="flex justify-center mb-8">
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="grid w-full max-w-md grid-cols-4">
                {partnerCategories.map((category) => (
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
            {selectedPartner ? (
              <motion.div
                key="detail"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <PartnerDetail partner={partnerDetail} onClose={() => setSelectedPartner(null)} isMobile={isMobile} />
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {filteredPartners.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPartners.map((partner, index) => (
                      <PartnerCard
                        key={partner.id}
                        partner={partner}
                        index={index}
                        onClick={(id) => setSelectedPartner(id)}
                        isMobile={isMobile}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-lg text-gray-600">
                      No se encontraron colaboraciones que coincidan con tu búsqueda.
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
        className="py-12 md:py-20 bg-teal-900 text-white"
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
                ¿Interesado en colaborar con nosotros?
              </h2>
              <p className="text-lg md:text-xl mb-6 md:mb-8">
                Estamos siempre abiertos a nuevas alianzas estratégicas que nos permitan innovar y crecer juntos.
              </p>
              <motion.div whileHover={isMobile ? {} : { scale: 1.05 }} whileTap={isMobile ? {} : { scale: 0.95 }}>
                <Link href="/contact">
                  <Button className="bg-white text-teal-900 hover:bg-teal-50 text-base md:text-lg px-5 py-2 md:px-6 md:py-3">
                    Contactar para colaboraciones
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
