"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  TrendingUp,
  Shield,
  BookOpen,
  BarChart3,
  FileSpreadsheet,
  Building2,
  Scale,
  CheckCircle,
  ArrowRight,
  Zap,
  Globe,
  Clock,
  Award,
  Database,
  Lock,
  Workflow,
  LineChart,
  Receipt,
  FolderOpen,
  Target,
  Users,
  Activity,
  Layers,
  Settings,
  Calendar,
  Coins,
  FileCheck,
  Landmark,
  Calculator,
} from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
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
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
  hover: {
    y: -10,
    rotateX: 5,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
}

const floatingVariants = {
  animate: {
    y: [-20, 20, -20],
    x: [-10, 10, -10],
    rotate: [0, 10, -10, 0],
    transition: {
      duration: 8,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  },
}

const pulseVariants = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  },
}

const slideInVariants = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

const slideInRightVariants = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

const scaleInVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const rotateInVariants = {
  hidden: { rotate: -180, opacity: 0 },
  visible: {
    rotate: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

export default function ContabilidadContent() {
  const [activeTab, setActiveTab] = useState("estados-financieros")
  const [isVisible, setIsVisible] = useState(false)
  const [activeProcess, setActiveProcess] = useState(0)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [1, 0.9, 0.7])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

  const heroRef = useRef(null)
  const statsRef = useRef(null)
  const featuresRef = useRef(null)
  const processRef = useRef(null)
  const benefitsRef = useRef(null)

  const heroInView = useInView(heroRef, { once: true, amount: 0.3 })
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 })
  const featuresInView = useInView(featuresRef, { once: true, amount: 0.2 })
  const processInView = useInView(processRef, { once: true, amount: 0.2 })
  const benefitsInView = useInView(benefitsRef, { once: true, amount: 0.2 })

  useEffect(() => {
    setIsVisible(true)
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProcess((prev) => (prev + 1) % 6)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const estadosFinancieros = [
    {
      icon: FileSpreadsheet,
      title: "Estado de Situación Financiera",
      description:
        "Balance general automatizado con clasificación inteligente de activos, pasivos y patrimonio según NIIF y USGAAP",
      features: [
        "Clasificación automática por liquidez y exigibilidad",
        "Comparativos multiperiodo con análisis de variaciones",
        "Ratios de liquidez, solvencia y rentabilidad",
        "Notas explicativas automáticas",
        "Consolidación por entidades y sucursales",
        "Conversión de monedas en tiempo real",
      ],
      color: "from-emerald-500 to-teal-600",
      processes: ["Reconocimiento", "Medición", "Presentación", "Revelación"],
    },
    {
      icon: TrendingUp,
      title: "Estado de Resultados Integrado",
      description:
        "Estado de resultados y otros resultados integrales con análisis detallado de rentabilidad y márgenes",
      features: [
        "Resultados por naturaleza y función",
        "Otros resultados integrales (ORI)",
        "Análisis de márgenes por línea de negocio",
        "Comparativos anuales y estacionales",
        "Segmentación por centros de costo",
        "Análisis de punto de equilibrio",
      ],
      color: "from-green-500 to-emerald-600",
      processes: ["Ingresos", "Gastos", "Ganancias", "Pérdidas"],
    },
    {
      icon: BarChart3,
      title: "Estado de Cambios en el Patrimonio",
      description: "Seguimiento detallado de movimientos patrimoniales, reservas y distribuciones de utilidades",
      features: [
        "Movimientos de capital social",
        "Reservas legales y estatutarias",
        "Utilidades retenidas y distribuidas",
        "Dividendos y participaciones",
        "Ajustes por conversión de moneda",
        "Revaluaciones de activos",
      ],
      color: "from-teal-500 to-cyan-600",
      processes: ["Capital", "Reservas", "Utilidades", "Dividendos"],
    },
    {
      icon: LineChart,
      title: "Estado de Flujo de Efectivo",
      description: "Flujos de efectivo por método directo e indirecto con análisis de liquidez y gestión de tesorería",
      features: [
        "Método directo e indirecto",
        "Flujos operativos, de inversión y financiación",
        "Análisis de liquidez y solvencia",
        "Proyecciones de flujo de caja",
        "Gestión de tesorería integrada",
        "Alertas de liquidez automáticas",
      ],
      color: "from-cyan-500 to-blue-600",
      processes: ["Operación", "Inversión", "Financiación", "Efectivo"],
    },
  ]

  const procesosContables = [
    {
      icon: Database,
      title: "Consolidación Financiera",
      description: "Proceso automatizado de consolidación de estados financieros para grupos empresariales",
      details: [
        "Eliminación de transacciones intercompañías",
        "Ajustes por participaciones no controladoras",
        "Conversión de monedas extranjeras",
        "Goodwill y plusvalías",
        "Estados financieros consolidados automáticos",
        "Reportes por segmentos de negocio",
      ],
      complexity: "Avanzado",
      time: "Automatizado",
      compliance: ["NIIF 10", "NIIF 3", "NIC 21"],
    },
    {
      icon: Globe,
      title: "Conversión de Monedas",
      description: "Sistema integral de conversión de monedas con tipos de cambio en tiempo real",
      details: [
        "Tipos de cambio automáticos desde bancos centrales",
        "Conversión de transacciones en moneda extranjera",
        "Ajustes por diferencias de cambio",
        "Coberturas de riesgo cambiario",
        "Reportes multimoneda",
        "Análisis de exposición cambiaria",
      ],
      complexity: "Intermedio",
      time: "Tiempo Real",
      compliance: ["NIC 21", "NIIF 9"],
    },
    {
      icon: Calculator,
      title: "Cálculo de Depreciaciones",
      description: "Cálculo automático de depreciaciones con múltiples métodos y vida útil",
      details: [
        "Método lineal, acelerado y por unidades",
        "Depreciación fiscal vs contable",
        "Revaluaciones y deterioros",
        "Componentes de activos fijos",
        "Calendario de depreciaciones",
        "Conciliación de diferencias temporales",
      ],
      complexity: "Intermedio",
      time: "Mensual",
      compliance: ["NIC 16", "NIC 36"],
    },
    {
      icon: Scale,
      title: "Conciliación Fiscal",
      description: "Conciliación automática entre contabilidad financiera y fiscal con diferencias temporales",
      details: [
        "Identificación de diferencias permanentes y temporales",
        "Cálculo de impuestos diferidos",
        "Conciliación de bases fiscales",
        "Provisiones fiscales automáticas",
        "Reportes de cumplimiento tributario",
        "Auditoría fiscal integrada",
      ],
      complexity: "Avanzado",
      time: "Mensual",
      compliance: ["NIC 12", "Ley Tributaria"],
    },
    {
      icon: Coins,
      title: "Contabilidad de Rentas",
      description: "Gestión especializada de rentas de capital mobiliario e inmobiliario",
      details: [
        "Rentas de capital mobiliario (dividendos, intereses)",
        "Rentas de capital inmobiliario (alquileres)",
        "Retenciones y pagos a cuenta",
        "Declaraciones informativas",
        "Cálculo de ganancias de capital",
        "Optimización fiscal de inversiones",
      ],
      complexity: "Avanzado",
      time: "Continuo",
      compliance: ["Ley del Impuesto sobre la Renta"],
    },
    {
      icon: FileCheck,
      title: "Auditoría Interna",
      description: "Sistema de auditoría interna con controles automáticos y trazabilidad completa",
      details: [
        "Pistas de auditoría completas",
        "Controles de segregación de funciones",
        "Detección de fraudes automática",
        "Reportes de cumplimiento",
        "Evaluación de riesgos contables",
        "Certificación de procesos",
      ],
      complexity: "Avanzado",
      time: "Continuo",
      compliance: ["SOX", "COSO", "ISO 27001"],
    },
  ]

  const caracteristicasAvanzadas = [
    {
      icon: Shield,
      title: "Cumplimiento NIIF Completo",
      description: "Implementación total de Normas Internacionales de Información Financiera",
      features: [
        "NIIF 1-17 completamente implementadas",
        "Actualizaciones automáticas de normativas",
        "Validaciones de cumplimiento en tiempo real",
        "Reportes de adopción por primera vez",
      ],
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: Building2,
      title: "NIIF para Pymes",
      description: "Adaptación específica para pequeñas y medianas empresas con simplificaciones permitidas",
      features: [
        "35 secciones de NIIF para Pymes",
        "Simplificaciones en reconocimiento y medición",
        "Revelaciones reducidas apropiadas",
        "Transición desde NIIF completas",
      ],
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Landmark,
      title: "USGAAP Integration",
      description: "Soporte completo para principios contables estadounidenses",
      features: [
        "ASC (Accounting Standards Codification)",
        "SOX compliance automático",
        "Reportes SEC integrados",
        "Reconciliación NIIF-USGAAP",
      ],
      color: "from-teal-500 to-cyan-600",
    },
    {
      icon: BookOpen,
      title: "Libros Legales Digitales",
      description: "Generación automática de libros contables con firma digital y cumplimiento legal",
      features: [
        "Libro Diario General",
        "Libro Mayor y Balances",
        "Libro de Inventarios y Balances",
        "Firma digital certificada",
      ],
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: Activity,
      title: "Análisis Financiero IA",
      description: "Inteligencia artificial para análisis predictivo y detección de anomalías",
      features: [
        "Detección automática de irregularidades",
        "Análisis predictivo de tendencias",
        "Recomendaciones de optimización",
        "Alertas inteligentes de riesgo",
      ],
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Layers,
      title: "Contabilidad Multidimensional",
      description: "Análisis por múltiples dimensiones: centros de costo, proyectos, geografías",
      features: [
        "Centros de costo ilimitados",
        "Proyectos y contratos",
        "Segmentación geográfica",
        "Análisis de rentabilidad multidimensional",
      ],
      color: "from-indigo-500 to-purple-600",
    },
  ]

  const modulosEspecializados = [
    {
      icon: Calculator,
      title: "Catálogo de Cuentas Inteligente",
      description: "Sistema de cuentas flexible con inteligencia artificial para clasificación automática",
      features: [
        "Estructura jerárquica ilimitada",
        "Códigos personalizables por empresa",
        "Clasificación automática con IA",
        "Cuentas auxiliares y analíticas",
        "Validaciones de integridad",
        "Mapeo automático NIIF/Fiscal",
      ],
      processes: [
        "Creación automática de cuentas",
        "Validación de estructura",
        "Mapeo de equivalencias",
        "Auditoría de cambios",
      ],
    },
    {
      icon: FileText,
      title: "Asientos Contables Avanzados",
      description: "Motor de asientos con plantillas inteligentes y validaciones automáticas",
      features: [
        "Plantillas predefinidas por industria",
        "Validación de partida doble automática",
        "Asientos recurrentes programados",
        "Reversión y ajustes automáticos",
        "Workflow de aprobaciones",
        "Integración con documentos fuente",
      ],
      processes: ["Captura automática", "Validación contable", "Aprobación workflow", "Contabilización final"],
    },
    {
      icon: FolderOpen,
      title: "Libros Contables Digitales",
      description: "Generación automática de libros mayor, diario y auxiliares con trazabilidad completa",
      features: [
        "Libro Diario con secuencia cronológica",
        "Libro Mayor por cuenta",
        "Balances de comprobación automáticos",
        "Libros auxiliares especializados",
        "Exportación a formatos oficiales",
        "Firma digital y timestamping",
      ],
      processes: ["Generación automática", "Validación legal", "Firma digital", "Archivo seguro"],
    },
    {
      icon: Receipt,
      title: "Motor Fiscal Avanzado",
      description: "Gestión integral de aspectos fiscales con cálculos automáticos y reportes de cumplimiento",
      features: [
        "Diferencias temporales automáticas",
        "Impuestos diferidos por NIC 12",
        "Conciliaciones fiscales mensuales",
        "Provisiones tributarias",
        "Reportes de cumplimiento",
        "Integración con autoridades fiscales",
      ],
      processes: [
        "Identificación de diferencias",
        "Cálculo de impuestos",
        "Generación de reportes",
        "Presentación electrónica",
      ],
    },
  ]

  const beneficiosEmpresariales = [
    {
      icon: Zap,
      title: "Automatización Total",
      description: "Reducción del 85% en tiempo de procesamiento contable",
      metrics: ["85% menos tiempo", "99.9% precisión", "24/7 disponibilidad"],
      color: "emerald",
    },
    {
      icon: Shield,
      title: "Cumplimiento Garantizado",
      description: "Cumplimiento automático con todas las normativas contables",
      metrics: ["100% NIIF", "SOX compliant", "Auditoría integrada"],
      color: "teal",
    },
    {
      icon: BarChart3,
      title: "Inteligencia de Negocio",
      description: "Análisis financiero avanzado con IA y machine learning",
      metrics: ["Análisis predictivo", "Detección anomalías", "KPIs automáticos"],
      color: "green",
    },
    {
      icon: Globe,
      title: "Operación Global",
      description: "Soporte para operaciones multinacionales y multimoneda",
      metrics: ["150+ monedas", "Consolidación global", "Reportes locales"],
      color: "cyan",
    },
    {
      icon: Lock,
      title: "Seguridad Empresarial",
      description: "Máxima seguridad con encriptación y controles de acceso",
      metrics: ["Encriptación AES-256", "2FA obligatorio", "Auditoría completa"],
      color: "blue",
    },
    {
      icon: Workflow,
      title: "Integración Ecosistema",
      description: "Integración nativa con todos los módulos empresariales",
      metrics: ["API REST", "Webhooks", "Sincronización real-time"],
      color: "indigo",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50 relative overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-r from-emerald-200/30 to-teal-200/30 rounded-full blur-xl"
          variants={floatingVariants}
          animate="animate"
        />
        <motion.div
          className="absolute top-60 right-20 w-32 h-32 bg-gradient-to-r from-green-200/30 to-emerald-200/30 rounded-full blur-xl"
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 1.5 }}
        />
        <motion.div
          className="absolute bottom-40 left-1/4 w-48 h-48 bg-gradient-to-r from-teal-200/30 to-cyan-200/30 rounded-full blur-xl"
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 3 }}
        />
        <motion.div
          className="absolute top-1/3 right-1/3 w-24 h-24 bg-gradient-to-r from-cyan-200/30 to-blue-200/30 rounded-full blur-xl"
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 2 }}
        />
      </div>

      {/* Enhanced Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8"
        style={{ y, opacity, scale }}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.div
              className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-100 to-teal-100 px-6 py-3 rounded-full mb-8 shadow-lg"
              variants={scaleInVariants}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <Calculator className="w-6 h-6 text-emerald-600" />
              </motion.div>
              <span className="text-emerald-700 font-semibold text-lg">Módulo de Contabilidad General</span>
              <Badge variant="secondary" className="bg-emerald-200 text-emerald-800">
                Avanzado
              </Badge>
            </motion.div>

            <motion.h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight" variants={itemVariants}>
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 bg-clip-text text-transparent">
                Contabilidad
              </span>
              <br />
              <span className="text-slate-700">Inteligente y Automatizada</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-slate-600 mb-10 max-w-4xl mx-auto leading-relaxed"
              variants={itemVariants}
            >
              Sistema de contabilidad de última generación con{" "}
              <span className="font-semibold text-emerald-600">inteligencia artificial</span>, cumplimiento total de{" "}
              <span className="font-semibold text-teal-600">NIIF y USGAAP</span>, y automatización completa de procesos
              contables.
            </motion.p>

            <motion.div className="flex flex-col sm:flex-row gap-6 justify-center items-center" variants={itemVariants}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-10 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-lg font-semibold"
                >
                  <Zap className="mr-3 w-6 h-6" />
                  Solicitar Demo Interactiva
                  <ArrowRight className="ml-3 w-6 h-6" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50 px-10 py-4 rounded-2xl text-lg font-semibold"
                >
                  <FileText className="mr-3 w-6 h-6" />
                  Ver Características Completas
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Enhanced Stats Cards */}
          <motion.div
            ref={statsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
            initial="hidden"
            animate={statsInView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            {[
              {
                icon: Shield,
                label: "Cumplimiento NIIF",
                value: "100%",
                color: "emerald",
                description: "Todas las normas",
              },
              {
                icon: FileSpreadsheet,
                label: "Estados Financieros",
                value: "25+",
                color: "teal",
                description: "Reportes automáticos",
              },
              {
                icon: Clock,
                label: "Reducción de Tiempo",
                value: "85%",
                color: "green",
                description: "Vs. proceso manual",
              },
              {
                icon: Award,
                label: "Precisión Contable",
                value: "99.9%",
                color: "cyan",
                description: "Validación automática",
              },
            ].map((stat, index) => (
              <motion.div key={index} variants={cardVariants} whileHover="hover" className="perspective-1000">
                <Card className="bg-white/90 backdrop-blur-sm border-emerald-100 hover:shadow-2xl transition-all duration-500 overflow-hidden group">
                  <CardContent className="p-8 text-center relative">
                    <motion.div
                      className={`inline-flex p-4 bg-gradient-to-r from-${stat.color}-100 to-${stat.color}-200 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}
                      variants={pulseVariants}
                      animate="animate"
                    >
                      <stat.icon className={`w-8 h-8 text-${stat.color}-600`} />
                    </motion.div>
                    <div className={`text-4xl font-bold text-${stat.color}-600 mb-2`}>{stat.value}</div>
                    <div className="text-lg font-semibold text-slate-800 mb-1">{stat.label}</div>
                    <div className="text-sm text-slate-600">{stat.description}</div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={false}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Enhanced Estados Financieros Section */}
      <motion.section
        ref={featuresRef}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-50/50 to-teal-50/50"
        initial="hidden"
        animate={featuresInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <motion.div
              className="inline-flex items-center gap-2 bg-emerald-100 px-4 py-2 rounded-full mb-6"
              variants={scaleInVariants}
            >
              <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
              <span className="text-emerald-700 font-medium">Estados Financieros</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Estados Financieros <span className="text-emerald-600">Automatizados</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Generación automática de estados financieros con cumplimiento total de estándares internacionales,
              análisis inteligente y reportes multidimensionales.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {estadosFinancieros.map((estado, index) => (
              <motion.div key={index} variants={cardVariants} whileHover="hover" className="perspective-1000">
                <Card className="h-full bg-white/95 backdrop-blur-sm border-emerald-100 hover:shadow-2xl transition-all duration-500 overflow-hidden group">
                  <CardContent className="p-10">
                    <div className="flex items-center gap-6 mb-8">
                      <motion.div
                        className={`p-4 bg-gradient-to-r ${estado.color} rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                        whileHover={{ rotate: 5 }}
                      >
                        <estado.icon className="w-10 h-10 text-white" />
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">{estado.title}</h3>
                        <div className="flex gap-2">
                          {estado.processes.map((process, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {process}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-8 text-lg leading-relaxed">{estado.description}</p>

                    <div className="space-y-4">
                      {estado.features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-600 leading-relaxed">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      className="mt-8 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm font-semibold text-emerald-700">Cumplimiento Normativo</span>
                      </div>
                      <p className="text-sm text-slate-600">
                        Cumple con NIIF, USGAAP y normativas locales con validaciones automáticas
                      </p>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Enhanced Procesos Contables Section */}
      <motion.section
        ref={processRef}
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial="hidden"
        animate={processInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <motion.div
              className="inline-flex items-center gap-2 bg-teal-100 px-4 py-2 rounded-full mb-6"
              variants={scaleInVariants}
            >
              <Workflow className="w-5 h-5 text-teal-600" />
              <span className="text-teal-700 font-medium">Procesos Avanzados</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Procesos Contables <span className="text-teal-600">Inteligentes</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Automatización completa de procesos contables complejos con inteligencia artificial, validaciones
              automáticas y cumplimiento normativo garantizado.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {procesosContables.map((proceso, index) => (
              <motion.div key={index} variants={cardVariants} whileHover="hover" className="perspective-1000">
                <Card className="h-full bg-white/95 backdrop-blur-sm border-teal-100 hover:shadow-2xl transition-all duration-500 overflow-hidden group">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <motion.div
                        className="p-3 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-xl group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: 10 }}
                      >
                        <proceso.icon className="w-8 h-8 text-teal-600" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-800">{proceso.title}</h3>
                        <div className="flex gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {proceso.complexity}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {proceso.time}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-6 leading-relaxed">{proceso.description}</p>

                    <div className="space-y-3 mb-6">
                      {proceso.details.map((detail, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-start gap-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <CheckCircle className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-slate-600">{detail}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="border-t border-slate-100 pt-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Scale className="w-4 h-4 text-teal-600" />
                        <span className="text-sm font-semibold text-slate-700">Normativas</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {proceso.compliance.map((norm, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {norm}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Enhanced Características Avanzadas */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-50 to-emerald-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <motion.div
              className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-6"
              variants={scaleInVariants}
            >
              <Settings className="w-5 h-5 text-green-600" />
              <span className="text-green-700 font-medium">Características Avanzadas</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Tecnología <span className="text-green-600">de Vanguardia</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Funcionalidades especializadas que transforman la gestión contable con inteligencia artificial,
              automatización avanzada y cumplimiento normativo integral.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caracteristicasAvanzadas.map((caracteristica, index) => (
              <motion.div key={index} variants={cardVariants} whileHover="hover" className="perspective-1000">
                <Card className="h-full bg-white/95 backdrop-blur-sm border-green-100 hover:shadow-2xl transition-all duration-500 overflow-hidden group">
                  <CardContent className="p-0">
                    <motion.div
                      className={`h-3 bg-gradient-to-r ${caracteristica.color}`}
                      whileHover={{ height: 6 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="p-8">
                      <div className="flex items-center gap-4 mb-6">
                        <motion.div
                          className={`p-3 bg-gradient-to-r ${caracteristica.color} rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                          whileHover={{ rotate: 15 }}
                        >
                          <caracteristica.icon className="w-8 h-8 text-white" />
                        </motion.div>
                        <h3 className="text-xl font-bold text-slate-800">{caracteristica.title}</h3>
                      </div>

                      <p className="text-slate-600 mb-6 leading-relaxed">{caracteristica.description}</p>

                      <div className="space-y-3">
                        {caracteristica.features.map((feature, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-start gap-2"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                          >
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-600">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Enhanced Módulos Especializados */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <motion.div
              className="inline-flex items-center gap-2 bg-cyan-100 px-4 py-2 rounded-full mb-6"
              variants={scaleInVariants}
            >
              <Layers className="w-5 h-5 text-cyan-600" />
              <span className="text-cyan-700 font-medium">Módulos Especializados</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Herramientas <span className="text-cyan-600">Especializadas</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Módulos especializados para una gestión contable completa, eficiente y totalmente integrada con
              validaciones automáticas y flujos de trabajo inteligentes.
            </p>
          </motion.div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <motion.div variants={itemVariants}>
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-12 bg-cyan-50 p-2 rounded-2xl shadow-lg">
                <TabsTrigger
                  value="estados-financieros"
                  className="data-[state=active]:bg-white data-[state=active]:text-cyan-700 data-[state=active]:shadow-md rounded-xl font-semibold"
                >
                  <Calculator className="w-4 h-4 mr-2" />
                  Catálogo
                </TabsTrigger>
                <TabsTrigger
                  value="asientos-contables"
                  className="data-[state=active]:bg-white data-[state=active]:text-cyan-700 data-[state=active]:shadow-md rounded-xl font-semibold"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Asientos
                </TabsTrigger>
                <TabsTrigger
                  value="libros-contables"
                  className="data-[state=active]:bg-white data-[state=active]:text-cyan-700 data-[state=active]:shadow-md rounded-xl font-semibold"
                >
                  <FolderOpen className="w-4 h-4 mr-2" />
                  Libros
                </TabsTrigger>
                <TabsTrigger
                  value="contabilidad-fiscal"
                  className="data-[state=active]:bg-white data-[state=active]:text-cyan-700 data-[state=active]:shadow-md rounded-xl font-semibold"
                >
                  <Receipt className="w-4 h-4 mr-2" />
                  Fiscal
                </TabsTrigger>
              </TabsList>
            </motion.div>

            <AnimatePresence mode="wait">
              {modulosEspecializados.map((modulo, index) => (
                <TabsContent
                  key={`${activeTab}-${index}`}
                  value={
                    ["estados-financieros", "asientos-contables", "libros-contables", "contabilidad-fiscal"][index]
                  }
                  className="mt-0"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card className="bg-white/95 backdrop-blur-sm border-cyan-100 shadow-xl">
                      <CardContent className="p-12">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                          <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                          >
                            <div className="flex items-center gap-6 mb-8">
                              <motion.div
                                className="p-5 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-2xl shadow-lg"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                              >
                                <modulo.icon className="w-12 h-12 text-cyan-600" />
                              </motion.div>
                              <h3 className="text-3xl font-bold text-slate-800">{modulo.title}</h3>
                            </div>

                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">{modulo.description}</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                              {modulo.features.map((feature, idx) => (
                                <motion.div
                                  key={idx}
                                  className="flex items-start gap-3"
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.1 + 0.3 }}
                                >
                                  <CheckCircle className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                                  <span className="text-slate-600 leading-relaxed">{feature}</span>
                                </motion.div>
                              ))}
                            </div>

                            <motion.div
                              className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-xl"
                              whileHover={{ scale: 1.02 }}
                            >
                              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                                <Workflow className="w-5 h-5 text-cyan-600" />
                                Flujo de Proceso
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {modulo.processes.map((process, idx) => (
                                  <motion.div
                                    key={idx}
                                    className="flex items-center gap-2"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: idx * 0.1 + 0.5 }}
                                  >
                                    <Badge variant="secondary" className="bg-cyan-100 text-cyan-700">
                                      {idx + 1}. {process}
                                    </Badge>
                                    {idx < modulo.processes.length - 1 && (
                                      <ArrowRight className="w-4 h-4 text-cyan-400" />
                                    )}
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          </motion.div>

                          <motion.div
                            className="relative"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                          >
                            <motion.div
                              className="bg-gradient-to-br from-cyan-100 via-blue-100 to-indigo-100 rounded-3xl p-12 h-80 flex items-center justify-center relative overflow-hidden"
                              variants={pulseVariants}
                              animate="animate"
                            >
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                              >
                                <modulo.icon className="w-32 h-32 text-cyan-600/70" />
                              </motion.div>

                              {/* Floating elements */}
                              <motion.div
                                className="absolute top-6 left-6 w-4 h-4 bg-cyan-400 rounded-full"
                                animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                              />
                              <motion.div
                                className="absolute bottom-6 right-6 w-6 h-6 bg-blue-400 rounded-full"
                                animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                              />
                              <motion.div
                                className="absolute top-1/2 right-8 w-3 h-3 bg-indigo-400 rounded-full"
                                animate={{ x: [0, -15, 0], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
                              />
                            </motion.div>
                          </motion.div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>
              ))}
            </AnimatePresence>
          </Tabs>
        </div>
      </motion.section>

      {/* Enhanced Beneficios Section */}
      <motion.section
        ref={benefitsRef}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-50 via-emerald-50 to-teal-50"
        initial="hidden"
        animate={benefitsInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <motion.div
              className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-6"
              variants={scaleInVariants}
            >
              <Target className="w-5 h-5 text-blue-600" />
              <span className="text-blue-700 font-medium">Beneficios Empresariales</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Transformación <span className="text-blue-600">Digital Contable</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Optimiza tu gestión contable con herramientas de última generación que garantizan eficiencia, precisión y
              cumplimiento normativo total.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beneficiosEmpresariales.map((beneficio, index) => (
              <motion.div key={index} variants={cardVariants} whileHover="hover" className="perspective-1000">
                <Card className="h-full bg-white/95 backdrop-blur-sm border-blue-100 hover:shadow-2xl transition-all duration-500 overflow-hidden group">
                  <CardContent className="p-8 text-center relative">
                    <motion.div
                      className={`inline-flex p-5 bg-gradient-to-r from-${beneficio.color}-100 to-${beneficio.color}-200 rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 10 }}
                    >
                      <beneficio.icon className={`w-10 h-10 text-${beneficio.color}-600`} />
                    </motion.div>

                    <h3 className="text-xl font-bold text-slate-800 mb-4">{beneficio.title}</h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">{beneficio.description}</p>

                    <div className="space-y-2">
                      {beneficio.metrics.map((metric, idx) => (
                        <motion.div
                          key={idx}
                          className={`inline-block bg-${beneficio.color}-50 text-${beneficio.color}-700 px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.1 + 0.3 }}
                        >
                          {metric}
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={false}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Enhanced CTA Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            className="bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 rounded-3xl p-16 text-white relative overflow-hidden shadow-2xl"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {/* Animated background elements */}
            <motion.div
              className="absolute top-0 left-0 w-full h-full opacity-10"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 50%, white 0%, transparent 50%)",
                  "radial-gradient(circle at 80% 50%, white 0%, transparent 50%)",
                  "radial-gradient(circle at 40% 80%, white 0%, transparent 50%)",
                  "radial-gradient(circle at 20% 50%, white 0%, transparent 50%)",
                ],
              }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
            />

            <motion.div
              className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"
              variants={floatingVariants}
              animate="animate"
            />
            <motion.div
              className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full"
              variants={floatingVariants}
              animate="animate"
              transition={{ delay: 2 }}
            />

            <div className="relative z-10">
              <motion.div
                className="inline-flex items-center gap-3 bg-white/20 px-6 py-3 rounded-full mb-8"
                variants={scaleInVariants}
              >
                <Zap className="w-6 h-6" />
                <span className="font-semibold text-lg">Transformación Digital</span>
              </motion.div>

              <motion.h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" variants={itemVariants}>
                ¿Listo para Revolucionar tu <span className="text-yellow-300">Contabilidad</span>?
              </motion.h2>

              <motion.p
                className="text-xl md:text-2xl mb-10 opacity-90 leading-relaxed max-w-3xl mx-auto"
                variants={itemVariants}
              >
                Descubre cómo nuestro módulo de contabilidad inteligente puede transformar completamente tu gestión
                financiera con automatización avanzada y cumplimiento garantizado.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                variants={itemVariants}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="bg-white text-emerald-600 hover:bg-emerald-50 px-10 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <Calendar className="mr-3 w-6 h-6" />
                    Solicitar Demo Personalizada
                    <ArrowRight className="ml-3 w-6 h-6" />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-2xl font-bold text-lg backdrop-blur-sm"
                  >
                    <Users className="mr-3 w-6 h-6" />
                    Contactar Especialista
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center"
                variants={containerVariants}
              >
                {[
                  { icon: Clock, label: "Demo en 24h", value: "Respuesta rápida" },
                  { icon: Users, label: "Soporte 24/7", value: "Asistencia completa" },
                  { icon: Award, label: "Garantía", value: "Satisfacción total" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                  >
                    <item.icon className="w-8 h-8 mx-auto mb-2" />
                    <div className="font-semibold">{item.label}</div>
                    <div className="text-sm opacity-80">{item.value}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}
