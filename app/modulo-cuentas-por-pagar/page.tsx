"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  CreditCard,
  Calendar,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  CheckCircle,
  Clock,
  DollarSign,
  Building,
  Smartphone,
  Globe,
  ArrowRight,
  Star,
  Target,
  Settings,
  Brain,
  Workflow,
  Receipt,
  Calculator,
  PieChart,
  AlertTriangle,
  CheckSquare,
  FileCheck,
  Timer,
  UserCheck,
  LineChart,
  Download,
  Check,
  Info,
  ExternalLink,
  Home,
} from "lucide-react"

export default function ModuloCuentasPorPagar() {
  const [activeSection, setActiveSection] = useState("hero")
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, 50])
  const y2 = useTransform(scrollY, [0, 300], [0, -50])

  // Ensure page renders from top
  useEffect(() => {
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [])

  // Navigation rail sections
  const sections = [
    { id: "hero", label: "Inicio", icon: Home },
    { id: "automatizacion", label: "Automatización IA", icon: Brain },
    { id: "procesamiento-documentos", label: "Procesamiento Documentos", icon: FileCheck },
    { id: "gestion-proveedores", label: "Gestión Proveedores", icon: Building },
    { id: "flujo-aprobaciones", label: "Flujo Aprobaciones", icon: CheckSquare },
    { id: "pagos-automaticos", label: "Pagos Automáticos", icon: CreditCard },
    { id: "control-presupuestario", label: "Control Presupuestario", icon: PieChart },
    { id: "conciliacion", label: "Conciliación", icon: FileCheck },
    { id: "reportes", label: "Reportes & Analytics", icon: BarChart3 },
    { id: "integraciones", label: "Integraciones", icon: Workflow },
    { id: "beneficios", label: "Beneficios", icon: Star },
  ]

  // Scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id)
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
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Navigation Rail */}
      <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-2 shadow-xl border border-white/20">
          <div className="flex flex-col space-y-2">
            {sections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`p-3 rounded-xl transition-all duration-300 group relative ${
                    activeSection === section.id
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                  title={section.label}
                >
                  <Icon className="w-5 h-5" />
                  <div
                    className={`absolute left-full ml-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none ${
                      activeSection === section.id ? "opacity-100" : ""
                    }`}
                  >
                    {section.label}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-cyan-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Zap className="w-4 h-4 mr-2" />
              Automatización Inteligente de Pagos
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Cuentas por Pagar
              </span>
              <br />
              <span className="text-gray-900">Inteligentes</span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Automatiza completamente tu gestión de proveedores, pagos y flujo de caja con inteligencia artificial
              avanzada. Control total, eficiencia máxima.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300"
                onClick={() => scrollToSection("automatizacion")}
              >
                Explorar Funcionalidades
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 text-lg rounded-xl transition-all duration-300"
              >
                Ver Demo en Vivo
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Floating Stats */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {[
              { label: "Reducción en Tiempo de Procesamiento", value: "85%", icon: Timer },
              { label: "Precisión en Pagos Automáticos", value: "99.9%", icon: Target },
              { label: "Ahorro en Costos Operativos", value: "60%", icon: TrendingUp },
            ].map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Automatización IA Section */}
      <section id="automatizacion" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Automatización con IA
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Inteligencia artificial que aprende de tus patrones de pago y optimiza automáticamente todo el proceso
              financiero.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {[
                {
                  icon: Brain,
                  title: "Predicción Inteligente de Pagos",
                  description:
                    "IA que analiza patrones históricos y predice las mejores fechas de pago para optimizar el flujo de caja.",
                },
                {
                  icon: Workflow,
                  title: "Automatización de Procesos",
                  description:
                    "Desde la recepción de facturas hasta el pago final, todo automatizado con validaciones inteligentes.",
                },
                {
                  icon: Shield,
                  title: "Detección de Fraudes",
                  description:
                    "Algoritmos avanzados que detectan anomalías y previenen pagos fraudulentos en tiempo real.",
                },
                {
                  icon: Calculator,
                  title: "Optimización de Descuentos",
                  description:
                    "Calcula automáticamente los mejores momentos para aprovechar descuentos por pronto pago.",
                },
                {
                  icon: Receipt,
                  title: "Clasificación Inteligente Línea por Línea",
                  description:
                    "IA avanzada que clasifica automáticamente cada línea de gasto con precisión contable y fiscal.",
                },
                {
                  icon: FileCheck,
                  title: "Registro en Tiempo Real",
                  description:
                    "Procesamiento automático de facturas sin intervención humana previa, 24/7 en tiempo real.",
                },
              ].map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-3 rounded-xl">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-3xl p-8 backdrop-blur-sm border border-white/20">
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">Procesamiento IA en Tiempo Real</h4>
                      <Badge className="bg-green-100 text-green-800">Activo</Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Facturas Procesadas</span>
                        <span className="font-semibold">1,247</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Pagos Automatizados</span>
                        <span className="font-semibold">892</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Ahorro Generado</span>
                        <span className="font-semibold text-green-600">$45,230</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <h4 className="font-semibold text-gray-900 mb-4">Predicciones IA</h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-sm">Optimizando flujo de caja para próxima semana</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm">Detectados 3 descuentos por pronto pago</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                        <span className="text-sm">Analizando patrones de proveedores</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Procesamiento Inteligente de Documentos Section */}
      <section
        id="procesamiento-documentos"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Procesamiento Inteligente de Documentos
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tecnología de vanguardia que procesa cualquier tipo de factura con IA avanzada, almacenamiento seguro en
              la nube y gestión documental completa.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-white/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-2xl"></div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6 relative z-10">
                  Clasificación IA Línea por Línea
                </h3>
                <div className="space-y-6 relative z-10">
                  {[
                    {
                      step: "Análisis OCR Avanzado",
                      description: "Extracción inteligente de datos de cada línea de la factura",
                      icon: Brain,
                      color: "emerald",
                    },
                    {
                      step: "Clasificación Automática",
                      description: "IA clasifica cada gasto según plan contable y normativas fiscales",
                      icon: Target,
                      color: "teal",
                    },
                    {
                      step: "Validación Cruzada",
                      description: "Verificación automática con órdenes de compra y contratos",
                      icon: CheckSquare,
                      color: "cyan",
                    },
                    {
                      step: "Registro Contable",
                      description: "Asientos automáticos con distribución de centros de costo",
                      icon: Calculator,
                      color: "blue",
                    },
                  ].map((step, index) => {
                    const Icon = step.icon
                    return (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-4"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        viewport={{ once: true }}
                      >
                        <div
                          className={`bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 p-3 rounded-xl shadow-lg`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{step.step}</h4>
                          <p className="text-gray-600 text-sm">{step.description}</p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Formatos Soportados</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { format: "PDF", icon: "📄", description: "Facturas PDF con OCR avanzado", supported: true },
                    { format: "HTML", icon: "🌐", description: "Facturas electrónicas HTML", supported: true },
                    { format: "XML", icon: "📋", description: "Documentos fiscales XML", supported: true },
                    { format: "Imágenes", icon: "🖼️", description: "JPG, PNG con reconocimiento", supported: true },
                  ].map((format, index) => (
                    <motion.div
                      key={index}
                      className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-200"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-2xl mb-2">{format.icon}</div>
                      <h5 className="font-semibold text-gray-900 mb-1">{format.format}</h5>
                      <p className="text-xs text-gray-600">{format.description}</p>
                      <Badge className="mt-2 bg-green-100 text-green-800">Soportado</Badge>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Registro en Tiempo Real</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-700">Procesamiento Automático 24/7</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Activo</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-700">Sin Intervención Humana</span>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Automático</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-700">Validación Instantánea</span>
                    </div>
                    <Badge className="bg-purple-100 text-purple-800">Tiempo Real</Badge>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Almacenamiento y Gestión Documental */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-xl border border-white/20 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-emerald-400/30 to-teal-400/30 rounded-full blur-xl"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-3 rounded-xl w-fit mb-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Almacenamiento en la Nube</h3>
                <p className="text-gray-600 mb-4">Documentos seguros por 5 años con acceso instantáneo</p>
                <ul className="space-y-2">
                  {[
                    "Almacenamiento por 5 años garantizado",
                    "Acceso desde cualquier dispositivo",
                    "Backup automático diario",
                    "Encriptación de extremo a extremo",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-xl border border-white/20 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-teal-400/30 to-cyan-400/30 rounded-full blur-xl"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-3 rounded-xl w-fit mb-4">
                  <Download className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Exportación/Importación Masiva</h3>
                <p className="text-gray-600 mb-4">Gestión masiva de documentos en cualquier momento</p>
                <ul className="space-y-2">
                  {[
                    "Exportación masiva en múltiples formatos",
                    "Importación automática desde email",
                    "Procesamiento por lotes",
                    "APIs para integraciones",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-xl border border-white/20 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-cyan-400/30 to-blue-400/30 rounded-full blur-xl"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-500 p-3 rounded-xl w-fit mb-4">
                  <Workflow className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Integración con Compras</h3>
                <p className="text-gray-600 mb-4">Seguimiento completo de órdenes de compra</p>
                <ul className="space-y-2">
                  {[
                    "Matching automático con OC",
                    "Seguimiento de entregas",
                    "Validación de precios y cantidades",
                    "Alertas de discrepancias",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-cyan-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gestión de Proveedores Section */}
      <section
        id="gestion-proveedores"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Gestión Integral de Proveedores
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Centraliza toda la información de tus proveedores con evaluación automática de riesgo y gestión
              inteligente de relaciones comerciales.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Building,
                title: "Base de Datos Centralizada",
                description:
                  "Información completa de proveedores con historial de pagos, evaluaciones y documentación.",
                features: [
                  "Datos fiscales actualizados",
                  "Historial de transacciones",
                  "Documentos digitalizados",
                  "Contactos múltiples",
                ],
              },
              {
                icon: BarChart3,
                title: "Evaluación de Riesgo",
                description: "Análisis automático de riesgo crediticio y financiero de cada proveedor.",
                features: ["Scoring automático", "Alertas de riesgo", "Análisis financiero", "Recomendaciones IA"],
              },
              {
                icon: UserCheck,
                title: "Onboarding Automático",
                description: "Proceso automatizado de alta de nuevos proveedores con validaciones inteligentes.",
                features: [
                  "Validación de datos",
                  "Verificación fiscal",
                  "Aprobación automática",
                  "Integración inmediata",
                ],
              },
              {
                icon: FileCheck,
                title: "Gestión Documental",
                description: "Almacenamiento y gestión inteligente de toda la documentación de proveedores.",
                features: [
                  "Digitalización automática",
                  "OCR inteligente",
                  "Versionado de documentos",
                  "Alertas de vencimiento",
                ],
              },
              {
                icon: LineChart,
                title: "Analytics de Proveedores",
                description: "Análisis detallado del desempeño y relación comercial con cada proveedor.",
                features: ["KPIs de desempeño", "Análisis de costos", "Tendencias de pago", "Reportes ejecutivos"],
              },
              {
                icon: Globe,
                title: "Proveedores Internacionales",
                description: "Gestión especializada para proveedores extranjeros con múltiples monedas.",
                features: ["Multi-moneda", "Tipos de cambio", "Regulaciones internacionales", "Pagos globales"],
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-3 rounded-xl w-fit mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <ul className="space-y-2">
                    {item.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Flujo de Aprobaciones Section */}
      <section id="flujo-aprobaciones" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Flujo de Aprobaciones Inteligente
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Automatiza completamente el proceso de aprobación de pagos con reglas inteligentes y flujos
              personalizables por monto y tipo de gasto.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-white/20">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Proceso de Aprobación Automatizado</h3>
                <div className="space-y-6">
                  {[
                    {
                      step: 1,
                      title: "Recepción Automática",
                      description: "Las facturas se reciben y procesan automáticamente con OCR inteligente",
                      status: "completed",
                    },
                    {
                      step: 2,
                      title: "Validación IA",
                      description: "Verificación automática de datos, precios y términos contractuales",
                      status: "completed",
                    },
                    {
                      step: 3,
                      title: "Enrutamiento Inteligente",
                      description: "Asignación automática al aprobador correcto según reglas predefinidas",
                      status: "active",
                    },
                    {
                      step: 4,
                      title: "Aprobación Digital",
                      description: "Aprobación con firma digital y trazabilidad completa",
                      status: "pending",
                    },
                    {
                      step: 5,
                      title: "Programación de Pago",
                      description: "Pago automático en la fecha óptima según flujo de caja",
                      status: "pending",
                    },
                  ].map((step, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                          step.status === "completed"
                            ? "bg-green-500 text-white"
                            : step.status === "active"
                              ? "bg-blue-500 text-white animate-pulse"
                              : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        {step.status === "completed" ? <Check className="w-4 h-4" /> : step.step}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{step.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Reglas de Aprobación Configurables</h4>
                <div className="space-y-4">
                  {[
                    { range: "< $1,000", approver: "Supervisor Directo", time: "Automático" },
                    { range: "$1,000 - $5,000", approver: "Gerente de Área", time: "< 2 horas" },
                    { range: "$5,000 - $25,000", approver: "Director Financiero", time: "< 24 horas" },
                    { range: "> $25,000", approver: "Comité Ejecutivo", time: "< 48 horas" },
                  ].map((rule, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-900">{rule.range}</span>
                        <Badge variant="outline">{rule.time}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{rule.approver}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Métricas de Aprobación</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">2.3h</div>
                    <div className="text-sm text-gray-600">Tiempo Promedio</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">98.5%</div>
                    <div className="text-sm text-gray-600">Tasa de Aprobación</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">156</div>
                    <div className="text-sm text-gray-600">Pendientes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">$2.3M</div>
                    <div className="text-sm text-gray-600">Monto Total</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pagos Automáticos Section */}
      <section
        id="pagos-automaticos"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-pink-50"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Pagos Automáticos Inteligentes
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ejecuta pagos automáticamente en el momento óptimo, con múltiples métodos de pago y optimización de flujo
              de caja en tiempo real.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: CreditCard,
                title: "Transferencias Bancarias",
                description: "ACH, SWIFT, SPEI automáticos",
                color: "from-blue-500 to-blue-600",
              },
              {
                icon: Smartphone,
                title: "Pagos Digitales",
                description: "PayPal, Stripe, wallets digitales",
                color: "from-green-500 to-green-600",
              },
              {
                icon: Receipt,
                title: "Cheques Digitales",
                description: "Generación y envío automático",
                color: "from-purple-500 to-purple-600",
              },
              {
                icon: Globe,
                title: "Pagos Internacionales",
                description: "Multi-moneda con mejor tipo de cambio",
                color: "from-orange-500 to-orange-600",
              },
            ].map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-br ${method.color} p-3 rounded-xl w-fit mb-4`}>
                  <method.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-gray-600 text-sm">{method.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-xl border border-white/20"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Optimización de Flujo de Caja</h3>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">Saldo Actual</span>
                    <span className="text-2xl font-bold text-green-600">$2,450,000</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Pagos Programados Hoy</h4>
                  {[
                    { vendor: "Proveedor ABC", amount: "$45,000", time: "10:00 AM", status: "scheduled" },
                    { vendor: "Servicios XYZ", amount: "$12,500", time: "2:00 PM", status: "scheduled" },
                    { vendor: "Suministros DEF", amount: "$8,750", time: "4:30 PM", status: "optimized" },
                  ].map((payment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{payment.vendor}</div>
                        <div className="text-sm text-gray-600">{payment.time}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{payment.amount}</div>
                        <Badge variant={payment.status === "optimized" ? "default" : "secondary"} className="text-xs">
                          {payment.status === "optimized" ? "Optimizado" : "Programado"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Configuración de Pagos</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-900">Pagos Automáticos</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Activo</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-blue-500" />
                      <span className="text-gray-900">Optimización de Timing</span>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Activo</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-purple-500" />
                      <span className="text-gray-900">Validación Dual</span>
                    </div>
                    <Badge className="bg-purple-100 text-purple-800">Activo</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Estadísticas de Pago</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">99.8%</div>
                    <div className="text-sm text-gray-600">Éxito en Pagos</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">1.2s</div>
                    <div className="text-sm text-gray-600">Tiempo Promedio</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">$12.5M</div>
                    <div className="text-sm text-gray-600">Pagado Este Mes</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">847</div>
                    <div className="text-sm text-gray-600">Transacciones</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Control Presupuestario Section */}
      <section id="control-presupuestario" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Control Presupuestario Inteligente
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Monitoreo en tiempo real del presupuesto con alertas automáticas, análisis de variaciones y proyecciones
              inteligentes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Budget Overview */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-xl border border-white/20"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Resumen Presupuestario</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { label: "Presupuesto Total", value: "$5,200,000", change: "+2.5%", color: "blue" },
                  { label: "Ejecutado", value: "$3,890,000", change: "74.8%", color: "green" },
                  { label: "Disponible", value: "$1,310,000", change: "25.2%", color: "purple" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`bg-gradient-to-br from-${item.color}-50 to-${item.color}-100 rounded-xl p-4`}
                  >
                    <div className="text-sm text-gray-600 mb-1">{item.label}</div>
                    <div className={`text-2xl font-bold text-${item.color}-600 mb-1`}>{item.value}</div>
                    <div className={`text-sm text-${item.color}-600`}>{item.change}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Ejecución por Departamento</h4>
                {[
                  { dept: "Operaciones", budget: 2000000, spent: 1650000, percentage: 82.5 },
                  { dept: "Marketing", budget: 800000, spent: 520000, percentage: 65.0 },
                  { dept: "IT", budget: 1200000, spent: 890000, percentage: 74.2 },
                  { dept: "RRHH", budget: 600000, spent: 480000, percentage: 80.0 },
                  { dept: "Administración", budget: 600000, spent: 350000, percentage: 58.3 },
                ].map((dept, index) => (
                  <motion.div
                    key={index}
                    className="bg-gray-50 rounded-lg p-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-900">{dept.dept}</span>
                      <span className="text-sm text-gray-600">
                        ${dept.spent.toLocaleString()} / ${dept.budget.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <motion.div
                        className={`h-2 rounded-full ${
                          dept.percentage > 90 ? "bg-red-500" : dept.percentage > 75 ? "bg-yellow-500" : "bg-green-500"
                        }`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${dept.percentage}%` }}
                        transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                        viewport={{ once: true }}
                      />
                    </div>
                    <div className="text-right text-sm text-gray-600">{dept.percentage}%</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Alerts and Controls */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Alertas Activas</h4>
                <div className="space-y-3">
                  {[
                    { type: "warning", message: "Marketing cerca del límite (95%)", icon: AlertTriangle },
                    { type: "info", message: "IT bajo presupuesto (-15%)", icon: Info },
                    { type: "success", message: "RRHH dentro del rango", icon: CheckCircle },
                  ].map((alert, index) => {
                    const Icon = alert.icon
                    return (
                      <div
                        key={index}
                        className={`flex items-start space-x-3 p-3 rounded-lg ${
                          alert.type === "warning"
                            ? "bg-yellow-50 border border-yellow-200"
                            : alert.type === "info"
                              ? "bg-blue-50 border border-blue-200"
                              : "bg-green-50 border border-green-200"
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 mt-0.5 ${
                            alert.type === "warning"
                              ? "text-yellow-600"
                              : alert.type === "info"
                                ? "text-blue-600"
                                : "text-green-600"
                          }`}
                        />
                        <span className="text-sm text-gray-700">{alert.message}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Controles Automáticos</h4>
                <div className="space-y-3">
                  {[
                    { control: "Límites por Departamento", status: true },
                    { control: "Aprobación Automática", status: true },
                    { control: "Alertas de Exceso", status: true },
                    { control: "Bloqueo Preventivo", status: false },
                  ].map((control, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700">{control.control}</span>
                      <div
                        className={`w-10 h-6 rounded-full ${control.status ? "bg-green-500" : "bg-gray-300"} relative transition-colors duration-200`}
                      >
                        <div
                          className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform duration-200 ${control.status ? "translate-x-5" : "translate-x-1"}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Proyección IA</h4>
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-indigo-600">$4.8M</div>
                    <div className="text-sm text-gray-600">Gasto Proyectado Anual</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">$400K</div>
                    <div className="text-sm text-gray-600">Ahorro Estimado</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">92%</div>
                    <div className="text-sm text-gray-600">Precisión del Modelo</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Conciliación Section */}
      <section id="conciliacion" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Conciliación Automática
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conciliación bancaria automática con IA que identifica y empareja transacciones, detecta discrepancias y
              genera reportes en tiempo real.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-white/20">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Proceso de Conciliación</h3>
                <div className="space-y-6">
                  {[
                    {
                      step: "Importación Automática",
                      description: "Conexión directa con bancos para importar movimientos en tiempo real",
                      icon: Download,
                      status: "active",
                    },
                    {
                      step: "Matching Inteligente",
                      description: "IA identifica y empareja automáticamente transacciones similares",
                      icon: Brain,
                      status: "active",
                    },
                    {
                      step: "Detección de Discrepancias",
                      description: "Algoritmos avanzados detectan diferencias y anomalías",
                      icon: AlertTriangle,
                      status: "completed",
                    },
                    {
                      step: "Resolución Automática",
                      description: "Resolución automática de diferencias menores predefinidas",
                      icon: CheckCircle,
                      status: "completed",
                    },
                  ].map((step, index) => {
                    const Icon = step.icon
                    return (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-4"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        viewport={{ once: true }}
                      >
                        <div
                          className={`p-3 rounded-xl ${
                            step.status === "active"
                              ? "bg-blue-500 animate-pulse"
                              : step.status === "completed"
                                ? "bg-green-500"
                                : "bg-gray-300"
                          }`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{step.step}</h4>
                          <p className="text-gray-600 text-sm">{step.description}</p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Estadísticas de Conciliación</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">98.7%</div>
                    <div className="text-sm text-gray-600">Matching Automático</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">15min</div>
                    <div className="text-sm text-gray-600">Tiempo Promedio</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">1,247</div>
                    <div className="text-sm text-gray-600">Transacciones Hoy</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">3</div>
                    <div className="text-sm text-gray-600">Discrepancias</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-xl border border-white/20"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Estado de Conciliación en Tiempo Real</h3>

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">Banco Principal</span>
                    <Badge className="bg-green-100 text-green-800">Conciliado</Badge>
                  </div>
                  <div className="text-2xl font-bold text-green-600 mb-1">$2,450,000</div>
                  <div className="text-sm text-gray-600">Última actualización: hace 2 min</div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Transacciones Recientes</h4>
                  {[
                    {
                      description: "Pago a Proveedor ABC",
                      amount: "-$45,000",
                      status: "matched",
                      time: "10:30 AM",
                      confidence: 99.8,
                    },
                    {
                      description: "Transferencia Interna",
                      amount: "+$125,000",
                      status: "matched",
                      time: "09:15 AM",
                      confidence: 100,
                    },
                    {
                      description: "Pago Servicios XYZ",
                      amount: "-$12,500",
                      status: "pending",
                      time: "08:45 AM",
                      confidence: 85.2,
                    },
                    {
                      description: "Depósito Cliente",
                      amount: "+$67,800",
                      status: "matched",
                      time: "08:20 AM",
                      confidence: 98.5,
                    },
                  ].map((transaction, index) => (
                    <motion.div
                      key={index}
                      className={`p-3 rounded-lg border ${
                        transaction.status === "matched"
                          ? "bg-green-50 border-green-200"
                          : transaction.status === "pending"
                            ? "bg-yellow-50 border-yellow-200"
                            : "bg-red-50 border-red-200"
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-sm">{transaction.description}</div>
                          <div className="text-xs text-gray-600">{transaction.time}</div>
                        </div>
                        <div className="text-right">
                          <div
                            className={`font-semibold ${
                              transaction.amount.startsWith("+") ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {transaction.amount}
                          </div>
                          <div className="text-xs text-gray-600">{transaction.confidence}% confianza</div>
                        </div>
                      </div>
                      <div className="flex items-center mt-2">
                        {transaction.status === "matched" ? (
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        ) : transaction.status === "pending" ? (
                          <Clock className="w-4 h-4 text-yellow-500 mr-2" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-red-500 mr-2" />
                        )}
                        <span
                          className={`text-xs ${
                            transaction.status === "matched"
                              ? "text-green-600"
                              : transaction.status === "pending"
                                ? "text-yellow-600"
                                : "text-red-600"
                          }`}
                        >
                          {transaction.status === "matched"
                            ? "Conciliado"
                            : transaction.status === "pending"
                              ? "Pendiente"
                              : "Discrepancia"}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white">
                  Ver Reporte Completo
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reportes & Analytics Section */}
      <section id="reportes" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Reportes & Analytics Avanzados
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dashboards ejecutivos en tiempo real con análisis predictivo, KPIs automatizados y reportes
              personalizables para cada nivel organizacional.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: BarChart3,
                title: "Dashboard Ejecutivo",
                description: "Vista 360° de todas las métricas financieras en tiempo real",
                metrics: ["Cash Flow", "ROI", "Liquidez", "Rentabilidad"],
              },
              {
                icon: PieChart,
                title: "Análisis de Gastos",
                description: "Categorización inteligente y análisis de patrones de gasto",
                metrics: ["Por Categoría", "Por Proveedor", "Tendencias", "Proyecciones"],
              },
              {
                icon: LineChart,
                title: "Reportes Predictivos",
                description: "IA que predice comportamientos futuros y optimizaciones",
                metrics: ["Forecasting", "Alertas", "Oportunidades", "Riesgos"],
              },
            ].map((report, index) => {
              const Icon = report.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-3 rounded-xl w-fit mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{report.title}</h3>
                  <p className="text-gray-600 mb-4">{report.description}</p>
                  <div className="space-y-2">
                    {report.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
                        {metric}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-xl border border-white/20"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">KPIs en Tiempo Real</h3>
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { label: "Días Promedio de Pago", value: "28.5", trend: "-2.3", color: "green" },
                  { label: "Descuentos Aprovechados", value: "89%", trend: "+5.2", color: "blue" },
                  { label: "Precisión en Pagos", value: "99.8%", trend: "+0.1", color: "purple" },
                  { label: "Ahorro Mensual", value: "$45K", trend: "+12.8", color: "emerald" },
                ].map((kpi, index) => (
                  <motion.div
                    key={index}
                    className={`bg-gradient-to-br from-${kpi.color}-50 to-${kpi.color}-100 rounded-xl p-4`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-sm text-gray-600 mb-1">{kpi.label}</div>
                    <div className={`text-2xl font-bold text-${kpi.color}-600 mb-1`}>{kpi.value}</div>
                    <div className={`text-sm text-${kpi.color}-600 flex items-center`}>
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {kpi.trend}%
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Top Proveedores por Volumen</h4>
                {[
                  { name: "Proveedor ABC Corp", amount: "$450,000", percentage: 85 },
                  { name: "Servicios XYZ Ltd", amount: "$320,000", percentage: 65 },
                  { name: "Suministros DEF", amount: "$280,000", percentage: 55 },
                  { name: "Tecnología GHI", amount: "$190,000", percentage: 40 },
                ].map((provider, index) => (
                  <motion.div
                    key={index}
                    className="bg-gray-50 rounded-lg p-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-900">{provider.name}</span>
                      <span className="text-sm text-gray-600">{provider.amount}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${provider.percentage}%` }}
                        transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Análisis Predictivo IA</h4>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">Proyección Próximos 30 días</span>
                      <Badge className="bg-blue-100 text-blue-800">Alta Confianza</Badge>
                    </div>
                    <div className="text-2xl font-bold text-blue-600 mb-1">$1,850,000</div>
                    <div className="text-sm text-gray-600">Pagos estimados</div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-medium text-gray-900">Recomendaciones IA</h5>
                    {[
                      {
                        type: "optimization",
                        message: "Optimizar pagos del 15-20 para aprovechar 3% descuento",
                        impact: "$12,500 ahorro potencial",
                      },
                      {
                        type: "alert",
                        message: "Proveedor ABC muestra patrón de retraso en entregas",
                        impact: "Revisar términos contractuales",
                      },
                      {
                        type: "opportunity",
                        message: "Negociar mejores términos con top 3 proveedores",
                        impact: "$45,000 ahorro anual estimado",
                      },
                    ].map((rec, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${
                          rec.type === "optimization"
                            ? "bg-green-50 border-green-200"
                            : rec.type === "alert"
                              ? "bg-yellow-50 border-yellow-200"
                              : "bg-blue-50 border-blue-200"
                        }`}
                      >
                        <div className="font-medium text-gray-900 text-sm mb-1">{rec.message}</div>
                        <div
                          className={`text-xs ${
                            rec.type === "optimization"
                              ? "text-green-600"
                              : rec.type === "alert"
                                ? "text-yellow-600"
                                : "text-blue-600"
                          }`}
                        >
                          {rec.impact}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Reportes Personalizados</h4>
                <div className="space-y-3">
                  {[
                    { name: "Reporte Ejecutivo Semanal", frequency: "Lunes 8:00 AM", recipients: 3 },
                    { name: "Análisis de Proveedores", frequency: "Mensual", recipients: 5 },
                    { name: "Cash Flow Diario", frequency: "Diario 6:00 AM", recipients: 2 },
                    { name: "Alertas de Vencimiento", frequency: "Tiempo Real", recipients: 8 },
                  ].map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 text-sm">{report.name}</div>
                        <div className="text-xs text-gray-600">{report.frequency}</div>
                      </div>
                      <Badge variant="outline">{report.recipients} usuarios</Badge>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white">
                  Configurar Reportes
                  <Settings className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integraciones Section */}
      <section id="integraciones" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-slate-600 to-gray-600 bg-clip-text text-transparent">
                Integraciones Empresariales
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conecta seamlessly con todos tus sistemas existentes. APIs robustas, sincronización en tiempo real y
              compatibilidad total.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { name: "SAP", logo: "🏢", status: "Conectado", color: "green" },
              { name: "Oracle", logo: "🔶", status: "Conectado", color: "green" },
              { name: "QuickBooks", logo: "📊", status: "Conectado", color: "green" },
              { name: "Salesforce", logo: "☁️", status: "Disponible", color: "blue" },
              { name: "Microsoft 365", logo: "🔷", status: "Conectado", color: "green" },
              { name: "Banco Nacional", logo: "🏦", status: "Conectado", color: "green" },
              { name: "PayPal", logo: "💳", status: "Disponible", color: "blue" },
              { name: "Stripe", logo: "💰", status: "Disponible", color: "blue" },
            ].map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-3">{integration.logo}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{integration.name}</h3>
                <Badge
                  className={`${
                    integration.color === "green" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {integration.status}
                </Badge>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-xl border border-white/20"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">APIs y Conectores</h3>
              <div className="space-y-6">
                {[
                  {
                    title: "API REST Completa",
                    description: "Acceso programático a todas las funcionalidades del sistema",
                    features: ["Documentación completa", "SDKs disponibles", "Rate limiting", "Autenticación OAuth2"],
                  },
                  {
                    title: "Webhooks en Tiempo Real",
                    description: "Notificaciones instantáneas de eventos importantes",
                    features: [
                      "Pagos procesados",
                      "Aprobaciones completadas",
                      "Alertas de sistema",
                      "Cambios de estado",
                    ],
                  },
                  {
                    title: "Conectores Preconfigurados",
                    description: "Integraciones listas para usar con sistemas populares",
                    features: ["ERP principales", "Sistemas bancarios", "Plataformas de pago", "Herramientas de BI"],
                  },
                ].map((api, index) => (
                  <motion.div
                    key={index}
                    className="border border-gray-200 rounded-xl p-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h4 className="font-semibold text-gray-900 mb-2">{api.title}</h4>
                    <p className="text-gray-600 mb-3">{api.description}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {api.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Estado de Sincronización</h4>
                <div className="space-y-4">
                  {[
                    { system: "ERP Principal", lastSync: "hace 2 min", status: "success", records: "1,247" },
                    { system: "Sistema Bancario", lastSync: "hace 5 min", status: "success", records: "89" },
                    { system: "Plataforma de Pagos", lastSync: "hace 1 min", status: "success", records: "156" },
                    { system: "CRM", lastSync: "hace 10 min", status: "warning", records: "2,341" },
                  ].map((sync, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border ${
                        sync.status === "success"
                          ? "bg-green-50 border-green-200"
                          : sync.status === "warning"
                            ? "bg-yellow-50 border-yellow-200"
                            : "bg-red-50 border-red-200"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium text-gray-900 text-sm">{sync.system}</div>
                          <div className="text-xs text-gray-600">{sync.lastSync}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{sync.records} registros</div>
                          <div
                            className={`w-3 h-3 rounded-full ${
                              sync.status === "success"
                                ? "bg-green-500"
                                : sync.status === "warning"
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border border-white/20">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Configuración de Integraciones</h4>
                <div className="space-y-3">
                  {[
                    { setting: "Sincronización Automática", enabled: true },
                    { setting: "Notificaciones en Tiempo Real", enabled: true },
                    { setting: "Backup de Seguridad", enabled: true },
                    { setting: "Modo de Desarrollo", enabled: false },
                  ].map((setting, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <span className="text-sm text-gray-700">{setting.setting}</span>
                      <div
                        className={`w-10 h-6 rounded-full ${setting.enabled ? "bg-green-500" : "bg-gray-300"} relative transition-colors duration-200`}
                      >
                        <div
                          className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform duration-200 ${setting.enabled ? "translate-x-5" : "translate-x-1"}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 bg-gradient-to-r from-slate-600 to-gray-600 hover:from-slate-700 hover:to-gray-700 text-white">
                  Gestionar Integraciones
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Beneficios Section */}
      <section id="beneficios" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Beneficios Transformadores
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Revoluciona tu gestión de cuentas por pagar con resultados medibles y un ROI comprobado desde el primer
              mes de implementación.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: TrendingUp,
                title: "Reducción de Costos",
                percentage: "60%",
                description: "Ahorro en costos operativos y administrativos",
                details: [
                  "Menos personal requerido",
                  "Reducción de errores",
                  "Optimización de procesos",
                  "Eliminación de papel",
                ],
              },
              {
                icon: Timer,
                title: "Eficiencia Operativa",
                percentage: "85%",
                description: "Reducción en tiempo de procesamiento",
                details: [
                  "Automatización completa",
                  "Procesos paralelos",
                  "Validaciones instantáneas",
                  "Flujos optimizados",
                ],
              },
              {
                icon: Shield,
                title: "Precisión y Control",
                percentage: "99.9%",
                description: "Precisión en pagos y cumplimiento",
                details: [
                  "Validaciones automáticas",
                  "Controles integrados",
                  "Auditoría completa",
                  "Cumplimiento normativo",
                ],
              },
              {
                icon: DollarSign,
                title: "Optimización de Cash Flow",
                percentage: "45%",
                description: "Mejora en gestión de flujo de caja",
                details: ["Pagos optimizados", "Descuentos aprovechados", "Predicciones precisas", "Liquidez mejorada"],
              },
              {
                icon: Brain,
                title: "Inteligencia de Negocio",
                percentage: "300%",
                description: "Incremento en insights accionables",
                details: ["Analytics avanzados", "Predicciones IA", "Reportes automáticos", "KPIs en tiempo real"],
              },
              {
                icon: CheckCircle,
                title: "Satisfacción de Proveedores",
                percentage: "95%",
                description: "Mejora en relaciones comerciales",
                details: ["Pagos puntuales", "Comunicación clara", "Procesos transparentes", "Resolución rápida"],
              },
              {
                icon: Globe,
                title: "Gestión Documental Completa",
                percentage: "100%",
                description: "Almacenamiento seguro y acceso garantizado por 5 años",
                details: ["Almacenamiento en la nube", "Exportación masiva", "Múltiples formatos", "Acceso 24/7"],
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-3 rounded-xl w-fit mb-4">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-amber-600 mb-2">{benefit.percentage}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 mb-4">{benefit.description}</p>
                <ul className="space-y-2">
                  {benefit.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* ROI Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 border border-white/20"
          >
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Calculadora de ROI</h3>
              <p className="text-lg text-gray-600">Descubre el impacto financiero en tu organización</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h4 className="text-xl font-semibold text-gray-900">Datos de tu Empresa</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Facturas Mensuales</label>
                    <input
                      type="number"
                      placeholder="1,000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Monto Promedio</label>
                    <input
                      type="number"
                      placeholder="$5,000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Personal AP</label>
                    <input
                      type="number"
                      placeholder="5"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tiempo por Factura</label>
                    <input
                      type="number"
                      placeholder="15 min"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="text-xl font-semibold text-gray-900 mb-6">Proyección de Ahorros</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="text-gray-700">Ahorro Anual en Personal</span>
                    <span className="font-bold text-green-600">$180,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Reducción de Errores</span>
                    <span className="font-bold text-blue-600">$45,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span className="text-gray-700">Descuentos Aprovechados</span>
                    <span className="font-bold text-purple-600">$75,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <span className="text-gray-700">Optimización de Procesos</span>
                    <span className="font-bold text-orange-600">$60,000</span>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg">
                      <span className="text-lg font-semibold text-gray-900">ROI Total Anual</span>
                      <span className="text-2xl font-bold text-amber-600">$360,000</span>
                    </div>
                  </div>
                </div>
                <Button className="w-full mt-6 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white">
                  Solicitar Análisis Detallado
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Transforma tu Gestión de Cuentas por Pagar Hoy
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Únete a más de 10,000 empresas que ya optimizaron sus procesos financieros con nuestra plataforma de
              automatización inteligente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Comenzar Prueba Gratuita
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg rounded-xl transition-all duration-300"
              >
                Agendar Demo Personalizada
                <Calendar className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <div className="flex justify-center items-center space-x-8 text-blue-100">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>Implementación en 24h</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>Soporte 24/7</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>ROI garantizado</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
