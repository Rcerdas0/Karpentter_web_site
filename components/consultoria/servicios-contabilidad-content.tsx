"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion, useAnimation, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import "@/styles/servicios-contabilidad-animations.css"
import {
  CheckCircle2,
  Globe,
  BarChart3,
  FileText,
  DollarSign,
  PieChart,
  ClipboardCheck,
  Calculator,
  BookOpen,
  TrendingUp,
  FileSpreadsheet,
  ChevronRight,
} from "lucide-react"

// Regiones y países
const regions = [
  {
    id: "norte",
    name: "Norte América",
    countries: ["Estados Unidos", "Canadá", "México"],
    description:
      "Servicios especializados en normativas GAAP, impuestos federales y estatales, y cumplimiento regulatorio internacional.",
  },
  {
    id: "centro",
    name: "Centro América",
    countries: ["Costa Rica", "Panamá", "Guatemala", "El Salvador", "Honduras", "Nicaragua", "Belice"],
    description:
      "Expertos en legislación fiscal centroamericana, tratados comerciales regionales y optimización tributaria.",
  },
  {
    id: "sur",
    name: "Sur América",
    countries: [
      "Colombia",
      "Perú",
      "Chile",
      "Argentina",
      "Brasil",
      "Ecuador",
      "Uruguay",
      "Paraguay",
      "Bolivia",
      "Venezuela",
    ],
    description:
      "Especialistas en normativas contables locales, impuestos al valor agregado y estrategias de planificación financiera.",
  },
]

// Servicios de contabilidad
const services = [
  {
    id: "ventas",
    title: "Revisión de Ventas",
    description:
      "Análisis detallado de transacciones de ventas, verificación de impuestos aplicados y conciliación con sistemas de facturación electrónica.",
    icon: <BarChart3 className="h-10 w-10" />,
  },
  {
    id: "compras",
    title: "Revisión de Compras",
    description:
      "Validación de facturas de proveedores, clasificación de gastos y verificación de cumplimiento fiscal en adquisiciones locales e internacionales.",
    icon: <ClipboardCheck className="h-10 w-10" />,
  },
  {
    id: "bancos",
    title: "Conciliaciones Bancarias",
    description:
      "Reconciliación de cuentas bancarias, identificación de transacciones pendientes y ajustes contables necesarios para mantener registros precisos.",
    icon: <DollarSign className="h-10 w-10" />,
  },
  {
    id: "impuestos",
    title: "Declaraciones de Impuestos",
    description:
      "Preparaci��n y presentación de declaraciones fiscales mensuales, trimestrales y anuales según la normativa local de cada país.",
    icon: <FileText className="h-10 w-10" />,
  },
  {
    id: "nomina",
    title: "Procesamiento de Nómina",
    description:
      "Cálculo de salarios, deducciones, beneficios y obligaciones patronales conforme a la legislación laboral vigente en cada región.",
    icon: <Calculator className="h-10 w-10" />,
  },
  {
    id: "financieros",
    title: "Estados Financieros",
    description:
      "Elaboración de balances generales, estados de resultados, flujos de efectivo y cambios en el patrimonio con estándares internacionales.",
    icon: <FileSpreadsheet className="h-10 w-10" />,
  },
  {
    id: "activos",
    title: "Control de Activos Fijos",
    description:
      "Registro, depreciación y control de activos fijos, incluyendo revaluaciones y análisis de deterioro según normativas contables.",
    icon: <BookOpen className="h-10 w-10" />,
  },
  {
    id: "costos",
    title: "Contabilidad de Costos",
    description:
      "Implementación de sistemas de costeo por procesos, órdenes de producción o actividades para optimizar la rentabilidad empresarial.",
    icon: <PieChart className="h-10 w-10" />,
  },
  {
    id: "consolidacion",
    title: "Consolidación Financiera",
    description:
      "Integración de estados financieros de múltiples entidades, eliminación de transacciones intercompañía y reportes consolidados.",
    icon: <TrendingUp className="h-10 w-10" />,
  },
  {
    id: "auditoria",
    title: "Auditoría Interna",
    description:
      "Revisión de procesos contables, evaluación de controles internos y recomendaciones para mitigar riesgos financieros y operativos.",
    icon: <CheckCircle2 className="h-10 w-10" />,
  },
  {
    id: "internacional",
    title: "Contabilidad Internacional",
    description:
      "Conversión de estados financieros entre diferentes normativas (IFRS, GAAP) y asesoría en operaciones multinacionales.",
    icon: <Globe className="h-10 w-10" />,
  },
]

