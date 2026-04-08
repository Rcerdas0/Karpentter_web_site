"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  CreditCard,
  TrendingUp,
  Users,
  Phone,
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  Target,
  Bot,
  FileText,
  BarChart3,
  Shield,
  Zap,
  Brain,
  PhoneCall,
  Calculator,
  UserCheck,
  Settings,
  Eye,
  Bell,
  Briefcase,
  Scale,
  PieChart,
  Activity,
} from "lucide-react"
import { motion } from "framer-motion"

// Rail sections for navigation
const railSections = [
  { id: "hero", label: "Inicio", icon: CreditCard },
  { id: "features", label: "Características", icon: TrendingUp },
  { id: "automation", label: "Automatización IA", icon: Bot },
  { id: "collection", label: "Gestión de Cobro", icon: Phone },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "integrations", label: "Integraciones", icon: Settings },
  { id: "benefits", label: "Beneficios", icon: CheckCircle },
  { id: "cta", label: "Comenzar", icon: Zap },
]

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const floatAnimation = {
  y: [0, -10, 0],
  transition: {
    duration: 3,
    repeat: Number.POSITIVE_INFINITY,
    ease: "easeInOut",
  },
}

export default function ModuloCuentasPorCobrar() {
  const [activeSection, setActiveSection] = useState("hero")
  const [showBackToTop, setShowBackToTop] = useState(false)

  // Force scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Handle scroll for active section and back to top button
  useEffect(() => {
    const handleScroll = () => {
      const sections = railSections.map((section) => section.id)
      const scrollPosition = window.scrollY + 100

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId)
            break
          }
        }
      }

      setShowBackToTop(window.scrollY > 500)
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
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navigation Rail */}
      <nav className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
        <div className="glass-effect rounded-2xl p-2 space-y-2 flex flex-col">
          {railSections.map((section) => {
            const Icon = section.icon
            return (
              <motion.button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`p-3 rounded-xl transition-all duration-300 group relative ${
                  activeSection === section.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-600 hover:bg-white/80 hover:text-blue-600"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title={section.label}
              >
                <Icon className="w-5 h-5" />
                <motion.div
                  className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap"
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                >
                  {section.label}
                </motion.div>
              </motion.button>
            )
          })}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="py-20 md:py-32 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white relative overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, delay: 4 }}
          />
        </div>

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-32 left-32 w-4 h-4 bg-blue-400/30 rounded-full"
            animate={floatAnimation}
          />
          <motion.div
            className="absolute bottom-40 right-40 w-6 h-6 bg-purple-400/30 rotate-45"
            animate={{ ...floatAnimation, rotate: [45, 90, 45] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          />
          <motion.div
            className="absolute top-1/3 right-32 w-3 h-3 bg-cyan-400/30 rounded-full"
            animate={{ ...floatAnimation, x: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-blue-500/20 rounded-full text-blue-200 text-sm font-medium mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Bot className="w-4 h-4 mr-2" />
              Automatización con Inteligencia Artificial
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Cuentas por Cobrar
              <br />
              <span className="text-blue-300">Inteligentes</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Control total automatizado de tu cartera con IA. Gestión inteligente de cobros, seguimiento de
              vencimientos, y optimización de flujo de caja para empresas modernas.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-2xl hover:shadow-blue-500/25 transition-all duration-300">
                  <Zap className="w-5 h-5 mr-2" />
                  Comenzar Ahora
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg rounded-full backdrop-blur-sm"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  Ver Demo
                </Button>
              </motion.div>
            </motion.div>

            {/* Floating metrics */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {[
                { label: "Reducción en Días de Cobro", value: "45%", icon: Calendar },
                { label: "Automatización de Procesos", value: "90%", icon: Bot },
                { label: "Mejora en Flujo de Caja", value: "60%", icon: TrendingUp },
              ].map((metric, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <metric.icon className="w-8 h-8 text-blue-300 mb-3 mx-auto" />
                  <div className="text-3xl font-bold text-white mb-2">{metric.value}</div>
                  <div className="text-blue-200 text-sm">{metric.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Características Avanzadas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Todo lo que necesitas para una gestión completa y automatizada de cuentas por cobrar
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Bot,
                title: "IA para Cobros Automatizados",
                description:
                  "Algoritmos inteligentes que identifican el mejor momento y método para contactar clientes",
                color: "from-blue-500 to-cyan-500",
                features: [
                  "Predicción de comportamiento de pago",
                  "Optimización de estrategias",
                  "Aprendizaje continuo",
                ],
              },
              {
                icon: Calendar,
                title: "Gestión de Vencimientos",
                description: "Control automático de fechas de vencimiento con alertas proactivas y escalamiento",
                color: "from-purple-500 to-pink-500",
                features: ["Alertas automáticas", "Escalamiento inteligente", "Calendario de seguimiento"],
              },
              {
                icon: DollarSign,
                title: "Aplicación de Pagos",
                description: "Conciliación automática de pagos con múltiples métodos y monedas",
                color: "from-green-500 to-emerald-500",
                features: ["Conciliación automática", "Multi-moneda", "Pagos parciales"],
              },
              {
                icon: Calculator,
                title: "Descuentos y Promociones",
                description: "Gestión automática de descuentos por pronto pago y promociones especiales",
                color: "from-orange-500 to-red-500",
                features: ["Descuentos automáticos", "Promociones dinámicas", "Reglas personalizables"],
              },
              {
                icon: Scale,
                title: "Gestión Judicial",
                description: "Seguimiento completo de procesos legales y cobro judicial automatizado",
                color: "from-indigo-500 to-purple-500",
                features: ["Proceso legal automatizado", "Documentación completa", "Seguimiento de casos"],
              },
              {
                icon: PieChart,
                title: "Control de Cartera",
                description: "Análisis detallado de cartera por antigüedad, riesgo y rentabilidad",
                color: "from-teal-500 to-blue-500",
                features: ["Análisis de antigüedad", "Clasificación de riesgo", "Reportes ejecutivos"],
              },
              {
                icon: UserCheck,
                title: "Asignación por Ejecutivo",
                description: "Distribución inteligente de cartera entre ejecutivos de cobro según especialización",
                color: "from-pink-500 to-rose-500",
                features: ["Asignación automática", "Balanceo de carga", "Especialización por sector"],
              },
              {
                icon: PhoneCall,
                title: "Seguimiento de Llamadas",
                description: "Registro completo de interacciones con integración a sistemas de telefonía",
                color: "from-yellow-500 to-orange-500",
                features: ["Grabación de llamadas", "Historial completo", "Integración telefónica"],
              },
              {
                icon: Target,
                title: "Arreglos de Pago",
                description: "Negociación y seguimiento automático de planes de pago personalizados",
                color: "from-cyan-500 to-teal-500",
                features: ["Planes personalizados", "Seguimiento automático", "Renegociación inteligente"],
              },
              {
                icon: Shield,
                title: "Límites de Crédito",
                description: "Control dinámico de límites con evaluación de riesgo en tiempo real",
                color: "from-violet-500 to-purple-500",
                features: ["Evaluación en tiempo real", "Límites dinámicos", "Alertas de riesgo"],
              },
              {
                icon: Bell,
                title: "Alertas Inteligentes",
                description: "Notificaciones proactivas basadas en patrones de comportamiento y riesgo",
                color: "from-red-500 to-pink-500",
                features: ["Alertas predictivas", "Múltiples canales", "Personalización avanzada"],
              },
              {
                icon: Activity,
                title: "Métricas en Tiempo Real",
                description: "Dashboard ejecutivo con KPIs actualizados en tiempo real",
                color: "from-emerald-500 to-green-500",
                features: ["KPIs en vivo", "Dashboards personalizables", "Alertas de rendimiento"],
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="group relative"
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />

                  <CardHeader className="relative z-10">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-300">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <p className="text-gray-600 mb-4 leading-relaxed">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.features.map((item, idx) => (
                        <motion.li
                          key={idx}
                          className="flex items-center text-sm text-gray-500"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI Automation Section */}
      <section
        id="automation"
        className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden"
      >
        {/* Animated background */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-0 left-0 w-full h-full opacity-10"
            style={{
              background:
                "radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 40% 80%, #06b6d4 0%, transparent 50%)",
            }}
            animate={{
              background: [
                "radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 40% 80%, #06b6d4 0%, transparent 50%)",
                "radial-gradient(circle at 80% 30%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 20% 70%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 60% 20%, #06b6d4 0%, transparent 50%)",
                "radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 40% 80%, #06b6d4 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-blue-500/20 rounded-full text-blue-200 text-sm font-medium mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Brain className="w-4 h-4 mr-2" />
              Inteligencia Artificial Avanzada
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
              Automatización Inteligente
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Nuestra IA aprende de los patrones de pago de tus clientes para optimizar estrategias de cobro
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {[
                {
                  icon: Brain,
                  title: "Predicción de Comportamiento",
                  description: "Analiza historial de pagos para predecir la probabilidad de cobro exitoso",
                  percentage: 95,
                },
                {
                  icon: Target,
                  title: "Optimización de Estrategias",
                  description: "Selecciona automáticamente el mejor canal y momento para contactar",
                  percentage: 88,
                },
                {
                  icon: Zap,
                  title: "Automatización de Procesos",
                  description: "Ejecuta acciones de cobro sin intervención manual basado en reglas inteligentes",
                  percentage: 92,
                },
                {
                  icon: TrendingUp,
                  title: "Mejora Continua",
                  description: "Aprende de cada interacción para mejorar las tasas de cobro",
                  percentage: 87,
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-blue-200 mb-3">{item.description}</p>
                    <div className="flex items-center space-x-3">
                      <Progress value={item.percentage} className="flex-1 h-2" />
                      <span className="text-cyan-300 font-semibold">{item.percentage}%</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl" />

                {/* AI Dashboard Mockup */}
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Panel de IA</h3>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                      <Activity className="w-3 h-3 mr-1" />
                      Activo
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <motion.div className="bg-white/10 rounded-xl p-4" whileHover={{ scale: 1.05 }}>
                      <div className="text-2xl font-bold text-cyan-300">847</div>
                      <div className="text-sm text-blue-200">Cobros Automatizados</div>
                    </motion.div>
                    <motion.div className="bg-white/10 rounded-xl p-4" whileHover={{ scale: 1.05 }}>
                      <div className="text-2xl font-bold text-green-300">94%</div>
                      <div className="text-sm text-blue-200">Tasa de Éxito</div>
                    </motion.div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-sm text-blue-200">Próximas Acciones Automáticas</div>
                    {[
                      { action: "Envío de recordatorio", client: "Empresa ABC", time: "En 2 horas" },
                      { action: "Llamada automática", client: "Cliente XYZ", time: "Mañana 9:00 AM" },
                      { action: "Escalamiento legal", client: "Corporación 123", time: "En 3 días" },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center justify-between bg-white/5 rounded-lg p-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div>
                          <div className="text-white text-sm font-medium">{item.action}</div>
                          <div className="text-blue-300 text-xs">{item.client}</div>
                        </div>
                        <div className="text-cyan-300 text-xs">{item.time}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Collection Management Section */}
      <section id="collection" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Gestión Completa de Cobros
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Desde cobro administrativo hasta gestión judicial, todo integrado en una sola plataforma
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Cobro Administrativo",
                icon: Briefcase,
                color: "from-blue-500 to-cyan-500",
                features: [
                  "Recordatorios automáticos por email/SMS",
                  "Llamadas programadas",
                  "Cartas de cobro personalizadas",
                  "Seguimiento de promesas de pago",
                  "Negociación de planes de pago",
                  "Reportes de gestión detallados",
                ],
              },
              {
                title: "Cobro Prejudicial",
                icon: AlertTriangle,
                color: "from-orange-500 to-red-500",
                features: [
                  "Notificaciones formales automáticas",
                  "Cartas de abogado",
                  "Últimas oportunidades de pago",
                  "Documentación legal preparatoria",
                  "Evaluación de viabilidad legal",
                  "Preparación de expedientes",
                ],
              },
              {
                title: "Gestión Judicial",
                icon: Scale,
                color: "from-purple-500 to-indigo-500",
                features: [
                  "Demandas automáticas",
                  "Seguimiento de procesos legales",
                  "Embargos y medidas cautelares",
                  "Remates judiciales",
                  "Acuerdos de pago judicial",
                  "Reportes de recuperación",
                ],
              },
            ].map((stage, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${stage.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />

                  <CardHeader className="relative z-10 text-center">
                    <div
                      className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${stage.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <stage.icon className="w-10 h-10 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900">{stage.title}</CardTitle>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <ul className="space-y-3">
                      {stage.features.map((feature, idx) => (
                        <motion.li
                          key={idx}
                          className="flex items-start"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section
        id="analytics"
        className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white relative overflow-hidden"
      >
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Analytics y Reportes Avanzados</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Toma decisiones informadas con datos en tiempo real y análisis predictivos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "Cartera Total", value: "$2.4M", change: "+12%", icon: DollarSign },
                  { label: "Tasa de Cobro", value: "94.2%", change: "+8%", icon: TrendingUp },
                  { label: "Días Promedio", value: "28", change: "-15%", icon: Calendar },
                  { label: "Casos Activos", value: "1,247", change: "+5%", icon: FileText },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <metric.icon className="w-5 h-5 text-blue-300" />
                      <span className="text-green-300 text-sm font-medium">{metric.change}</span>
                    </div>
                    <div className="text-2xl font-bold text-white">{metric.value}</div>
                    <div className="text-blue-200 text-sm">{metric.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Reportes Disponibles</h3>
                {[
                  "Análisis de Cartera por Antigüedad",
                  "Efectividad por Ejecutivo de Cobro",
                  "Tendencias de Pago por Cliente",
                  "Proyecciones de Flujo de Caja",
                  "ROI de Estrategias de Cobro",
                ].map((report, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3 text-blue-100"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <BarChart3 className="w-4 h-4 text-cyan-300" />
                    <span>{report}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Dashboard Ejecutivo</h3>
                  <p className="text-blue-200 text-sm">Métricas en tiempo real</p>
                </div>

                {/* Mock chart */}
                <div className="space-y-4">
                  <div className="h-32 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl flex items-end justify-around p-4">
                    {[65, 78, 45, 89, 67, 92, 76].map((height, index) => (
                      <motion.div
                        key={index}
                        className="bg-gradient-to-t from-blue-400 to-cyan-400 rounded-t"
                        style={{ height: `${height}%`, width: "12px" }}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="text-cyan-300 font-semibold">$847K</div>
                      <div className="text-blue-200 text-xs">Cobrado</div>
                    </div>
                    <div>
                      <div className="text-yellow-300 font-semibold">$234K</div>
                      <div className="text-blue-200 text-xs">Pendiente</div>
                    </div>
                    <div>
                      <div className="text-red-300 font-semibold">$89K</div>
                      <div className="text-blue-200 text-xs">Vencido</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section id="integrations" className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Integraciones Empresariales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conecta con todos tus sistemas existentes para una gestión unificada
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { name: "ERP Systems", icon: "🏢", description: "SAP, Oracle, Microsoft Dynamics" },
              { name: "CRM Platforms", icon: "👥", description: "Salesforce, HubSpot, Pipedrive" },
              { name: "Sistemas Bancarios", icon: "🏦", description: "Integración directa con bancos" },
              { name: "Telefonía", icon: "📞", description: "Asterisk, 3CX, Avaya" },
              { name: "Email Marketing", icon: "📧", description: "Mailchimp, SendGrid, Amazon SES" },
              { name: "Contabilidad", icon: "📊", description: "QuickBooks, Xero, Sage" },
              { name: "Pagos Online", icon: "💳", description: "Stripe, PayPal, Square" },
              { name: "APIs Personalizadas", icon: "🔧", description: "Desarrollo a medida" },
            ].map((integration, index) => (
              <motion.div
                key={index}
                className="text-center group"
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.05 }}
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center text-3xl group-hover:shadow-lg transition-all duration-300">
                  {integration.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{integration.name}</h3>
                <p className="text-sm text-gray-600">{integration.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        id="benefits"
        className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white relative overflow-hidden"
      >
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Beneficios Comprobados</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Resultados reales que transforman tu gestión de cuentas por cobrar
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Mejora en Flujo de Caja",
                value: "60%",
                description: "Reducción significativa en días de cobro promedio",
              },
              {
                icon: Bot,
                title: "Automatización",
                value: "90%",
                description: "De procesos de cobro ejecutados sin intervención manual",
              },
              {
                icon: Target,
                title: "Tasa de Recuperación",
                value: "45%",
                description: "Incremento en recuperación de cartera vencida",
              },
              {
                icon: Clock,
                title: "Tiempo Ahorrado",
                value: "75%",
                description: "Reducción en tiempo dedicado a gestión manual",
              },
              {
                icon: Shield,
                title: "Reducción de Riesgo",
                value: "40%",
                description: "Menor exposición a cuentas incobrables",
              },
              {
                icon: Users,
                title: "Satisfacción del Cliente",
                value: "85%",
                description: "Mejora en experiencia de pago del cliente",
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:shadow-2xl group-hover:shadow-blue-500/25 transition-all duration-300">
                  <benefit.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-cyan-300 mb-2">{benefit.value}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{benefit.title}</h3>
                <p className="text-blue-200">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 opacity-20"
            style={{
              background:
                "radial-gradient(circle at 30% 40%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 70% 60%, #8b5cf6 0%, transparent 50%)",
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Transforma tu Gestión de Cobros Hoy
            </motion.h2>

            <motion.p
              className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Únete a más de 1,000 empresas que ya optimizaron su flujo de caja con nuestra solución de IA
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-2xl hover:shadow-blue-500/25 transition-all duration-300">
                  <Zap className="w-5 h-5 mr-2" />
                  Comenzar Prueba Gratuita
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg rounded-full backdrop-blur-sm"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Hablar con un Experto
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              {[
                { icon: CheckCircle, text: "Implementación en 24 horas" },
                { icon: Shield, text: "Garantía de satisfacción 100%" },
                { icon: Users, text: "Soporte 24/7 especializado" },
              ].map((guarantee, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-center space-x-3 text-blue-100"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <guarantee.icon className="w-5 h-5 text-green-400" />
                  <span>{guarantee.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
