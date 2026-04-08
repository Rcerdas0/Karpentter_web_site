"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  PieChart,
  BarChart3,
  Calculator,
  DollarSign,
  Target,
  Shield,
  ArrowLeft,
  CheckCircle,
  Clock,
  Users,
  Building,
  CreditCard,
  Wallet,
  LineChart,
  Activity,
  FileText,
  TrendingDown,
  Scale,
  ListChecks,
  CheckIcon as MoneyCheck,
  Percent,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export default function ModuloFinanzasPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const { ref: heroRef, inView: heroInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeSection, setActiveSection] = useState("hero")

  // Scroll spy para navegación
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "features", "benefits", "analytics", "reports", "cta"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const financialFeatures = [
    {
      icon: <PieChart className="w-8 h-8" />,
      title: "Estados Financieros",
      description: "Balance general, estado de resultados y flujo de efectivo automatizados",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Análisis de Rentabilidad",
      description: "Métricas clave de rendimiento y análisis de márgenes por producto/servicio",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Presupuestos y Proyecciones",
      description: "Planificación financiera con comparativas real vs presupuestado",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: <Calculator className="w-8 h-8" />,
      title: "Control de Costos",
      description: "Seguimiento detallado de gastos operativos y centros de costo",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Flujo de Caja",
      description: "Proyecciones de liquidez y gestión de tesorería en tiempo real",
      color: "from-teal-500 to-blue-500",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "KPIs Financieros",
      description: "Dashboard con indicadores clave de desempeño financiero",
      color: "from-pink-500 to-rose-500",
    },
  ]

  const benefits = [
    {
      icon: <CheckCircle className="w-6 h-6 text-green-500" />,
      title: "Automatización Completa",
      description: "Eliminación de procesos manuales y reducción de errores",
    },
    {
      icon: <Shield className="w-6 h-6 text-blue-500" />,
      title: "Cumplimiento Normativo",
      description: "Reportes que cumplen con estándares contables internacionales",
    },
    {
      icon: <Clock className="w-6 h-6 text-purple-500" />,
      title: "Información en Tiempo Real",
      description: "Datos financieros actualizados al instante para toma de decisiones",
    },
    {
      icon: <Users className="w-6 h-6 text-orange-500" />,
      title: "Colaboración Empresarial",
      description: "Acceso controlado para diferentes niveles de la organización",
    },
  ]

  const integrations = [
    { name: "Bancos", icon: <Building className="w-5 h-5" />, description: "Conciliación automática" },
    { name: "Tarjetas", icon: <CreditCard className="w-5 h-5" />, description: "Seguimiento de gastos" },
    { name: "Nómina", icon: <Users className="w-5 h-5" />, description: "Costos laborales" },
    { name: "Inventarios", icon: <Wallet className="w-5 h-5" />, description: "Valoración de stock" },
  ]

  const financialAnalytics = [
    {
      icon: <LineChart className="w-8 h-8" />,
      title: "Análisis de Tendencias",
      description: "Identifica patrones y tendencias en tus datos financieros a lo largo del tiempo.",
      color: "from-blue-500 to-purple-500",
    },
    {
      icon: <TrendingDown className="w-8 h-8" />,
      title: "Detección de Anomalías",
      description: "Recibe alertas automáticas sobre gastos inusuales o desviaciones en tus finanzas.",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: "Análisis Comparativo",
      description: "Compara tu desempeño financiero con el de la competencia o con tus propios objetivos.",
      color: "from-green-500 to-teal-500",
    },
  ]

  const financialReports = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Reporte de Ingresos y Gastos",
      description: "Visualiza detalladamente tus ingresos y gastos por categoría y período.",
      color: "from-yellow-500 to-amber-500",
    },
    {
      icon: <ListChecks className="w-8 h-8" />,
      title: "Balance General",
      description: "Obtén una visión clara de tus activos, pasivos y patrimonio neto.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <MoneyCheck className="w-8 h-8" />,
      title: "Estado de Flujo de Caja",
      description: "Analiza tus entradas y salidas de efectivo para una mejor gestión de la liquidez.",
      color: "from-lime-500 to-green-500",
    },
  ]

  const cashFlowManagement = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Proyección de Flujo de Caja",
      description: "Anticipa tus necesidades de efectivo y planifica tus inversiones con precisión.",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: <Percent className="w-8 h-8" />,
      title: "Análisis de Sensibilidad",
      description: "Evalúa el impacto de diferentes escenarios en tu flujo de caja.",
      color: "from-fuchsia-500 to-purple-500",
    },
    {
      icon: <AlertTriangle className="w-8 h-8" />,
      title: "Alertas de Liquidez",
      description: "Recibe notificaciones sobre posibles déficits de efectivo y toma medidas preventivas.",
      color: "from-orange-500 to-red-500",
    },
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Riel de navegación lateral */}
      <nav className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
        <div className="glass-effect rounded-2xl p-2 space-y-2 flex flex-col">
          {[
            { id: "hero", icon: TrendingUp, label: "Inicio" },
            { id: "features", icon: PieChart, label: "Características" },
            { id: "benefits", icon: Shield, label: "Beneficios" },
            { id: "analytics", icon: BarChart3, label: "Analytics" },
            { id: "reports", icon: FileText, label: "Reportes" },
            { id: "cta", icon: Target, label: "Comenzar" },
          ].map((section) => {
            const Icon = section.icon
            return (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`group relative p-3 rounded-xl transition-all duration-300 ${
                  activeSection === section.id
                    ? "bg-blue-600 text-white shadow-lg scale-110"
                    : "text-gray-600 hover:bg-white hover:text-blue-600 hover:scale-105"
                }`}
                title={section.label}
              >
                <Icon className="w-5 h-5" />
                <span className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {section.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden" id="hero" ref={heroRef}>
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Quantum particles effect */}
          <div className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-r from-emerald-500/20 via-teal-500/15 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-l from-blue-500/15 via-indigo-500/20 to-purple-500/15 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-green-400/10 to-emerald-600/10 rounded-full blur-xl animate-bounce delay-500"></div>

          {/* Floating geometric shapes */}
          <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-teal-400/20 to-cyan-500/20 rounded-2xl rotate-45 animate-spin-slow"></div>
          <div className="absolute bottom-32 left-20 w-24 h-24 bg-gradient-to-tr from-emerald-400/25 to-green-500/25 rounded-full animate-float"></div>
          <div className="absolute top-40 left-1/3 w-16 h-16 bg-gradient-to-r from-blue-400/30 to-indigo-500/30 rounded-lg rotate-12 animate-pulse delay-700"></div>

          {/* Holographic grid effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-emerald-500/5 to-transparent animate-gradient-shift"></div>

          {/* Liquid morphism blobs */}
          <div className="absolute top-16 right-1/4 w-40 h-40 bg-gradient-to-br from-cyan-400/15 via-teal-500/20 to-emerald-400/15 rounded-full blur-xl animate-morph"></div>
          <div className="absolute bottom-24 left-1/3 w-56 h-56 bg-gradient-to-tl from-green-400/10 via-emerald-500/15 to-teal-400/10 rounded-full blur-2xl animate-morph delay-1500"></div>

          {/* Neon glow effects */}
          <div className="absolute top-1/4 right-10 w-2 h-32 bg-gradient-to-b from-emerald-400 to-transparent opacity-60 animate-neon-pulse"></div>
          <div className="absolute bottom-1/4 left-16 w-2 h-24 bg-gradient-to-t from-cyan-400 to-transparent opacity-50 animate-neon-pulse delay-800"></div>

          {/* Quantum dots */}
          <div className="absolute top-32 left-1/2 w-3 h-3 bg-emerald-400 rounded-full animate-quantum-float"></div>
          <div className="absolute bottom-40 right-1/3 w-2 h-2 bg-teal-400 rounded-full animate-quantum-float delay-300"></div>
          <div className="absolute top-2/3 left-20 w-4 h-4 bg-cyan-400 rounded-full animate-quantum-float delay-600"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="max-w-6xl mx-auto"
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            {/* Breadcrumb */}
            <motion.div className="mb-8" variants={itemVariants}>
              <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver al inicio
              </Link>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div className="space-y-8" variants={itemVariants}>
                <div className="space-y-4">
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-200">💰 Módulo Financiero</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
                    Gestión Financiera Integral
                  </h1>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Controla completamente las finanzas de tu empresa con herramientas avanzadas de análisis, reportes
                    automatizados y proyecciones inteligentes que te ayudan a tomar decisiones estratégicas.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 text-lg">
                    Solicitar Demo
                  </Button>
                  <Button
                    variant="outline"
                    className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 text-lg"
                  >
                    Ver Precios
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 pt-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">99.9%</div>
                    <div className="text-sm text-gray-600">Precisión</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">24/7</div>
                    <div className="text-sm text-gray-600">Disponibilidad</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">-80%</div>
                    <div className="text-sm text-gray-600">Tiempo de proceso</div>
                  </div>
                </div>
              </motion.div>

              <motion.div className="relative" variants={itemVariants}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-green-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white/50">
                    <Image
                      src="/abstract-financial-grid.png"
                      alt="Dashboard Financiero Karpentter"
                      width={600}
                      height={400}
                      className="rounded-xl object-cover w-full"
                      quality={95}
                    />

                    {/* Floating metrics */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                      <div className="flex items-center gap-2">
                        <LineChart className="w-4 h-4 text-green-500" />
                        <span className="text-sm font-medium">+15.3% ROI</span>
                      </div>
                    </div>

                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-medium">Tiempo Real</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white" id="features">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Funcionalidades del Módulo Financiero</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Herramientas completas para el control y análisis financiero de tu empresa
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {financialFeatures.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="group h-full hover:shadow-xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-gray-50">
                  <CardHeader className="pb-4">
                    <div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50" id="benefits">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Beneficios del Módulo Financiero</h2>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {benefit.icon}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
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
              className="relative"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-center">Integraciones Disponibles</h3>
                <div className="grid grid-cols-2 gap-4">
                  {integrations.map((integration, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        {integration.icon}
                      </div>
                      <div>
                        <div className="font-medium">{integration.name}</div>
                        <div className="text-sm text-gray-600">{integration.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advanced Financial Analysis Section */}
      <section className="py-20 bg-white" id="analytics">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Análisis Financiero Avanzado</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Obtén información valiosa para optimizar tus decisiones financieras
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {financialAnalytics.map((analytic, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="group h-full hover:shadow-xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-gray-50">
                  <CardHeader className="pb-4">
                    <div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-r ${analytic.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {analytic.icon}
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                      {analytic.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">{analytic.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Financial Reports Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50" id="reports">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Reportes Financieros Detallados</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Accede a informes precisos y personalizados para una mejor toma de decisiones
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {financialReports.map((report, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="group h-full hover:shadow-xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-gray-50">
                  <CardHeader className="pb-4">
                    <div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-r ${report.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {report.icon}
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                      {report.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">{report.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cash Flow Management Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Control de Flujo de Caja</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Gestiona tu liquidez de manera eficiente y toma decisiones informadas
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {cashFlowManagement.map((cashFlow, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="group h-full hover:shadow-xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-gray-50">
                  <CardHeader className="pb-4">
                    <div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-r ${cashFlow.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {cashFlow.icon}
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                      {cashFlow.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">{cashFlow.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-blue-700 to-green-600 text-white" id="cta">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Listo para transformar la gestión financiera de tu empresa?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Únete a miles de empresas que ya confían en Karpentter para sus finanzas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
                Comenzar Prueba Gratuita
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg"
              >
                Hablar con un Experto
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      <style jsx>{`
        .glass-effect {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  )
}