// Componente de partículas flotantes
const Particles = () => {
  const particlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = particlesRef.current
    if (!container) return

    // Crear partículas
    const particleCount = 30
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div")
      particle.classList.add("particle")

      // Tamaño aleatorio
      const size = Math.random() * 10 + 2
      particle.style.width = `${size}px`
      particle.style.height = `${size}px`

      // Posición aleatoria
      particle.style.left = `${Math.random() * 100}%`
      particle.style.top = `${Math.random() * 100}%`

      // Opacidad aleatoria
      particle.style.opacity = `${Math.random() * 0.5 + 0.1}`

      // Animación personalizada
      const duration = Math.random() * 20 + 10
      const delay = Math.random() * 5

      particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite alternate`

      container.appendChild(particle)
    }

    return () => {
      if (container) {
        while (container.firstChild) {
          container.removeChild(container.firstChild)
        }
      }
    }
  }, [])

  return <div ref={particlesRef} className="particles-container" />
}

// Componente de tarjeta de servicio con efecto 3D
const ServiceCard = ({ service, index }: { service: (typeof services)[0]; index: number }) => {
  const controls = useAnimation()
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  useEffect(() => {
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  return (
    <motion.div
      ref={ref}
      className="service-card glass-effect rounded-xl p-6 h-full"
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            delay: index * 0.1,
          },
        },
      }}
    >
      <div className="service-icon mb-4 text-teal-500 glow-pulse">{service.icon}</div>
      <h3 className="text-xl font-bold mb-2 neon-text">{service.title}</h3>
      <p className="text-gray-300">{service.description}</p>
    </motion.div>
  )
}

// Selector de región con efectos avanzados
const RegionSelector = () => {
  const [activeRegion, setActiveRegion] = useState(regions[0])
  const [autoplayEnabled, setAutoplayEnabled] = useState(true)
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)

  // Efecto para autoplay
  useEffect(() => {
    if (autoplayEnabled) {
      autoplayRef.current = setInterval(() => {
        setActiveRegion((prev) => {
          const currentIndex = regions.findIndex((r) => r.id === prev.id)
          const nextIndex = (currentIndex + 1) % regions.length
          return regions[nextIndex]
        })
      }, 5000)
    }

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current)
      }
    }
  }, [autoplayEnabled])

  // Detener autoplay al interactuar
  const handleRegionClick = (region: (typeof regions)[0]) => {
    setActiveRegion(region)
    setAutoplayEnabled(false)

    if (autoplayRef.current) {
      clearInterval(autoplayRef.current)
    }
  }

  return (
    <div className="mb-16">
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {regions.map((region) => (
          <button
            key={region.id}
            onClick={() => handleRegionClick(region)}
            className={`region-selector px-6 py-3 rounded-full text-lg font-medium transition-all ${
              activeRegion.id === region.id
                ? "bg-gradient-to-r from-teal-500 to-blue-500 text-white neon-border"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {region.name}
          </button>
        ))}

        <button
          onClick={() => setAutoplayEnabled(!autoplayEnabled)}
          className={`wave-button px-4 py-2 rounded-full text-sm ${
            autoplayEnabled ? "bg-teal-600 text-white" : "bg-gray-700 text-gray-300"
          }`}
        >
          {autoplayEnabled ? "Autoplay Activado" : "Activar Autoplay"}
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeRegion.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold mb-4 neon-text">{activeRegion.name}</h3>
          <p className="text-gray-300 mb-6">{activeRegion.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-lg font-semibold mb-3 text-teal-400">Países cubiertos:</h4>
              <ul className="space-y-2">
                {activeRegion.countries.map((country) => (
                  <motion.li
                    key={country}
                    className="flex items-center stagger-item"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <ChevronRight className="h-4 w-4 text-teal-500 mr-2" />
                    <span>{country}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3 text-teal-400">Especialidades regionales:</h4>
              <ul className="space-y-2">
                {[
                  "Normativas contables locales",
                  "Regulaciones fiscales específicas",
                  "Reportes financieros adaptados",
                  "Cumplimiento legal especializado",
                ].map((specialty, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center stagger-item"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <ChevronRight className="h-4 w-4 text-teal-500 mr-2" />
                    <span>{specialty}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// Componente principal
export default function ServiciosContabilidadContent() {
  // Referencias para animaciones de scroll
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [featuresRef, featuresInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [regionsRef, regionsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Efecto para activar animaciones de scroll
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active")
          }
        })
      },
      { threshold: 0.1 },
    )

    revealElements.forEach((el) => observer.observe(el))

    return () => {
      revealElements.forEach((el) => observer.unobserve(el))
    }
  }, [])

  // Efecto magnético para botones
  const magneticRef = useRef<HTMLButtonElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = magneticRef.current
    if (!button) return

    const rect = button.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`
  }

  const handleMouseLeave = () => {
    const button = magneticRef.current
    if (!button) return

    button.style.transform = "translate(0, 0)"
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Partículas flotantes */}
      <Particles />

      {/* Sección Hero */}
      <motion.section
        ref={heroRef}
        className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={heroInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="text-center mb-16">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6 neon-text"
            initial={{ y: -50, opacity: 0 }}
            animate={heroInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Servicios de Contabilidad
          </motion.h1>

          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-6 rounded-full"
            initial={{ width: 0 }}
            animate={heroInView ? { width: 96 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
          />

          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            Soluciones contables avanzadas con cobertura en más de 20 países de América. Nuestro equipo de expertos
            garantiza precisión, cumplimiento y excelencia en cada servicio.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <button
              ref={magneticRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="magnetic wave-button bg-gradient-to-r from-teal-500 to-blue-500 text-white px-8 py-4 rounded-xl font-medium text-lg shadow-lg hover:shadow-teal-500/25 transition-all"
            >
              Solicitar Consultoría
            </button>

            <button className="glass-effect px-8 py-4 rounded-xl font-medium text-lg border border-gray-600 hover:border-teal-500 transition-all">
              Ver Detalles
            </button>
          </motion.div>
        </div>

        {/* Características principales */}
        <motion.div
          ref={featuresRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={featuresInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="glass-effect rounded-xl p-6 reveal">
            <h3 className="text-xl font-bold mb-3 text-teal-400">Integración SaaS Avanzada</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Fusión perfecta entre servicios contables y tecnología SaaS</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Automatización de procesos contables complejos</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Sincronización en tiempo real con sistemas empresariales</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Acceso 24/7 desde cualquier dispositivo y ubicación</span>
              </li>
            </ul>
          </div>

          <div className="glass-effect rounded-xl p-6 reveal">
            <h3 className="text-xl font-bold mb-3 text-teal-400">Ventajas Competitivas</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Reducción de costos operativos hasta un 60%</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Eliminación de errores humanos mediante automatización</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Reportes financieros instantáneos y personalizables</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Cumplimiento automático de normativas fiscales</span>
              </li>
            </ul>
          </div>

          <div className="glass-effect rounded-xl p-6 reveal">
            <h3 className="text-xl font-bold mb-3 text-teal-400">Equipo de Expertos</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Profesionales con más de 20 años de experiencia</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Certificaciones internacionales en contabilidad</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Especialistas en normativas de múltiples países</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Formación continua en tecnologías emergentes</span>
              </li>
            </ul>
          </div>

          <div className="glass-effect rounded-xl p-6 reveal-left">
            <h3 className="text-xl font-bold mb-3 text-teal-400">Beneficios Adicionales</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Escalabilidad automática según crecimiento empresarial</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Backup automático y seguridad de datos avanzada</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Integración con más de 100 aplicaciones empresariales</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Soporte técnico especializado 24/7</span>
              </li>
            </ul>
          </div>

          <div className="glass-effect rounded-xl p-6 reveal">
            <h3 className="text-xl font-bold mb-3 text-teal-400">Excelencia Profesional</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Equipo multidisciplinario de contadores públicos</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Experiencia en auditorías internacionales</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Conocimiento profundo en IFRS y GAAP</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Metodologías probadas en empresas Fortune 500</span>
              </li>
            </ul>
          </div>

          <div className="glass-effect rounded-xl p-6 reveal-right">
            <h3 className="text-xl font-bold mb-3 text-teal-400">Compromiso de Calidad</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Garantía de precisión del 99.9% en todos los cálculos</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Entrega puntual de reportes y declaraciones</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Asesoría estratégica personalizada</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2" />
                <span>Mejora continua de procesos y servicios</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Cobertura regional */}
        <motion.div
          ref={regionsRef}
          className="mb-20"
          initial={{ opacity: 0 }}
          animate={regionsInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 neon-text">Cobertura Regional</h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Nuestros servicios de contabilidad están disponibles en más de 20 países de América, con especialistas
              locales que conocen las normativas específicas de cada región.
            </p>
          </div>

          <RegionSelector />
        </motion.div>

        {/* Servicios de contabilidad */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 neon-text">Nuestros Servicios</h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Ofrecemos una amplia gama de servicios contables especializados para empresas de todos los tamaños y
              sectores, adaptados a las necesidades específicas de cada cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>

        {/* Informes financieros */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 neon-text">Informes Financieros</h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Generamos informes financieros detallados y personalizados que proporcionan una visión clara y precisa del
              estado financiero de su empresa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="glass-effect rounded-xl p-6 h-full"
              whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
            >
              <h3 className="text-xl font-bold mb-3 text-teal-400">Informes Mensuales</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Balance general mensual con análisis comparativo</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Estado de resultados con indicadores de rendimiento</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Flujo de efectivo y proyecciones a corto plazo</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Análisis de cuentas por cobrar y por pagar</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Conciliaciones bancarias y ajustes contables</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="glass-effect rounded-xl p-6 h-full"
              whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
            >
              <h3 className="text-xl font-bold mb-3 text-teal-400">Informes Anuales</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Estados financieros anuales auditados</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Análisis de tendencias y comparativas interanuales</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Informes fiscales y declaraciones anuales</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Evaluación de rendimiento financiero y KPIs</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                  <span>Recomendaciones estratégicas para el siguiente año fiscal</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* CTA final */}
        <motion.div
          className="text-center morph-border glass-effect rounded-2xl p-10 max-w-4xl mx-auto"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4 neon-text">¿Listo para optimizar su contabilidad?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Nuestro equipo de expertos está preparado para ofrecerle soluciones contables personalizadas que se adapten
            perfectamente a las necesidades de su empresa.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="wave-button bg-gradient-to-r from-teal-500 to-blue-500 text-white px-8 py-4 rounded-xl font-medium text-lg shadow-lg hover:shadow-teal-500/25 transition-all">
              Solicitar Consultoría Gratuita
            </button>
            <button className="glass-effect px-8 py-4 rounded-xl font-medium text-lg border border-gray-600 hover:border-teal-500 transition-all">
              Ver Planes y Precios
            </button>
          </div>
        </motion.div>
      </motion.section>
    </div>
  )
}
