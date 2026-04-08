"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import {
  Building2,
  ArrowLeftRight,
  CheckCircle2,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  FileText,
  Settings,
  Layers,
  RefreshCw,
  Eye,
  PieChart,
  Bell,
  Clock,
  Target,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Container } from "@/components/ui/container"

export function IntercompaniaContent() {
  const [activeStep, setActiveStep] = useState(0)
  const [progressValue, setProgressValue] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollY } = useScroll()

  const y1 = useTransform(scrollY, [0, 300], [0, -50])
  const y2 = useTransform(scrollY, [0, 300], [0, -100])
  const opacity = useTransform(scrollY, [0, 300], [1, 0.8])

  useEffect(() => {
    const timer = setInterval(() => {
      setProgressValue((prev) => (prev >= 100 ? 0 : prev + 1))
    }, 50)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4)
    }, 3000)
    return () => clearInterval(stepTimer)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const conciliacionSteps = [
    {
      id: 1,
      title: "Registro",
      description: "Captura automática de transacciones",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      title: "Identificación",
      description: "Motor que encuentra contrapartidas",
      icon: Eye,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: 3,
      title: "Conciliación",
      description: "Matching automático de transacciones",
      icon: CheckCircle2,
      color: "text-green-600",
      bgColor: "bg-green-50",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      id: 4,
      title: "Validación",
      description: "Revisión y ajustes finales",
      icon: Shield,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      gradient: "from-orange-500 to-red-500",
    },
  ]

  const features = [
    {
      icon: ArrowLeftRight,
      title: "Control Integral de Transacciones",
      description:
        "Gestión bidireccional de CxC y CxP entre compañías relacionadas con manejo completo de documentos y saldos.",
      benefits: ["Gestión bidireccional", "Manejo de documentos", "Control de saldos", "Cumplimiento normativo"],
      gradient: "from-blue-500 to-purple-500",
    },
    {
      icon: Zap,
      title: "Conciliación Automática",
      description:
        "Motor inteligente que identifica y concilia automáticamente transacciones entre compañías del grupo.",
      benefits: ["Motor inteligente", "Matching automático", "Identificación precisa", "Proceso en 4 pasos"],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: RefreshCw,
      title: "Sincronización en Tiempo Real",
      description: "Actualización instantánea de transacciones entre todas las compañías del grupo empresarial.",
      benefits: ["Tiempo real", "Actualización instantánea", "Sincronización completa", "Datos consistentes"],
      gradient: "from-pink-500 to-red-500",
    },
    {
      icon: BarChart3,
      title: "Reportes Consolidados",
      description: "Generación automática de reportes consolidados con eliminación de transacciones intercompañías.",
      benefits: ["Reportes automáticos", "Consolidación", "Eliminación de duplicados", "Vista integral"],
      gradient: "from-red-500 to-orange-500",
    },
    {
      icon: Bell,
      title: "Alertas Inteligentes",
      description: "Sistema de notificaciones que detecta diferencias y discrepancias en las conciliaciones.",
      benefits: ["Detección automática", "Alertas inmediatas", "Control de diferencias", "Notificaciones smart"],
      gradient: "from-orange-500 to-yellow-500",
    },
    {
      icon: PieChart,
      title: "Dashboard Ejecutivo",
      description: "Panel de control con KPIs y métricas clave para el seguimiento de transacciones intercompañías.",
      benefits: ["KPIs en tiempo real", "Métricas clave", "Vista ejecutiva", "Control integral"],
      gradient: "from-yellow-500 to-green-500",
    },
  ]

  const integrations = [
    { name: "Cuentas por Cobrar", icon: TrendingUp, status: "Integrado", color: "blue" },
    { name: "Cuentas por Pagar", icon: FileText, status: "Integrado", color: "purple" },
    { name: "Contabilidad General", icon: BarChart3, status: "Integrado", color: "green" },
    { name: "Múltiples Entidades", icon: Building2, status: "Integrado", color: "orange" },
    { name: "Auditoría y Control", icon: Shield, status: "Integrado", color: "red" },
    { name: "Configuración Flexible", icon: Settings, status: "Integrado", color: "indigo" },
  ]

  const kpis = [
    { label: "Transacciones Conciliadas", value: "98.5%", trend: "+2.3%", icon: CheckCircle2, color: "green" },
    { label: "Tiempo de Conciliación", value: "2.4 min", trend: "-45%", icon: Clock, color: "blue" },
    { label: "Diferencias Detectadas", value: "0.8%", trend: "-67%", icon: Target, color: "purple" },
    { label: "Automatización", value: "94.2%", trend: "+12%", icon: Sparkles, color: "orange" },
  ]

  const stats = [
    { number: "500+", label: "Empresas Conectadas", icon: Building2 },
    { number: "1M+", label: "Transacciones/Mes", icon: ArrowLeftRight },
    { number: "99.9%", label: "Precisión", icon: Target },
    { number: "24/7", label: "Monitoreo", icon: Eye },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Advanced animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 animate-gradient-x" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)] animate-pulse" />

        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg opacity-20"
          animate={{
            y: [0, 30, 0],
            rotate: [0, -180, -360],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-40 left-1/4 w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-full opacity-20"
          animate={{
            x: [0, 40, 0],
            y: [0, -40, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        {/* Interactive cursor effect */}
        <motion.div
          className="absolute w-96 h-96 bg-gradient-radial from-blue-500/10 to-transparent rounded-full pointer-events-none"
          animate={{
            x: mousePosition.x - 192,
            y: mousePosition.y - 192,
          }}
          transition={{
            type: "spring",
            damping: 30,
            stiffness: 200,
          }}
        />
      </div>

      <Container className="relative z-10">
        {/* Hero Section */}
        <motion.section className="pt-20 pb-16 text-center" style={{ y: y1, opacity }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-lg"
            >
              <Building2 className="w-5 h-5" />
              Módulo Intercompañía
              <Sparkles className="w-4 h-4 animate-pulse" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Control y Conciliación
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient-x"
              >
                Intercompañías
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto"
            >
              Gestiona y concilia transacciones entre compañías relacionadas con nuestro motor inteligente de
              conciliación automática y reportes consolidados en tiempo real.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl transform"
              >
                <ArrowLeftRight className="w-5 h-5 mr-2" />
                Iniciar Conciliación
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-4 rounded-xl font-semibold border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 hover:scale-105"
              >
                <Eye className="w-5 h-5 mr-2" />
                Ver Demo
              </Button>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center"
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 * index }}
                  className="text-3xl font-bold text-gray-900 mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* KPIs Dashboard */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpis.map((kpi, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group"
              >
                <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 overflow-hidden relative">
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-${kpi.color}-500/10 to-${kpi.color}-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        className={`w-10 h-10 bg-gradient-to-r from-${kpi.color}-500 to-${kpi.color}-600 rounded-full flex items-center justify-center`}
                      >
                        <kpi.icon className="w-5 h-5 text-white" />
                      </motion.div>
                      <Badge variant="secondary" className={`text-${kpi.color}-600 bg-${kpi.color}-50 font-semibold`}>
                        {kpi.trend}
                      </Badge>
                    </div>
                    <div className="text-sm font-medium text-gray-600 mb-2">{kpi.label}</div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.2 * index }}
                      className="text-3xl font-bold text-gray-900"
                    >
                      {kpi.value}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Proceso de Conciliación */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Proceso de Conciliación en{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                4 Pasos
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Nuestro motor inteligente automatiza todo el proceso de conciliación intercompañías con precisión y
              eficiencia.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {conciliacionSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group relative"
              >
                <Card
                  className={`cursor-pointer transition-all duration-500 border-2 overflow-hidden relative ${
                    activeStep === index
                      ? "border-blue-500 shadow-2xl scale-105"
                      : "border-gray-200 hover:border-gray-300 shadow-lg"
                  }`}
                  onClick={() => setActiveStep(index)}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${step.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />
                  <CardContent className="p-8 text-center relative z-10">
                    <motion.div
                      animate={activeStep === index ? { scale: [1, 1.2, 1], rotate: [0, 360, 0] } : {}}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      className={`w-20 h-20 mx-auto mb-6 rounded-2xl ${step.bgColor} flex items-center justify-center shadow-lg`}
                    >
                      <step.icon className={`w-10 h-10 ${step.color}`} />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>

                    {activeStep === index && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
                      >
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Enhanced Progress Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold text-gray-700">Progreso de Conciliación</span>
              <motion.span
                key={progressValue}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-lg font-bold text-blue-600"
              >
                {progressValue}%
              </motion.span>
            </div>
            <div className="relative w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full relative"
                style={{ width: `${progressValue}%` }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-white/30 animate-pulse" />
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        {/* Características Principales */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Características{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                Principales
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Funcionalidades avanzadas para el control total de transacciones intercompañías
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group h-full"
              >
                <Card className="h-full border-0 shadow-xl bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 overflow-hidden relative">
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />
                  <CardContent className="p-8 relative z-10">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                    <div className="space-y-3">
                      {feature.benefits.map((benefit, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.1 * idx }}
                          className="flex items-center gap-3"
                        >
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700 font-medium">{benefit}</span>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Integraciones */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Integraciones{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                Completas
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Conecta perfectamente con todos los módulos del sistema para una gestión integral
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {integrations.map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <Card className="border-2 border-gray-200 bg-white/90 backdrop-blur-sm hover:border-blue-500 hover:shadow-xl transition-all duration-500 overflow-hidden relative">
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-${integration.color}-500/10 to-${integration.color}-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className={`w-12 h-12 bg-gradient-to-r from-${integration.color}-500 to-${integration.color}-600 rounded-xl flex items-center justify-center shadow-lg`}
                      >
                        <integration.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-lg">{integration.name}</h3>
                        <Badge
                          variant="secondary"
                          className={`text-${integration.color}-600 bg-${integration.color}-50 mt-2 font-semibold`}
                        >
                          {integration.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Funcionalidades Avanzadas */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-20"
        >
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/50 via-purple-600/50 to-pink-600/50 animate-gradient-x" />
            <CardContent className="p-12 md:p-16 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="text-4xl md:text-5xl font-bold mb-8">Funcionalidades Avanzadas</h2>
                  <div className="space-y-6">
                    {[
                      { icon: RefreshCw, text: "Sincronización en tiempo real entre compañías" },
                      { icon: BarChart3, text: "Reportes consolidados automáticos" },
                      { icon: Layers, text: "Eliminación de transacciones intercompañías" },
                      { icon: Bell, text: "Alertas inteligentes de diferencias" },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 * index }}
                        className="flex items-center gap-4"
                      >
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.2 }}
                          transition={{ duration: 0.6 }}
                          className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                        >
                          <item.icon className="w-6 h-6" />
                        </motion.div>
                        <span className="text-lg font-medium">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                    className="w-64 h-64 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-8 backdrop-blur-sm border border-white/20"
                  >
                    <Building2 className="w-32 h-32 text-white/80" />
                  </motion.div>
                  <p className="text-xl opacity-90 leading-relaxed">
                    Control total de transacciones entre múltiples entidades del grupo empresarial
                  </p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center py-20"
        >
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              ¿Listo para optimizar tus{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                conciliaciones intercompañías?
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 mb-10 leading-relaxed"
            >
              Descubre cómo nuestro módulo puede transformar la gestión de transacciones entre compañías relacionadas
              con automatización inteligente.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl transform"
              >
                <ArrowLeftRight className="w-5 h-5 mr-2" />
                Solicitar Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-10 py-4 rounded-xl font-semibold border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 hover:scale-105"
              >
                <FileText className="w-5 h-5 mr-2" />
                Descargar Brochure
              </Button>
            </motion.div>
          </div>
        </motion.section>
      </Container>
    </div>
  )
}
