"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CheckCircle,
  Star,
  Users,
  Building2,
  Calculator,
  FileText,
  TrendingUp,
  Shield,
  Globe,
  Zap,
  CreditCard,
  Package,
  ShoppingCart,
  DollarSign,
  PieChart,
  Briefcase,
  Clock,
  Award,
  Target,
  Lightbulb,
  ArrowRight,
  Phone,
  Mail,
  Sparkles,
  Rocket,
  Brain,
} from "lucide-react"

// Floating particles component
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-blue-400/20 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  )
}

// Animated background component
const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-cyan-600/10"
        animate={{
          background: [
            "linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1), rgba(6, 182, 212, 0.1))",
            "linear-gradient(135deg, rgba(147, 51, 234, 0.1), rgba(6, 182, 212, 0.1), rgba(59, 130, 246, 0.1))",
            "linear-gradient(225deg, rgba(6, 182, 212, 0.1), rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))",
          ],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
        }}
      />
    </div>
  )
}

// Glass morphism card component
const GlassCard = ({ children, className = "", ...props }) => {
  return (
    <motion.div
      className={`backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-2xl ${className}`}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Magnetic button component
const MagneticButton = ({ children, className = "", ...props }) => {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setPosition({ x: x * 0.1, y: y * 0.1 })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Holographic text component
const HolographicText = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent blur-sm"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        {children}
      </motion.div>
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
        {children}
      </div>
    </motion.div>
  )
}

export default function ServiciosContent() {
  const [activeTab, setActiveTab] = useState("software")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const softwareFeatures = {
    lite: [
      "Facturación Electrónica Certificada",
      "Contabilidad Automatizada",
      "Gestión de Inventarios",
      "Reportes Financieros",
      "Cumplimiento Tributario",
      "Soporte Técnico 24/7",
      "Actualizaciones Automáticas",
      "Backup en la Nube",
      "Multi-usuario",
      "Integración Bancaria",
    ],
    enterprise: [
      "Todos los módulos de Karpentter Lite",
      "Módulo de Nómina Avanzado",
      "Gestión de Proyectos",
      "Cuentas por Cobrar/Pagar",
      "Activos Fijos",
      "Punto de Venta (POS)",
      "Módulo de Caja",
      "Intercompañía",
      "Módulo de Compras",
      "Análisis Avanzado con IA",
      "Personalización Completa",
      "API Integrations",
      "Soporte Dedicado",
      "Capacitación Especializada",
    ],
  }

  const modulos = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Facturación Electrónica",
      description: "Sistema certificado por Hacienda para emisión de facturas electrónicas",
      features: ["Certificación oficial", "Envío automático", "Validación en tiempo real"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Calculator className="h-8 w-8" />,
      title: "Contabilidad",
      description: "Gestión contable completa con automatización inteligente",
      features: ["Asientos automáticos", "Estados financieros", "Conciliación bancaria"],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: "Inventarios",
      description: "Control total de existencias y movimientos de inventario",
      features: ["Control de stock", "Valoración automática", "Alertas de reorden"],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <ShoppingCart className="h-8 w-8" />,
      title: "Ventas",
      description: "Gestión completa del proceso de ventas y clientes",
      features: ["CRM integrado", "Cotizaciones", "Seguimiento de ventas"],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: "Cuentas por Cobrar",
      description: "Administración eficiente de cartera de clientes",
      features: ["Seguimiento de pagos", "Recordatorios automáticos", "Análisis de cartera"],
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: "Cuentas por Pagar",
      description: "Control de obligaciones y pagos a proveedores",
      features: ["Programación de pagos", "Control de vencimientos", "Flujo de aprobaciones"],
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Nómina",
      description: "Gestión completa de recursos humanos y nómina",
      features: ["Cálculo automático", "Reportes CCSS", "Gestión de vacaciones"],
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: "Proyectos",
      description: "Administración y seguimiento de proyectos empresariales",
      features: ["Control de costos", "Seguimiento de tiempo", "Rentabilidad por proyecto"],
      color: "from-rose-500 to-pink-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated cursor follower */}
      <motion.div
        className="fixed w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />

      <AnimatedBackground />
      <FloatingParticles />

      {/* Hero Section */}
      <motion.section
        className="relative py-32 px-6 text-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div className="container mx-auto max-w-6xl relative z-10" style={{ y }}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge className="mb-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 px-6 py-2 text-lg">
              <Sparkles className="mr-2 h-5 w-5" />
              Soluciones Integrales del Futuro
            </Badge>
          </motion.div>

          <HolographicText className="text-5xl md:text-8xl font-bold mb-8">
            Nuestros{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400">
              Servicios
            </span>
          </HolographicText>

          <motion.p
            className="text-xl md:text-3xl mb-12 text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Revolucionamos tu empresa con{" "}
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              tecnología avanzada
            </motion.span>
            , servicios profesionales y consultoría especializada
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <MagneticButton>
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 px-8 py-4 text-lg shadow-2xl relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <Phone className="mr-3 h-6 w-6" />
                Solicitar Demo
                <Rocket className="ml-3 h-6 w-6" />
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-4 text-lg backdrop-blur-sm bg-white/10 shadow-2xl relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.4 }}
                />
                <Mail className="mr-3 h-6 w-6" />
                Contactar Asesor
                <Brain className="ml-3 h-6 w-6" />
              </Button>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-20 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-20"
          animate={{
            y: [0, 20, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </motion.section>

      {/* Navigation Tabs */}
      <motion.section
        className="py-12 px-6 relative z-10"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="container mx-auto">
          <GlassCard className="p-2 max-w-4xl mx-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-transparent gap-2">
                {["software", "modulos", "consultoria", "ventajas"].map((tab, index) => (
                  <motion.div key={tab} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <TabsTrigger
                      value={tab}
                      className={`w-full py-4 text-lg font-semibold rounded-xl transition-all duration-300 ${
                        activeTab === tab
                          ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                          : "text-blue-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </TabsTrigger>
                  </motion.div>
                ))}
              </TabsList>
            </Tabs>
          </GlassCard>
        </div>
      </motion.section>

      {/* Software Solutions */}
      <AnimatePresence mode="wait">
        {activeTab === "software" && (
          <motion.section
            key="software"
            className="py-20 px-6 relative z-10"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="container mx-auto">
              <motion.div
                className="text-center mb-16"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <HolographicText className="text-4xl md:text-6xl font-bold mb-6">
                  Soluciones de Software
                </HolographicText>
                <motion.p
                  className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Dos versiones revolucionarias diseñadas para transformar tu empresa con tecnología de vanguardia
                </motion.p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-12 mb-20">
                {/* Karpentter Lite */}
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <GlassCard className="relative overflow-hidden group h-full">
                    <motion.div
                      className="absolute top-0 right-0 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-2 text-sm font-bold rounded-bl-2xl"
                      animate={{
                        boxShadow: [
                          "0 0 20px rgba(34, 197, 94, 0.5)",
                          "0 0 40px rgba(34, 197, 94, 0.8)",
                          "0 0 20px rgba(34, 197, 94, 0.5)",
                        ],
                      }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    >
                      <Sparkles className="inline mr-2 h-4 w-4" />
                      Más Popular
                    </motion.div>

                    <CardHeader className="text-center pb-6 relative">
                      <motion.div
                        className="mx-auto mb-6 p-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl w-fit"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Users className="h-10 w-10 text-white" />
                      </motion.div>
                      <CardTitle className="text-3xl font-bold text-white mb-3">Karpentter Lite</CardTitle>
                      <CardDescription className="text-lg text-blue-200">
                        Ideal para profesionales independientes y pequeñas empresas
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-8 text-white">
                      <div className="space-y-4">
                        <h4 className="font-bold text-xl text-blue-300 mb-4">Características incluidas:</h4>
                        {softwareFeatures.lite.map((feature, index) => (
                          <motion.div
                            key={index}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 transition-all duration-300"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ x: 10 }}
                          >
                            <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                              <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                            </motion.div>
                            <span className="text-blue-100">{feature}</span>
                          </motion.div>
                        ))}
                      </div>

                      <div className="border-t border-white/20 pt-6">
                        <h4 className="font-bold text-xl text-blue-300 mb-4">Ventajas de Servicios Incluidos:</h4>
                        <div className="space-y-4">
                          <motion.div
                            className="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-400/30"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                          >
                            <h5 className="font-bold text-blue-300 mb-3 flex items-center">
                              <Calculator className="mr-2 h-5 w-5" />
                              Con Servicios Contables:
                            </h5>
                            <ul className="text-sm text-blue-100 space-y-2">
                              {[
                                "Contabilidad profesional mensual",
                                "Estados financieros certificados",
                                "Conciliaciones bancarias automáticas",
                                "Asesoría contable especializada",
                                "Cumplimiento normativo garantizado",
                              ].map((item, index) => (
                                <motion.li
                                  key={index}
                                  className="flex items-center gap-2"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                >
                                  <Star className="h-3 w-3 text-yellow-400" />
                                  {item}
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>

                          <motion.div
                            className="p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl border border-green-400/30"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                          >
                            <h5 className="font-bold text-green-300 mb-3 flex items-center">
                              <Shield className="mr-2 h-5 w-5" />
                              Con Servicios Completos:
                            </h5>
                            <ul className="text-sm text-green-100 space-y-2">
                              {[
                                "Todo lo anterior más servicios tributarios",
                                "Declaraciones de renta y IVA",
                                "Planificación fiscal estratégica",
                                "Representación ante Hacienda",
                                "Optimización de carga tributaria",
                              ].map((item, index) => (
                                <motion.li
                                  key={index}
                                  className="flex items-center gap-2"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                >
                                  <Star className="h-3 w-3 text-yellow-400" />
                                  {item}
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        </div>
                      </div>

                      <MagneticButton className="w-full">
                        <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-4 text-lg font-semibold rounded-xl shadow-2xl relative overflow-hidden group">
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "100%" }}
                            transition={{ duration: 0.6 }}
                          />
                          Solicitar Información
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </MagneticButton>
                    </CardContent>
                  </GlassCard>
                </motion.div>

                {/* Karpentter Enterprise */}
                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <GlassCard className="relative overflow-hidden group h-full border-2 border-blue-400/50">
                    <motion.div
                      className="absolute top-0 right-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 text-sm font-bold rounded-bl-2xl"
                      animate={{
                        boxShadow: [
                          "0 0 20px rgba(59, 130, 246, 0.5)",
                          "0 0 40px rgba(59, 130, 246, 0.8)",
                          "0 0 20px rgba(59, 130, 246, 0.5)",
                        ],
                      }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    >
                      <Building2 className="inline mr-2 h-4 w-4" />
                      Enterprise
                    </motion.div>

                    <CardHeader className="text-center pb-6">
                      <motion.div
                        className="mx-auto mb-6 p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl w-fit"
                        whileHover={{ rotate: -360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Building2 className="h-10 w-10 text-white" />
                      </motion.div>
                      <CardTitle className="text-3xl font-bold text-white mb-3">Karpentter Enterprise</CardTitle>
                      <CardDescription className="text-lg text-blue-200">
                        Solución completa para medianas y grandes empresas
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-8 text-white">
                      <div className="space-y-4">
                        <h4 className="font-bold text-xl text-purple-300 mb-4">Todo lo de Lite, más:</h4>
                        {softwareFeatures.enterprise.slice(1, 8).map((feature, index) => (
                          <motion.div
                            key={index}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 transition-all duration-300"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ x: 10 }}
                          >
                            <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                              <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                            </motion.div>
                            <span className="text-blue-100">{feature}</span>
                          </motion.div>
                        ))}
                        <div className="text-center py-3">
                          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 px-4 py-2">
                            Y mucho más...
                          </Badge>
                        </div>
                      </div>

                      <div className="border-t border-white/20 pt-6">
                        <h4 className="font-bold text-xl text-purple-300 mb-4">Ventajas de Servicios Incluidos:</h4>
                        <div className="space-y-4">
                          <motion.div
                            className="p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-400/30"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                          >
                            <h5 className="font-bold text-purple-300 mb-3 flex items-center">
                              <Calculator className="mr-2 h-5 w-5" />
                              Con Servicios Contables:
                            </h5>
                            <ul className="text-sm text-purple-100 space-y-2">
                              {[
                                "Contabilidad multi-empresa",
                                "Consolidación de estados financieros",
                                "Análisis financiero avanzado",
                                "Contador dedicado para tu empresa",
                                "Reportes ejecutivos personalizados",
                              ].map((item, index) => (
                                <motion.li
                                  key={index}
                                  className="flex items-center gap-2"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                >
                                  <Star className="h-3 w-3 text-yellow-400" />
                                  {item}
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>

                          <motion.div
                            className="p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-400/30"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                          >
                            <h5 className="font-bold text-cyan-300 mb-3 flex items-center">
                              <Shield className="mr-2 h-5 w-5" />
                              Con Servicios Completos:
                            </h5>
                            <ul className="text-sm text-cyan-100 space-y-2">
                              {[
                                "Servicios contables y tributarios completos",
                                "Auditoría interna periódica",
                                "Consultoría fiscal estratégica",
                                "Gestión de nómina externa",
                                "Asesoría empresarial integral",
                              ].map((item, index) => (
                                <motion.li
                                  key={index}
                                  className="flex items-center gap-2"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                >
                                  <Star className="h-3 w-3 text-yellow-400" />
                                  {item}
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        </div>
                      </div>

                      <MagneticButton className="w-full">
                        <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white py-4 text-lg font-semibold rounded-xl shadow-2xl relative overflow-hidden group">
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "100%" }}
                            transition={{ duration: 0.6 }}
                          />
                          Consultar Solución
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </MagneticButton>
                    </CardContent>
                  </GlassCard>
                </motion.div>
              </div>

              {/* Comparison Table */}
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <GlassCard className="p-8">
                  <HolographicText className="text-3xl font-bold text-center mb-8">
                    Comparación de Versiones
                  </HolographicText>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/20">
                          <th className="text-left py-4 px-6 text-blue-300 font-bold text-lg">Característica</th>
                          <th className="text-center py-4 px-6 text-blue-300 font-bold text-lg">Lite</th>
                          <th className="text-center py-4 px-6 text-purple-300 font-bold text-lg">Enterprise</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ["Usuarios incluidos", "1-5", "Ilimitados"],
                          ["Facturación electrónica", "✓", "✓"],
                          ["Contabilidad básica", "✓", "✓"],
                          ["Inventarios", "✓", "✓"],
                          ["Nómina avanzada", "✗", "✓"],
                          ["Gestión de proyectos", "✗", "✓"],
                          ["Módulo POS", "✗", "✓"],
                          ["Intercompañía", "✗", "✓"],
                          ["API personalizada", "✗", "✓"],
                          ["Soporte dedicado", "✗", "✓"],
                        ].map(([feature, lite, enterprise], index) => (
                          <motion.tr
                            key={index}
                            className="border-b border-white/10 hover:bg-white/5 transition-all duration-300"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                          >
                            <td className="py-4 px-6 font-medium text-white">{feature}</td>
                            <td className="py-4 px-6 text-center">
                              {lite === "✓" ? (
                                <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                                  <CheckCircle className="h-6 w-6 text-green-400 mx-auto" />
                                </motion.div>
                              ) : lite === "✗" ? (
                                <span className="text-gray-500 text-2xl">✗</span>
                              ) : (
                                <span className="text-blue-300 font-semibold">{lite}</span>
                              )}
                            </td>
                            <td className="py-4 px-6 text-center">
                              {enterprise === "✓" ? (
                                <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                                  <CheckCircle className="h-6 w-6 text-green-400 mx-auto" />
                                </motion.div>
                              ) : enterprise === "✗" ? (
                                <span className="text-gray-500 text-2xl">✗</span>
                              ) : (
                                <span className="text-purple-300 font-semibold">{enterprise}</span>
                              )}
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* Módulos Section */}
        {activeTab === "modulos" && (
          <motion.section
            key="modulos"
            className="py-20 px-6 relative z-10"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="container mx-auto">
              <motion.div
                className="text-center mb-16"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <HolographicText className="text-4xl md:text-6xl font-bold mb-6">
                  Módulos Especializados
                </HolographicText>
                <motion.p
                  className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Cada módulo está diseñado con{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                    inteligencia artificial
                  </span>{" "}
                  para optimizar procesos específicos de tu empresa
                </motion.p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {modulos.map((modulo, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, rotateY: -15 }}
                    animate={{ opacity: 1, y: 0, rotateY: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -10, rotateY: 5 }}
                    style={{ perspective: "1000px" }}
                  >
                    <GlassCard className="h-full group relative overflow-hidden">
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${modulo.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                      />

                      <CardHeader className="relative z-10">
                        <div className="flex items-center gap-4 mb-4">
                          <motion.div
                            className={`p-3 bg-gradient-to-r ${modulo.color} rounded-xl shadow-lg`}
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            {modulo.icon}
                          </motion.div>
                          <CardTitle className="text-xl font-bold text-white">{modulo.title}</CardTitle>
                        </div>
                        <CardDescription className="text-blue-200 leading-relaxed">
                          {modulo.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="relative z-10">
                        <ul className="space-y-3">
                          {modulo.features.map((feature, featureIndex) => (
                            <motion.li
                              key={featureIndex}
                              className="flex items-center gap-3 text-blue-100"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: featureIndex * 0.1 }}
                              whileHover={{ x: 10 }}
                            >
                              <motion.div whileHover={{ scale: 1.3, rotate: 180 }} transition={{ duration: 0.3 }}>
                                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                              </motion.div>
                              <span className="text-sm">{feature}</span>
                            </motion.li>
                          ))}
                        </ul>

                        <motion.div
                          className="mt-6 p-3 bg-white/5 rounded-lg border border-white/10"
                          whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="flex items-center gap-2 text-yellow-400">
                            <Sparkles className="h-4 w-4" />
                            <span className="text-sm font-semibold">Potenciado por IA</span>
                          </div>
                        </motion.div>
                      </CardContent>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>

              {/* Additional Modules */}
              <div className="grid md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <GlassCard className="border-2 border-blue-400/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-2xl text-white">
                        <motion.div
                          className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <PieChart className="h-8 w-8 text-white" />
                        </motion.div>
                        Módulos Avanzados Enterprise
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          "Punto de Venta (POS)",
                          "Módulo de Caja",
                          "Activos Fijos",
                          "Módulo de Compras",
                          "Intercompañía",
                          "Análisis con IA",
                        ].map((module, index) => (
                          <motion.div
                            key={index}
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 transition-all duration-300"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.3 }}>
                              <Star className="h-5 w-5 text-yellow-400" />
                            </motion.div>
                            <span className="text-sm text-blue-100">{module}</span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </GlassCard>
                </motion.div>

                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <GlassCard className="border-2 border-green-400/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-2xl text-white">
                        <motion.div
                          className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg"
                          whileHover={{ rotate: -360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Zap className="h-8 w-8 text-white" />
                        </motion.div>
                        Integraciones Disponibles
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          "Bancos Nacionales",
                          "Hacienda (ATV)",
                          "CCSS",
                          "Zapier",
                          "APIs Personalizadas",
                          "Sistemas Externos",
                        ].map((integration, index) => (
                          <motion.div
                            key={index}
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 transition-all duration-300"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.3 }}>
                              <Globe className="h-5 w-5 text-green-400" />
                            </motion.div>
                            <span className="text-sm text-green-100">{integration}</span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </GlassCard>
                </motion.div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Consultoría Section */}
        {activeTab === "consultoria" && (
          <motion.section
            key="consultoria"
            className="py-20 px-6 relative z-10"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="container mx-auto">
              <motion.div
                className="text-center mb-16"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <HolographicText className="text-4xl md:text-6xl font-bold mb-6">
                  Servicios de Consultoría
                </HolographicText>
                <motion.p
                  className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Complementamos nuestro software con{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    servicios profesionales especializados
                  </span>{" "}
                  para garantizar el éxito de tu empresa
                </motion.p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-12 mb-16">
                {/* Auditoría Externa */}
                <motion.div
                  initial={{ x: -100, opacity: 0, rotateY: -15 }}
                  animate={{ x: 0, opacity: 1, rotateY: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  whileHover={{ rotateY: 5, y: -10 }}
                  style={{ perspective: "1000px" }}
                >
                  <GlassCard className="border-2 border-blue-400/50 h-full group">
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-4">
                        <motion.div
                          className="p-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl shadow-lg"
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Shield className="h-10 w-10 text-white" />
                        </motion.div>
                        <div>
                          <CardTitle className="text-2xl text-white">Auditoría Externa</CardTitle>
                          <CardDescription className="text-blue-200">
                            Servicios profesionales de auditoría
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-6 text-white">
                      <motion.p
                        className="text-blue-200 leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        Ofrecemos servicios de auditoría externa para empresas que requieren validación independiente de
                        sus estados financieros y procesos contables.
                      </motion.p>

                      <div className="space-y-4">
                        <h4 className="font-bold text-xl text-blue-300">Servicios incluidos:</h4>
                        {[
                          "Auditoría de estados financieros",
                          "Revisión de controles internos",
                          "Auditoría de cumplimiento tributario",
                          "Evaluación de procesos contables",
                          "Recomendaciones de mejora",
                          "Informes ejecutivos detallados",
                        ].map((service, index) => (
                          <motion.div
                            key={index}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 transition-all duration-300"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ x: 10 }}
                          >
                            <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                              <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                            </motion.div>
                            <span className="text-sm text-blue-100">{service}</span>
                          </motion.div>
                        ))}
                      </div>

                      <motion.div
                        className="p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-400/30"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h5 className="font-bold text-blue-300 mb-3 flex items-center">
                          <Award className="mr-2 h-5 w-5" />
                          Ventajas:
                        </h5>
                        <ul className="text-sm text-blue-100 space-y-2">
                          {[
                            "Cumplimiento normativo garantizado",
                            "Credibilidad ante terceros",
                            "Identificación de oportunidades de mejora",
                            "Reducción de riesgos financieros",
                          ].map((item, index) => (
                            <motion.li
                              key={index}
                              className="flex items-center gap-2"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <Star className="h-3 w-3 text-yellow-400" />
                              {item}
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>

                      <MagneticButton className="w-full">
                        <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white py-3 rounded-xl shadow-lg relative overflow-hidden group">
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "100%" }}
                            transition={{ duration: 0.6 }}
                          />
                          <Award className="mr-2 h-5 w-5" />
                          Solicitar Auditoría
                        </Button>
                      </MagneticButton>
                    </CardContent>
                  </GlassCard>
                </motion.div>

                {/* Nómina Externa */}
                <motion.div
                  initial={{ x: 100, opacity: 0, rotateY: 15 }}
                  animate={{ x: 0, opacity: 1, rotateY: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  whileHover={{ rotateY: -5, y: -10 }}
                  style={{ perspective: "1000px" }}
                >
                  <GlassCard className="border-2 border-green-400/50 h-full group">
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-4">
                        <motion.div
                          className="p-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-lg"
                          whileHover={{ rotate: -360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Users className="h-10 w-10 text-white" />
                        </motion.div>
                        <div>
                          <CardTitle className="text-2xl text-white">Nómina Externa</CardTitle>
                          <CardDescription className="text-green-200">
                            Gestión completa de recursos humanos
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-6 text-white">
                      <motion.p
                        className="text-green-200 leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        Externalizamos la gestión de nómina de tu empresa, garantizando cumplimiento legal y
                        optimización de procesos de RRHH.
                      </motion.p>

                      <div className="space-y-4">
                        <h4 className="font-bold text-xl text-green-300">Servicios incluidos:</h4>
                        {[
                          "Cálculo y procesamiento de nómina",
                          "Gestión de planillas CCSS",
                          "Liquidaciones y finiquitos",
                          "Control de vacaciones y permisos",
                          "Reportes laborales",
                          "Asesoría en temas laborales",
                        ].map((service, index) => (
                          <motion.div
                            key={index}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 transition-all duration-300"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ x: 10 }}
                          >
                            <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                              <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                            </motion.div>
                            <span className="text-sm text-green-100">{service}</span>
                          </motion.div>
                        ))}
                      </div>

                      <motion.div
                        className="p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl border border-green-400/30"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h5 className="font-bold text-green-300 mb-3 flex items-center">
                          <Clock className="mr-2 h-5 w-5" />
                          Ventajas de Externalizar:
                        </h5>
                        <ul className="text-sm text-green-100 space-y-2">
                          {[
                            "Reducción de costos operativos",
                            "Especialización y experiencia",
                            "Cumplimiento legal garantizado",
                            "Liberación de recursos internos",
                            "Tecnología actualizada",
                            "Confidencialidad y seguridad",
                          ].map((item, index) => (
                            <motion.li
                              key={index}
                              className="flex items-center gap-2"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <Star className="h-3 w-3 text-yellow-400" />
                              {item}
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>

                      <MagneticButton className="w-full">
                        <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-3 rounded-xl shadow-lg relative overflow-hidden group">
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "100%" }}
                            transition={{ duration: 0.6 }}
                          />
                          <Clock className="mr-2 h-5 w-5" />
                          Consultar Nómina Externa
                        </Button>
                      </MagneticButton>
                    </CardContent>
                  </GlassCard>
                </motion.div>
              </div>

              {/* Otros Servicios */}
              <motion.div
                className="grid md:grid-cols-3 gap-8"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {[
                  {
                    icon: <Calculator className="h-8 w-8" />,
                    title: "Servicios Contables",
                    color: "from-blue-500 to-cyan-500",
                    items: [
                      "Contabilidad mensual",
                      "Estados financieros",
                      "Conciliaciones bancarias",
                      "Análisis financiero",
                    ],
                  },
                  {
                    icon: <FileText className="h-8 w-8" />,
                    title: "Servicios Tributarios",
                    color: "from-green-500 to-emerald-500",
                    items: [
                      "Declaraciones de renta",
                      "Planificación fiscal",
                      "Cumplimiento tributario",
                      "Asesoría especializada",
                    ],
                  },
                  {
                    icon: <Lightbulb className="h-8 w-8" />,
                    title: "Consultoría Empresarial",
                    color: "from-yellow-500 to-orange-500",
                    items: [
                      "Optimización de procesos",
                      "Implementación de sistemas",
                      "Capacitación de personal",
                      "Asesoría estratégica",
                    ],
                  },
                ].map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, rotateX: -15 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    whileHover={{ y: -10, rotateX: 5 }}
                    style={{ perspective: "1000px" }}
                  >
                    <GlassCard className="h-full group">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-3 text-xl text-white">
                          <motion.div
                            className={`p-3 bg-gradient-to-r ${service.color} rounded-xl shadow-lg`}
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            {service.icon}
                          </motion.div>
                          {service.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {service.items.map((item, itemIndex) => (
                            <motion.li
                              key={itemIndex}
                              className="flex items-center gap-2 text-blue-100"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: itemIndex * 0.1 }}
                              whileHover={{ x: 10 }}
                            >
                              <motion.div whileHover={{ scale: 1.2, rotate: 180 }} transition={{ duration: 0.3 }}>
                                <Star className="h-4 w-4 text-yellow-400" />
                              </motion.div>
                              <span className="text-sm">{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </CardContent>
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* Ventajas Competitivas */}
        {activeTab === "ventajas" && (
          <motion.section
            key="ventajas"
            className="py-20 px-6 relative z-10"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="container mx-auto">
              <motion.div
                className="text-center mb-16"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <HolographicText className="text-4xl md:text-6xl font-bold mb-6">
                  ¿Por Qué Elegir Karpentter?
                </HolographicText>
                <motion.p
                  className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Somos la opción más{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
                    competitiva del mercado costarricense
                  </span>
                  , combinando tecnología avanzada con servicios profesionales especializados
                </motion.p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {[
                  {
                    icon: <Target className="h-10 w-10" />,
                    title: "Solución Integral",
                    description: "Software + Servicios en un solo proveedor",
                    details: ["Reducción de costos", "Comunicación simplificada", "Responsabilidad única"],
                    color: "from-blue-500 to-purple-500",
                  },
                  {
                    icon: <Zap className="h-10 w-10" />,
                    title: "Tecnología Avanzada",
                    description: "Innovación constante con IA y automatización",
                    details: ["Automatización inteligente", "Actualizaciones continuas", "Integración nativa"],
                    color: "from-purple-500 to-pink-500",
                  },
                  {
                    icon: <Shield className="h-10 w-10" />,
                    title: "Cumplimiento Garantizado",
                    description: "100% compatible con normativas costarricenses",
                    details: ["Certificación Hacienda", "Actualizaciones legales", "Soporte especializado"],
                    color: "from-green-500 to-emerald-500",
                  },
                  {
                    icon: <Users className="h-10 w-10" />,
                    title: "Equipo Especializado",
                    description: "Profesionales con amplia experiencia local",
                    details: ["Contadores públicos", "Especialistas en TI", "Consultores empresariales"],
                    color: "from-orange-500 to-red-500",
                  },
                  {
                    icon: <TrendingUp className="h-10 w-10" />,
                    title: "Escalabilidad",
                    description: "Crece con tu empresa sin cambiar de sistema",
                    details: ["Módulos adicionales", "Más usuarios", "Funcionalidades avanzadas"],
                    color: "from-cyan-500 to-blue-500",
                  },
                  {
                    icon: <Clock className="h-10 w-10" />,
                    title: "Soporte 24/7",
                    description: "Atención cuando la necesites",
                    details: ["Chat en vivo", "Soporte telefónico", "Capacitación continua"],
                    color: "from-indigo-500 to-purple-500",
                  },
                ].map((ventaja, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, rotateY: -15 }}
                    animate={{ opacity: 1, y: 0, rotateY: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -15, rotateY: 5, scale: 1.02 }}
                    style={{ perspective: "1000px" }}
                  >
                    <GlassCard className="h-full group relative overflow-hidden">
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${ventaja.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                      />

                      <CardHeader className="relative z-10">
                        <div className="flex items-center gap-4 mb-4">
                          <motion.div
                            className={`p-3 bg-gradient-to-r ${ventaja.color} rounded-xl shadow-lg`}
                            whileHover={{ rotate: 360, scale: 1.2 }}
                            transition={{ duration: 0.6 }}
                          >
                            {ventaja.icon}
                          </motion.div>
                          <CardTitle className="text-xl font-bold text-white">{ventaja.title}</CardTitle>
                        </div>
                        <CardDescription className="text-blue-200 leading-relaxed">
                          {ventaja.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="relative z-10">
                        <ul className="space-y-3">
                          {ventaja.details.map((detail, detailIndex) => (
                            <motion.li
                              key={detailIndex}
                              className="flex items-center gap-3 text-blue-100"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: detailIndex * 0.1 }}
                              whileHover={{ x: 10 }}
                            >
                              <motion.div whileHover={{ scale: 1.3, rotate: 180 }} transition={{ duration: 0.3 }}>
                                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                              </motion.div>
                              <span className="text-sm">{detail}</span>
                            </motion.li>
                          ))}
                        </ul>

                        <motion.div
                          className="mt-6 p-3 bg-white/5 rounded-lg border border-white/10"
                          whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="flex items-center gap-2 text-yellow-400">
                            <Sparkles className="h-4 w-4" />
                            <span className="text-sm font-semibold">Ventaja Competitiva</span>
                          </div>
                        </motion.div>
                      </CardContent>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>

              {/* Comparison with Competition */}
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <GlassCard className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-2 border-blue-400/50">
                  <CardHeader className="text-center">
                    <CardTitle className="text-3xl text-white mb-4">
                      <HolographicText>Comparación con la Competencia</HolographicText>
                    </CardTitle>
                    <CardDescription className="text-blue-200 text-lg">
                      Vea por qué somos la mejor opción del mercado
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-white/20">
                            <th className="text-left py-4 px-6 text-blue-300 font-bold text-lg">Característica</th>
                            <th className="text-center py-4 px-6 text-blue-300 font-bold text-lg">Karpentter</th>
                            <th className="text-center py-4 px-6 text-gray-400 font-bold text-lg">Competencia</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["Software + Servicios Integrados", "✓", "Limitado"],
                            ["Precios Competitivos", "✓", "Más Costoso"],
                            ["Soporte Local 24/7", "✓", "Limitado"],
                            ["Actualizaciones Incluidas", "✓", "Costo Extra"],
                            ["Implementación Rápida", "✓", "Proceso Largo"],
                            ["Capacitación Incluida", "✓", "Costo Extra"],
                            ["Personalización", "✓", "Limitada"],
                            ["Integración Bancaria", "✓", "Básica"],
                          ].map(([feature, karpentter, competition], index) => (
                            <motion.tr
                              key={index}
                              className="border-b border-white/10 hover:bg-white/5 transition-all duration-300"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                            >
                              <td className="py-4 px-6 font-medium text-white">{feature}</td>
                              <td className="py-4 px-6 text-center">
                                {karpentter === "✓" ? (
                                  <motion.div whileHover={{ scale: 1.3, rotate: 360 }} transition={{ duration: 0.3 }}>
                                    <CheckCircle className="h-6 w-6 text-green-400 mx-auto" />
                                  </motion.div>
                                ) : (
                                  <span className="text-green-400 font-bold">{karpentter}</span>
                                )}
                              </td>
                              <td className="py-4 px-6 text-center text-gray-400">{competition}</td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </GlassCard>
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <motion.section
        className="py-24 px-6 relative z-10 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/80 to-blue-900/80" />
        <motion.div
          className="container mx-auto text-center relative z-10"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <motion.div
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <HolographicText className="text-4xl md:text-6xl font-bold mb-6">
              ¿Listo para Transformar tu Empresa?
            </HolographicText>
          </motion.div>

          <motion.p
            className="text-xl mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
          >
            Únete a más de{" "}
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 font-bold text-2xl"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              1,000 empresas
            </motion.span>{" "}
            que ya confían en Karpentter para gestionar sus procesos contables y administrativos
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center mb-8"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            <MagneticButton>
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-10 py-5 text-xl font-bold rounded-2xl shadow-2xl relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8 }}
                />
                <Phone className="mr-3 h-6 w-6" />
                Solicitar Demo Gratuita
                <Rocket className="ml-3 h-6 w-6" />
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-10 py-5 text-xl font-bold rounded-2xl backdrop-blur-sm bg-white/10 shadow-2xl relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-purple-400/30"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.6 }}
                />
                <Mail className="mr-3 h-6 w-6" />
                Hablar con un Asesor
                <Brain className="ml-3 h-6 w-6" />
              </Button>
            </MagneticButton>
          </motion.div>

          <motion.p
            className="text-sm text-blue-300 flex items-center justify-center gap-4 flex-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2 }}
          >
            <span className="flex items-center gap-1">
              <Sparkles className="h-4 w-4" />
              Demo gratuita
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-4 w-4" />
              Sin compromiso
            </span>
            <span className="flex items-center gap-1">
              <Zap className="h-4 w-4" />
              Implementación en 48 horas
            </span>
          </motion.p>
        </motion.div>

        {/* Floating elements for CTA */}
        <motion.div
          className="absolute top-10 left-10 w-24 h-24 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-20 h-20 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full"
          animate={{
            y: [0, 30, 0],
            rotate: [360, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </motion.section>
    </div>
  )
}
