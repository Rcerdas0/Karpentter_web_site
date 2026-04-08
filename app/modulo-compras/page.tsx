"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  ShoppingCart,
  FileText,
  CheckSquare,
  TrendingUp,
  Package,
  BarChart,
  ArrowRight,
  PieChart,
  Settings,
  Puzzle,
  Phone,
  Mail,
  MapPin,
  Star,
  Award,
  Workflow,
  Activity,
  Search,
  DollarSign,
  Truck,
  Target,
  Clock,
  Calculator,
  Receipt,
  Building,
  CreditCard,
  Handshake,
  Eye,
  CheckCircle,
  TrendingDown,
} from "lucide-react"

import "../../styles/compras-advanced-animations.css"

// Navigation rail sections
const railSections = [
  { id: "hero", label: "Inicio", icon: ShoppingCart },
  { id: "features", label: "Características", icon: Settings },
  { id: "benefits", label: "Beneficios", icon: Award },
  { id: "process", label: "Proceso", icon: Workflow },
  { id: "analytics", label: "Análisis", icon: BarChart },
  { id: "integrations", label: "Integraciones", icon: Puzzle },
  { id: "cta", label: "Contacto", icon: Phone },
]

export default function ModuloCompras() {
  const [activeSection, setActiveSection] = useState("hero")
  const [showBackToTop, setShowBackToTop] = useState(false)
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, -50])
  const y2 = useTransform(scrollY, [0, 300], [0, 50])

  // Force scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY
      setShowBackToTop(currentScroll > 200)

      // Update active section based on scroll position
      const sections = railSections.map((section) => section.id)
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offsetTop = element.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  }

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navigation Rail */}
      <nav className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 p-2">
          <div className="flex flex-col space-y-2">
            {railSections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`group relative p-3 rounded-xl transition-all duration-300 ${
                  activeSection === section.id
                    ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                    : "text-gray-600 hover:bg-gray-100 hover:text-green-600"
                }`}
                title={section.label}
              >
                <section.icon className="w-5 h-5" />
                <span className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  {section.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-green-900 to-emerald-900"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            style={{ y: y1 }}
            className="absolute top-20 left-20 w-72 h-72 bg-green-500/20 rounded-full blur-3xl animate-pulse"
          />
          <motion.div
            style={{ y: y2 }}
            className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse delay-1000"
          />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            className="absolute top-1/4 left-1/4 w-16 h-16 border-2 border-white/20 rotate-45"
          />
          <motion.div
            animate={{
              rotate: -360,
              y: [0, -20, 0],
            }}
            transition={{
              duration: 15,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="absolute top-3/4 right-1/4 w-12 h-12 bg-gradient-to-r from-green-400/30 to-emerald-400/30 rounded-full"
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center text-white max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
                <ShoppingCart className="w-5 h-5 mr-2 text-green-300" />
                <span className="text-sm font-medium">Módulo de Compras Inteligente</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-white via-green-100 to-emerald-100 bg-clip-text text-transparent">
                Compras que
              </span>
              <br />
              <span className="text-white">Optimizan Costos</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto leading-relaxed"
            >
              Automatice todo el proceso de compras desde la solicitud hasta el pago, con control total de costos,
              proveedores y inventarios
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-green-500/25 transform hover:scale-105 transition-all duration-300 group">
                Solicitar Demo
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg rounded-full backdrop-blur-sm"
              >
                Ver Características
              </Button>
            </motion.div>

            {/* Floating metrics */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
            >
              {[
                { label: "Ahorro en Costos", value: "25%", icon: TrendingDown },
                { label: "Tiempo Reducido", value: "60%", icon: Clock },
                { label: "Precisión Procesos", value: "99%", icon: CheckCircle },
              ].map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <metric.icon className="w-8 h-8 text-green-300 mb-3 mx-auto" />
                  <div className="text-3xl font-bold mb-2">{metric.value}</div>
                  <div className="text-green-100 text-sm">{metric.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-green-600 bg-clip-text text-transparent">
              Funcionalidades Completas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Gestione todo el ciclo de compras con herramientas profesionales y automatización inteligente
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Solicitudes de Compra",
                description: "Genere y apruebe solicitudes con flujos de trabajo personalizables",
                icon: FileText,
                color: "from-blue-500 to-cyan-500",
                features: ["Formularios Dinámicos", "Aprobaciones Multi-nivel", "Historial Completo"],
              },
              {
                title: "Gestión de Cotizaciones",
                description: "Compare proveedores y seleccione las mejores ofertas automáticamente",
                icon: Search,
                color: "from-purple-500 to-pink-500",
                features: ["Comparación Automática", "Matriz de Evaluación", "Negociación Digital"],
              },
              {
                title: "Órdenes de Compra",
                description: "Genere y gestione órdenes con seguimiento en tiempo real",
                icon: Receipt,
                color: "from-green-500 to-teal-500",
                features: ["Generación Automática", "Firmas Digitales", "Seguimiento GPS"],
              },
              {
                title: "Control de Proveedores",
                description: "Base de datos completa con evaluación y calificación",
                icon: Building,
                color: "from-orange-500 to-red-500",
                features: ["Perfil Completo", "Evaluación KPIs", "Certificaciones"],
              },
              {
                title: "Recepción de Mercancías",
                description: "Valide entregas con códigos QR y fotografías",
                icon: Package,
                color: "from-indigo-500 to-purple-500",
                features: ["Códigos QR", "Fotos Evidencia", "Control Calidad"],
              },
              {
                title: "Conciliación Facturas",
                description: "Automatice la conciliación con IA y machine learning",
                icon: Calculator,
                color: "from-cyan-500 to-blue-500",
                features: ["IA Avanzada", "OCR Facturas", "Matching Automático"],
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 h-full">
                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}
                  ></div>

                  {/* Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>

                  {/* Features list */}
                  <ul className="space-y-2">
                    {feature.features.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-500">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Beneficios Comprobados</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Optimice sus procesos de compras y obtenga resultados medibles desde el primer día
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Benefits list */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {[
                {
                  title: "Reducción de Costos",
                  description: "Ahorre hasta 25% en costos de compras con negociación automatizada",
                  icon: DollarSign,
                  metric: "-25%",
                },
                {
                  title: "Tiempo de Proceso",
                  description: "Reduzca el tiempo de compras de semanas a días",
                  icon: Clock,
                  metric: "-60%",
                },
                {
                  title: "Control de Inventarios",
                  description: "Optimice niveles de stock con predicciones de demanda",
                  icon: Package,
                  metric: "+40%",
                },
                {
                  title: "Transparencia Total",
                  description: "Visibilidad completa del proceso desde solicitud hasta pago",
                  icon: Eye,
                  metric: "100%",
                },
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{benefit.title}</h3>
                      <span className="text-2xl font-bold text-green-600">{benefit.metric}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Visual representation */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900">ROI Inmediato</h3>
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { label: "Ahorro Anual", value: "$250K", icon: DollarSign },
                      { label: "Eficiencia", value: "85%", icon: TrendingUp },
                      { label: "Precisión", value: "99%", icon: Target },
                      { label: "Satisfacción", value: "96%", icon: Star },
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                        viewport={{ once: true }}
                        className="text-center p-4 bg-white/80 rounded-xl backdrop-blur-sm"
                      >
                        <stat.icon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section
        id="process"
        className="py-20 bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 text-white relative overflow-hidden"
      >
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-green-100 bg-clip-text text-transparent">
              Proceso de Compras Completo
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Flujo de trabajo optimizado desde la solicitud hasta el pago final
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Solicitud de Compra",
                description: "Creación y aprobación de solicitudes con presupuesto validado",
                icon: FileText,
                features: ["Formularios Dinámicos", "Validación Presupuesto", "Aprobaciones Multi-nivel"],
              },
              {
                step: "02",
                title: "Cotizaciones",
                description: "Solicitud automática de cotizaciones a proveedores calificados",
                icon: Search,
                features: ["Invitación Automática", "Portal Proveedores", "Plazos Controlados"],
              },
              {
                step: "03",
                title: "Comparativo",
                description: "Análisis y comparación automática de cotizaciones recibidas",
                icon: BarChart,
                features: ["Matriz Comparativa", "Evaluación Técnica", "Scoring Automático"],
              },
              {
                step: "04",
                title: "Orden de Compra",
                description: "Generación automática de órdenes basada en mejor cotización",
                icon: Receipt,
                features: ["Generación Automática", "Términos Legales", "Condiciones Pago"],
              },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group relative"
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-500 h-full">
                  {/* Step number */}
                  <div className="text-6xl font-bold text-green-400/30 mb-4">{process.step}</div>

                  <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <process.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-2">{process.title}</h3>
                  <p className="text-green-100 mb-4 text-sm">{process.description}</p>

                  <ul className="space-y-2">
                    {process.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-green-200">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Connector line */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-green-400 to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Segunda fila de procesos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
            {[
              {
                step: "05",
                title: "Aprobación OC",
                description: "Flujo de aprobaciones con firmas digitales y notificaciones",
                icon: CheckSquare,
                features: ["Firmas Digitales", "Workflow Configurable", "Notificaciones Push"],
              },
              {
                step: "06",
                title: "Envío a Proveedores",
                description: "Transmisión automática de órdenes por múltiples canales",
                icon: Truck,
                features: ["Email Automático", "Portal Web", "EDI/XML"],
              },
              {
                step: "07",
                title: "Seguimiento",
                description: "Monitoreo en tiempo real de entregas y servicios",
                icon: Eye,
                features: ["Tracking GPS", "Alertas Automáticas", "Estados en Tiempo Real"],
              },
              {
                step: "08",
                title: "Recepción",
                description: "Validación de entregas con códigos QR y fotografías",
                icon: Package,
                features: ["Códigos QR", "Fotos Evidencia", "Control Calidad"],
              },
            ].map((process, index) => (
              <motion.div
                key={index + 4}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: (index + 4) * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group relative"
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-500 h-full">
                  {/* Step number */}
                  <div className="text-6xl font-bold text-green-400/30 mb-4">{process.step}</div>

                  <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <process.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-2">{process.title}</h3>
                  <p className="text-green-100 mb-4 text-sm">{process.description}</p>

                  <ul className="space-y-2">
                    {process.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-green-200">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Connector line */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-green-400 to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Tercera fila de procesos finales */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
            {[
              {
                step: "09",
                title: "Aprobación Servicio",
                description: "Validación y conformidad de servicios prestados",
                icon: CheckCircle,
                features: ["Evaluación Servicio", "Conformidad Digital", "Calificación Proveedor"],
              },
              {
                step: "10",
                title: "Ajuste Entregas",
                description: "Gestión de diferencias y ajustes en entregas de bienes",
                icon: Settings,
                features: ["Diferencias Cantidad", "Ajustes Calidad", "Devoluciones"],
              },
              {
                step: "11",
                title: "Conciliación",
                description: "Matching automático entre órdenes, entregas y facturas",
                icon: Calculator,
                features: ["IA Matching", "OCR Facturas", "Conciliación 3-Way"],
              },
              {
                step: "12",
                title: "Integración CxP",
                description: "Carga automática a inventarios y cuentas por pagar",
                icon: CreditCard,
                features: ["Carga Inventario", "Registro Gastos", "Integración Contable"],
              },
            ].map((process, index) => (
              <motion.div
                key={index + 8}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: (index + 8) * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group relative"
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-500 h-full">
                  {/* Step number */}
                  <div className="text-6xl font-bold text-green-400/30 mb-4">{process.step}</div>

                  <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <process.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-2">{process.title}</h3>
                  <p className="text-green-100 mb-4 text-sm">{process.description}</p>

                  <ul className="space-y-2">
                    {process.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-green-200">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Connector line para la última fila */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-green-400 to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Process flow visualization */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 max-w-4xl mx-auto">
              <Workflow className="w-16 h-16 text-green-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Automatización Inteligente</h3>
              <p className="text-green-100 mb-6 leading-relaxed">
                Nuestro sistema automatiza hasta el 80% de las tareas repetitivas, permitiendo que su equipo se enfoque
                en decisiones estratégicas y negociaciones de valor.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "Tareas Automatizadas", value: "80%" },
                  { label: "Tiempo Ahorrado", value: "15 hrs/sem" },
                  { label: "Errores Reducidos", value: "95%" },
                ].map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-green-400">{metric.value}</div>
                    <div className="text-sm text-green-200">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Analytics Section */}
      <section id="analytics" className="py-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Análisis y Control Avanzado</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tome decisiones informadas con dashboards en tiempo real y análisis predictivo
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Analytics features */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {[
                {
                  title: "Dashboards Ejecutivos",
                  description: "Visualice KPIs de compras, costos y eficiencia en tiempo real",
                  icon: BarChart,
                },
                {
                  title: "Análisis de Proveedores",
                  description: "Evalúe rendimiento, calidad y confiabilidad de proveedores",
                  icon: TrendingUp,
                },
                {
                  title: "Control Presupuestario",
                  description: "Monitoree gastos vs presupuesto con alertas automáticas",
                  icon: PieChart,
                },
                {
                  title: "Predicción de Demanda",
                  description: "IA que predice necesidades futuras basada en históricos",
                  icon: Activity,
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Visual dashboard mockup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-gray-50 to-green-50 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900">Control en Tiempo Real</h3>

                  {/* Mock dashboard elements */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Órdenes Activas</span>
                          <ShoppingCart className="w-4 h-4 text-green-600" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">156</div>
                        <div className="text-xs text-green-600">+8% vs mes anterior</div>
                      </div>
                      <div className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Ahorro Total</span>
                          <DollarSign className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">$45K</div>
                        <div className="text-xs text-green-600">+15% vs mes anterior</div>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-gray-600">Cumplimiento Presupuesto</span>
                        <Target className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "87%" }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          viewport={{ once: true }}
                          className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full"
                        ></motion.div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">87% del presupuesto utilizado</div>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Proveedores Activos</span>
                        <Building className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900">42</div>
                      <div className="text-xs text-blue-600">Calificación promedio: 4.8/5</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section id="integrations" className="py-20 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-green-600 bg-clip-text text-transparent">
              Integraciones Completas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conecte con todos sus sistemas para un flujo de información sin interrupciones
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: "Sistemas Financieros",
                integrations: ["Karpentter Finanzas", "SAP", "Oracle ERP", "QuickBooks"],
                icon: CreditCard,
                color: "from-green-500 to-emerald-500",
              },
              {
                category: "Cuentas por Pagar",
                integrations: ["Karpentter CxP", "Módulo Contabilidad", "Bancos", "Tesorería"],
                icon: Calculator,
                color: "from-blue-500 to-cyan-500",
              },
              {
                category: "Inventarios",
                integrations: ["Karpentter Inventarios", "WMS", "Códigos de Barras", "RFID"],
                icon: Package,
                color: "from-purple-500 to-pink-500",
              },
              {
                category: "Proveedores",
                integrations: ["Portal Proveedores", "EDI", "Catálogos Electrónicos", "Marketplace"],
                icon: Handshake,
                color: "from-orange-500 to-red-500",
              },
              {
                category: "Aprobaciones",
                integrations: ["Workflows", "Firmas Digitales", "Notificaciones", "Mobile App"],
                icon: CheckSquare,
                color: "from-indigo-500 to-purple-500",
              },
              {
                category: "Reportes",
                integrations: ["Power BI", "Tableau", "Excel", "PDF Automático"],
                icon: BarChart,
                color: "from-cyan-500 to-blue-500",
              },
            ].map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 h-full">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${integration.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <integration.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-4 text-gray-900">{integration.category}</h3>

                  <ul className="space-y-2">
                    {integration.integrations.map((item, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* API Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
              <Puzzle className="w-16 h-16 text-green-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900">APIs y Conectores Nativos</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Integre con cualquier sistema mediante nuestras APIs RESTful, conectores pre-construidos y webhooks.
                Soporte completo para EDI, XML, JSON y formatos estándar de la industria.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Conectores Disponibles", value: "200+" },
                  { label: "Tiempo de Integración", value: "< 1 día" },
                  { label: "Uptime Garantizado", value: "99.9%" },
                ].map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-green-50 rounded-xl">
                    <div className="text-2xl font-bold text-green-600">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
              <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
                Ver Documentación Técnica
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        className="py-20 bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 text-white relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-green-100 bg-clip-text text-transparent">
              Optimice sus Compras Hoy
            </h2>
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Únase a más de 500 empresas que han transformado sus procesos de compras con Karpentter
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-green-500/25 transform hover:scale-105 transition-all duration-300 group">
                Solicitar Demo Gratuito
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                variant="outline"
                className="border-white/30 text-white hover:bg-white hover:text-green-900 px-8 py-4 text-lg rounded-full backdrop-blur-sm transition-all duration-300"
              >
                Hablar con un Especialista
              </Button>
            </div>

            {/* ROI Calculator */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 mb-12"
            >
              <h3 className="text-2xl font-bold mb-6">Calcule su ROI</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: "Ahorro Promedio Anual", value: "$250,000", icon: DollarSign },
                  { label: "Tiempo Ahorrado", value: "15 hrs/semana", icon: Clock },
                  { label: "Reducción Errores", value: "95%", icon: CheckCircle },
                  { label: "ROI Típico", value: "300%", icon: TrendingUp },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <metric.icon className="w-8 h-8 text-green-300 mx-auto mb-3" />
                    <div className="text-2xl font-bold mb-2">{metric.value}</div>
                    <div className="text-green-100 text-sm">{metric.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact information */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="flex items-center justify-center space-x-3"
              >
                <Phone className="w-5 h-5 text-green-300" />
                <span className="text-green-100">+506 4070-0955</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex items-center justify-center space-x-3"
              >
                <Mail className="w-5 h-5 text-green-300" />
                <span className="text-green-100">compras@karpentter.com</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex items-center justify-center space-x-3"
              >
                <MapPin className="w-5 h-5 text-green-300" />
                <span className="text-green-100">San José, Costa Rica</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Back to top button */}
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={backToTop}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-40"
        >
          <ArrowRight className="w-6 h-6 transform -rotate-90" />
        </motion.button>
      )}
    </div>
  )
}
