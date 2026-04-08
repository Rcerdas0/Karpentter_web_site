"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  TrendingUp,
  Target,
  Users,
  DollarSign,
  BarChart3,
  Globe,
  MapPin,
  Package,
  Calendar,
  PieChart,
  LineChart,
  Award,
  Briefcase,
  Building,
  ShoppingCart,
  FileText,
  Settings,
  Zap,
  Eye,
  ArrowRight,
  CheckCircle,
  Star,
  TrendingDown,
  Activity,
  Bell,
  Smartphone,
  Cloud,
  Lock,
  Headphones,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function ModuloVentasPage() {
  const [activeSection, setActiveSection] = useState("hero")
  const [isVisible, setIsVisible] = useState(false)

  // Forzar scroll al inicio en todas las pantallas
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" })
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }

    scrollToTop()

    // Asegurar que se ejecute después del render
    const timer = setTimeout(scrollToTop, 100)

    setIsVisible(true)

    return () => clearTimeout(timer)
  }, [])

  // Scroll spy para navegación
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "hero",
        "gestion-comercial",
        "comisiones",
        "objetivos",
        "presupuestos",
        "analytics",
        "territorios",
        "productos",
        "proyecciones",
        "automatizacion",
        "integraciones",
        "cta",
      ]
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

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const railSections = [
    { id: "hero", icon: TrendingUp, label: "Inicio" },
    { id: "gestion-comercial", icon: Briefcase, label: "Gestión Comercial" },
    { id: "comisiones", icon: DollarSign, label: "Comisiones" },
    { id: "objetivos", icon: Target, label: "Objetivos" },
    { id: "presupuestos", icon: FileText, label: "Presupuestos" },
    { id: "analytics", icon: BarChart3, label: "Analytics" },
    { id: "territorios", icon: Globe, label: "Territorios" },
    { id: "productos", icon: Package, label: "Productos" },
    { id: "proyecciones", icon: LineChart, label: "Proyecciones" },
    { id: "automatizacion", icon: Zap, label: "Automatización" },
    { id: "integraciones", icon: Settings, label: "Integraciones" },
    { id: "cta", icon: ArrowRight, label: "Comenzar" },
  ]

  const ventasMetrics = [
    { label: "Ventas Totales", value: "$2.4M", change: "+18%", trend: "up" },
    { label: "Objetivos Cumplidos", value: "87%", change: "+5%", trend: "up" },
    { label: "Vendedores Activos", value: "156", change: "+12", trend: "up" },
    { label: "Comisiones Pagadas", value: "$180K", change: "+22%", trend: "up" },
  ]

  const gestionFeatures = [
    {
      icon: Users,
      title: "Gestión de Vendedores",
      description: "Control completo de equipos comerciales",
      features: [
        "Perfiles de vendedores",
        "Asignación de territorios",
        "Seguimiento de actividades",
        "Evaluación de desempeño",
      ],
    },
    {
      icon: Target,
      title: "Objetivos y Metas",
      description: "Definición y seguimiento de objetivos comerciales",
      features: [
        "Objetivos por vendedor",
        "Metas por territorio",
        "Objetivos por producto",
        "Seguimiento en tiempo real",
      ],
    },
    {
      icon: DollarSign,
      title: "Comisiones Inteligentes",
      description: "Cálculo automático de comisiones y bonificaciones",
      features: ["Esquemas flexibles", "Cálculo automático", "Reportes detallados", "Pagos programados"],
    },
    {
      icon: Globe,
      title: "Gestión Territorial",
      description: "Organización por zonas, países y regiones",
      features: ["Mapas interactivos", "Asignación automática", "Análisis geográfico", "Cobertura territorial"],
    },
  ]

  const comisionesTypes = [
    { type: "Por Volumen", percentage: "3-8%", description: "Basada en volumen de ventas" },
    { type: "Por Margen", percentage: "15-25%", description: "Basada en margen de ganancia" },
    { type: "Por Producto", percentage: "5-12%", description: "Diferenciada por familia de producto" },
    { type: "Por Territorio", percentage: "4-10%", description: "Según zona geográfica" },
    { type: "Bonificaciones", percentage: "10-50%", description: "Por cumplimiento de objetivos" },
    { type: "Escalada", percentage: "2-15%", description: "Incrementa con el desempeño" },
  ]

  const objetivosCategories = [
    {
      category: "Por Vendedor",
      metrics: ["Ventas mensuales", "Clientes nuevos", "Retención", "Actividades"],
      progress: 85,
    },
    {
      category: "Por Tienda",
      metrics: ["Facturación", "Tráfico", "Conversión", "Ticket promedio"],
      progress: 92,
    },
    {
      category: "Por Zona",
      metrics: ["Penetración", "Crecimiento", "Market share", "Cobertura"],
      progress: 78,
    },
    {
      category: "Por País",
      metrics: ["Expansión", "Localización", "Compliance", "Rentabilidad"],
      progress: 88,
    },
  ]

  const analyticsCharts = [
    {
      title: "Ventas por Región",
      type: "Mapa de Calor",
      insight: "América Latina lidera con 45% del total",
    },
    {
      title: "Tendencias de Producto",
      type: "Línea Temporal",
      insight: "Software empresarial creció 67% este trimestre",
    },
    {
      title: "Performance de Vendedores",
      type: "Ranking Dinámico",
      insight: "23% del equipo superó objetivos en 150%",
    },
    {
      title: "Embudo de Conversión",
      type: "Funnel Interactivo",
      insight: "Tasa de conversión mejoró 34% vs año anterior",
    },
  ]

  const territoriosData = [
    {
      region: "América del Norte",
      paises: ["Estados Unidos", "Canadá", "México"],
      vendedores: 45,
      ventas: "$890K",
      crecimiento: "+23%",
    },
    {
      region: "América Latina",
      paises: ["Brasil", "Argentina", "Colombia", "Chile"],
      vendedores: 67,
      ventas: "$1.2M",
      crecimiento: "+31%",
    },
    {
      region: "Europa",
      paises: ["España", "Francia", "Alemania", "Reino Unido"],
      vendedores: 38,
      ventas: "$750K",
      crecimiento: "+18%",
    },
    {
      region: "Asia-Pacífico",
      paises: ["Japón", "Australia", "Singapur"],
      vendedores: 29,
      ventas: "$580K",
      crecimiento: "+42%",
    },
  ]

  const productFamilies = [
    {
      familia: "Software Empresarial",
      productos: 24,
      ventas: "$680K",
      margen: "65%",
      tendencia: "up",
    },
    {
      familia: "Servicios de Consultoría",
      productos: 12,
      ventas: "$520K",
      margen: "78%",
      tendencia: "up",
    },
    {
      familia: "Licencias y Suscripciones",
      productos: 18,
      ventas: "$890K",
      margen: "82%",
      tendencia: "up",
    },
    {
      familia: "Hardware Especializado",
      productos: 35,
      ventas: "$340K",
      margen: "45%",
      tendencia: "down",
    },
  ]

  const automationFeatures = [
    {
      title: "Lead Scoring Automático",
      description: "IA que califica prospectos automáticamente",
      impact: "40% más conversiones",
    },
    {
      title: "Asignación Inteligente",
      description: "Distribución automática de leads por territorio",
      impact: "60% menos tiempo de respuesta",
    },
    {
      title: "Seguimiento Predictivo",
      description: "Alertas automáticas para oportunidades en riesgo",
      impact: "25% menos pérdida de ventas",
    },
    {
      title: "Reportes Automáticos",
      description: "Generación y envío automático de reportes",
      impact: "80% menos tiempo administrativo",
    },
  ]

  const integrationCategories = [
    {
      category: "CRM y Marketing",
      systems: ["Salesforce", "HubSpot", "Pipedrive", "Marketo"],
      icon: Users,
    },
    {
      category: "E-commerce",
      systems: ["Shopify", "WooCommerce", "Magento", "PrestaShop"],
      icon: ShoppingCart,
    },
    {
      category: "ERP y Finanzas",
      systems: ["SAP", "Oracle", "NetSuite", "QuickBooks"],
      icon: Building,
    },
    {
      category: "Comunicaciones",
      systems: ["Slack", "Teams", "WhatsApp Business", "Zoom"],
      icon: Smartphone,
    },
  ]

  if (!isVisible) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Riel de navegación lateral */}
      <nav className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
        <div className="glass-effect rounded-2xl p-2 space-y-2 flex flex-col">
          {railSections.map((section) => {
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
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Fondo animado */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20 animate-float"></div>
        </div>

        {/* Elementos flotantes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-20 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"
            animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY }}
          />
          <motion.div
            className="absolute top-40 right-32 w-24 h-24 bg-purple-500/20 rounded-full blur-xl"
            animate={{ y: [0, 15, 0], x: [0, -15, 0] }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
          />
          <motion.div
            className="absolute bottom-32 left-1/3 w-40 h-40 bg-indigo-500/20 rounded-full blur-xl"
            animate={{ y: [0, -25, 0], x: [0, 20, 0] }}
            transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
          />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Badge className="mb-4 bg-blue-600/20 text-blue-200 border-blue-400/30 px-4 py-2">
              <TrendingUp className="w-4 h-4 mr-2" />
              Módulo de Ventas Empresarial
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
              Gestión Comercial
              <span className="block text-4xl md:text-6xl mt-2">Completa e Inteligente</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Toda la gestión comercial desde un solo módulo: comisiones, objetivos por vendedor, tienda, zona, país,
              por tipo de producto o familia, presupuestos, proyecciones de ventas y todo lo que necesitas para
              controlar las ventas en empresas grandes nacionales e internacionales.
            </p>
          </motion.div>

          {/* Métricas flotantes */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            {ventasMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="glass-effect p-6 rounded-2xl text-center hover:scale-105 transition-transform"
              >
                <div className="flex items-center justify-center mb-2">
                  <span className="text-2xl md:text-3xl font-bold">{metric.value}</span>
                  <span className={`ml-2 text-sm ${metric.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                    {metric.change}
                  </span>
                </div>
                <p className="text-sm text-blue-200">{metric.label}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
              onClick={() => scrollToSection("gestion-comercial")}
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              Explorar Funcionalidades
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-xl text-lg font-semibold backdrop-blur-sm transition-all duration-300 hover:scale-105"
            >
              <Eye className="w-5 h-5 mr-2" />
              Ver Demo en Vivo
            </Button>
          </motion.div>
        </div>

        {/* Indicador de scroll */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </motion.div>
      </section>
      <section id="gestion-comercial" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-800 px-4 py-2">
              <Briefcase className="w-4 h-4 mr-2" />
              Gestión Comercial 360°
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Control Total de tu
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Operación Comercial
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Desde un solo módulo, gestiona toda tu fuerza de ventas, territorios, productos, comisiones y objetivos
              con la potencia de la inteligencia artificial.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {gestionFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-gray-50">
                  <CardHeader className="pb-4">
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <div className="ml-4">
                        <CardTitle className="text-xl font-bold text-gray-900">{feature.title}</CardTitle>
                        <CardDescription className="text-gray-600">{feature.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {feature.features.map((item, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section id="comisiones" className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 to-blue-900/10 animate-float"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-green-500/20 text-green-300 border-green-400/30 px-4 py-2">
              <DollarSign className="w-4 h-4 mr-2" />
              Sistema de Comisiones Inteligente
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Comisiones Automáticas
              <span className="block bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                y Personalizables
              </span>
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Configura esquemas de comisiones flexibles por vendedor, territorio, producto, margen o cualquier
              combinación que necesites.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comisionesTypes.map((comision, index) => (
              <motion.div
                key={comision.type}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-2xl hover:scale-105 transition-all duration-300 group"
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mb-4 group-hover:scale-110 transition-transform">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{comision.type}</h3>
                  <div className="text-3xl font-bold text-green-400 mb-2">{comision.percentage}</div>
                  <p className="text-blue-200 text-sm">{comision.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-400/20 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Cálculo Automático en Tiempo Real</h3>
                <p className="text-blue-100 mb-6">
                  El sistema calcula automáticamente las comisiones basándose en las ventas realizadas, aplicando las
                  reglas configuradas y generando reportes detallados para cada vendedor.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Badge className="bg-green-500/20 text-green-300 border-green-400/30">Cálculo Instantáneo</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/30">Reportes Detallados</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-400/30">Pagos Programados</Badge>
                  <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-400/30">Auditoría Completa</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Objetivos y Metas */}
      <section id="objetivos" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-purple-100 text-purple-800 px-4 py-2">
              <Target className="w-4 h-4 mr-2" />
              Objetivos Inteligentes
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Objetivos por Vendedor, Tienda,
              <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Zona y País
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Define y monitorea objetivos granulares con seguimiento en tiempo real y alertas automáticas de
              cumplimiento.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {objetivosCategories.map((categoria, index) => (
              <motion.div
                key={categoria.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-purple-50">
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-lg font-bold text-gray-900 mb-2">{categoria.category}</CardTitle>
                    <div className="relative">
                      <Progress value={categoria.progress} className="h-3 mb-2" />
                      <span className="text-2xl font-bold text-purple-600">{categoria.progress}%</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {categoria.metrics.map((metric, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <Star className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0" />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Seguimiento en Tiempo Real</h3>
            <p className="text-purple-100 mb-6">
              Monitorea el progreso de todos los objetivos con dashboards interactivos, alertas automáticas y reportes
              predictivos que te ayudan a tomar decisiones proactivas.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/20 rounded-lg p-4">
                <Activity className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm">Monitoreo 24/7</span>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <Bell className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm">Alertas Inteligentes</span>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <BarChart3 className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm">Análisis Predictivo</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Presupuestos y Proyecciones */}
      <section
        id="presupuestos"
        className="py-20 bg-gradient-to-br from-indigo-900 to-purple-900 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 animate-float"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-indigo-500/20 text-indigo-300 border-indigo-400/30 px-4 py-2">
              <FileText className="w-4 h-4 mr-2" />
              Presupuestos y Proyecciones
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Planificación Financiera
              <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Inteligente
              </span>
            </h2>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
              Crea presupuestos detallados y proyecciones de ventas con IA que aprende de patrones históricos y
              tendencias del mercado.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white text-2xl">Presupuestos Dinámicos</CardTitle>
                  <CardDescription className="text-indigo-200">
                    Presupuestos que se ajustan automáticamente según el desempeño real
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white">Q1 2024</span>
                      <span className="text-green-400 font-bold">$2.1M (105%)</span>
                    </div>
                    <Progress value={105} className="h-2" />

                    <div className="flex justify-between items-center">
                      <span className="text-white">Q2 2024</span>
                      <span className="text-blue-400 font-bold">$2.3M (92%)</span>
                    </div>
                    <Progress value={92} className="h-2" />

                    <div className="flex justify-between items-center">
                      <span className="text-white">Q3 2024</span>
                      <span className="text-yellow-400 font-bold">$2.5M (78%)</span>
                    </div>
                    <Progress value={78} className="h-2" />

                    <div className="flex justify-between items-center">
                      <span className="text-white">Q4 2024</span>
                      <span className="text-purple-400 font-bold">$2.8M (Proyectado)</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-6">
                <h3 className="text-xl font-bold text-white mb-4">Proyecciones con IA</h3>
                <ul className="space-y-3 text-indigo-200">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    Análisis de tendencias históricas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    Factores estacionales automáticos
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    Impacto de campañas de marketing
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    Variables económicas externas
                  </li>
                </ul>
              </Card>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-6">
                <h3 className="text-xl font-bold text-white mb-4">Escenarios Múltiples</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-indigo-200">Optimista</span>
                    <span className="text-green-400 font-bold">+25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-indigo-200">Realista</span>
                    <span className="text-blue-400 font-bold">+12%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-indigo-200">Conservador</span>
                    <span className="text-yellow-400 font-bold">+5%</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Analytics Avanzado */}
      <section id="analytics" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-teal-50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-green-100 text-green-800 px-4 py-2">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics Empresarial
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Inteligencia de Ventas
              <span className="block bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                en Tiempo Real
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dashboards interactivos con métricas avanzadas, análisis predictivo y insights accionables para optimizar
              tu estrategia comercial.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {analyticsCharts.map((chart, index) => (
              <motion.div
                key={chart.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-green-50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl font-bold text-gray-900">{chart.title}</CardTitle>
                      <Badge className="bg-green-100 text-green-800">{chart.type}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-32 bg-gradient-to-br from-green-100 to-teal-100 rounded-lg mb-4 flex items-center justify-center">
                      <BarChart3 className="w-16 h-16 text-green-600 opacity-50" />
                    </div>
                    <p className="text-gray-700 font-medium">{chart.insight}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <Card className="bg-gradient-to-br from-green-500 to-teal-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <PieChart className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Reportes Automáticos</h3>
                <p className="text-green-100">Generación y envío automático de reportes personalizados</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <LineChart className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Análisis Predictivo</h3>
                <p className="text-blue-100">IA que predice tendencias y oportunidades futuras</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <Activity className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Alertas Inteligentes</h3>
                <p className="text-purple-100">Notificaciones proactivas sobre métricas críticas</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Gestión de Territorios */}
      <section
        id="territorios"
        className="py-20 bg-gradient-to-br from-blue-900 to-indigo-900 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-indigo-900/10 animate-float"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-500/20 text-blue-300 border-blue-400/30 px-4 py-2">
              <Globe className="w-4 h-4 mr-2" />
              Gestión Territorial Global
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Territorios por Zona,
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                País e Internacional
              </span>
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Organiza y gestiona territorios de venta con mapas interactivos, asignación automática y análisis
              geográfico avanzado.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {territoriosData.map((territorio, index) => (
              <motion.div
                key={territorio.region}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl font-bold text-white">{territorio.region}</CardTitle>
                      <MapPin className="w-6 h-6 text-blue-400" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {territorio.paises.map((pais) => (
                        <Badge key={pais} className="bg-blue-500/20 text-blue-300 border-blue-400/30">
                          {pais}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-white">{territorio.vendedores}</div>
                        <div className="text-sm text-blue-200">Vendedores</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-400">{territorio.ventas}</div>
                        <div className="text-sm text-blue-200">Ventas</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-yellow-400">{territorio.crecimiento}</div>
                        <div className="text-sm text-blue-200">Crecimiento</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Card className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-blue-400/20 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Mapas Interactivos y Análisis Geográfico</h3>
                <p className="text-blue-100 mb-6">
                  Visualiza el desempeño de ventas en mapas interactivos, analiza la cobertura territorial y optimiza la
                  asignación de recursos por zona geográfica.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/30">Mapas de Calor</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-400/30">Análisis de Cobertura</Badge>
                  <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-400/30">Rutas Optimizadas</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-400/30">Potencial de Mercado</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Gestión por Productos */}
      <section id="productos" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-red-50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-orange-100 text-orange-800 px-4 py-2">
              <Package className="w-4 h-4 mr-2" />
              Gestión por Productos
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Control por Tipo de Producto
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                y Familia de Productos
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Analiza el desempeño de ventas por categorías, familias de productos, márgenes y rentabilidad con insights
              detallados.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {productFamilies.map((familia, index) => (
              <motion.div
                key={familia.familia}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-orange-50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl font-bold text-gray-900">{familia.familia}</CardTitle>
                      <div className="flex items-center">
                        {familia.tendencia === "up" ? (
                          <TrendingUp className="w-6 h-6 text-green-500" />
                        ) : (
                          <TrendingDown className="w-6 h-6 text-red-500" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{familia.productos}</div>
                        <div className="text-sm text-gray-600">Productos</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">{familia.ventas}</div>
                        <div className="text-sm text-gray-600">Ventas</div>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-1">{familia.margen}</div>
                      <div className="text-sm text-gray-600">Margen Promedio</div>
                      <Progress value={Number.parseInt(familia.margen)} className="mt-2" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <Package className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Análisis de Rentabilidad</h3>
                <p className="text-orange-100">Identifica los productos más rentables por familia y categoría</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <BarChart3 className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Cross-Selling</h3>
                <p className="text-blue-100">Identifica oportunidades de venta cruzada automáticamente</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500 to-teal-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Tendencias de Mercado</h3>
                <p className="text-green-100">Analiza tendencias y demanda por tipo de producto</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Proyecciones de Ventas */}
      <section
        id="proyecciones"
        className="py-20 bg-gradient-to-br from-purple-900 to-pink-900 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20 animate-float"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-purple-500/20 text-purple-300 border-purple-400/30 px-4 py-2">
              <LineChart className="w-4 h-4 mr-2" />
              Proyecciones Inteligentes
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Proyecciones de Ventas
              <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                con Inteligencia Artificial
              </span>
            </h2>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Proyecciones precisas basadas en machine learning que consideran patrones históricos, estacionalidad y
              variables externas del mercado.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white text-2xl">Modelos Predictivos Avanzados</CardTitle>
                  <CardDescription className="text-purple-200">
                    IA que aprende de tus datos para generar proyecciones precisas
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-purple-200">Precisión del Modelo</span>
                    <span className="text-green-400 font-bold">94.2%</span>
                  </div>
                  <Progress value={94} className="h-2" />

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-purple-200">Próximos 30 días</span>
                      <span className="text-white font-bold">$420K</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-200">Próximos 90 días</span>
                      <span className="text-white font-bold">$1.2M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-200">Próximos 12 meses</span>
                      <span className="text-white font-bold">$5.8M</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white text-xl">Factores Considerados</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-purple-200">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                      Patrones estacionales históricos
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                      Tendencias del mercado
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                      Campañas de marketing planificadas
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                      Variables económicas externas
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                      Comportamiento del pipeline
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white text-2xl">Dashboard de Proyecciones</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center mb-6">
                    <LineChart className="w-24 h-24 text-purple-400 opacity-50" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">↗ 23%</div>
                      <div className="text-sm text-purple-200">Crecimiento Proyectado</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">87%</div>
                      <div className="text-sm text-purple-200">Confianza del Modelo</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-400/20 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Alertas Predictivas Automáticas</h3>
                <p className="text-purple-100 mb-6">
                  Recibe notificaciones automáticas cuando las proyecciones indiquen desviaciones significativas o
                  oportunidades de crecimiento inesperadas.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-400/30">Alertas Tempranas</Badge>
                  <Badge className="bg-pink-500/20 text-pink-300 border-pink-400/30">Oportunidades</Badge>
                  <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-400/30">Riesgos</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/30">Recomendaciones</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Automatización */}
      <section id="automatizacion" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-orange-50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-yellow-100 text-yellow-800 px-4 py-2">
              <Zap className="w-4 h-4 mr-2" />
              Automatización Inteligente
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Automatiza tu Proceso
              <span className="block bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                de Ventas Completo
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Reduce tareas manuales y aumenta la eficiencia con automatización inteligente que aprende de tus procesos
              comerciales.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {automationFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-yellow-50">
                  <CardHeader>
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                        <Zap className="w-6 h-6" />
                      </div>
                      <div className="ml-4">
                        <CardTitle className="text-xl font-bold text-gray-900">{feature.title}</CardTitle>
                        <CardDescription className="text-gray-600">{feature.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-orange-600 mb-1">{feature.impact}</div>
                      <div className="text-sm text-gray-600">Mejora en eficiencia</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-3xl p-8 text-white text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Flujos de Trabajo Inteligentes</h3>
            <p className="text-yellow-100 mb-6">
              Crea flujos de trabajo personalizados que se ejecutan automáticamente basándose en triggers específicos y
              condiciones del negocio.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white/20 rounded-lg p-4">
                <Users className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm">Asignación de Leads</span>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <Bell className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm">Seguimiento Automático</span>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <FileText className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm">Generación de Propuestas</span>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <Award className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm">Cálculo de Comisiones</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Integraciones */}
      <section
        id="integraciones"
        className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/10 to-blue-900/10 animate-float"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-500/20 text-blue-300 border-blue-400/30 px-4 py-2">
              <Settings className="w-4 h-4 mr-2" />
              Integraciones Empresariales
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Conecta con tu
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Ecosistema Empresarial
              </span>
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Integración nativa con más de 200 sistemas empresariales para una gestión comercial unificada y sin
              fricciones.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrationCategories.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="h-full bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <CardHeader className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full mb-4 group-hover:scale-110 transition-transform">
                      <category.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-lg font-bold text-white">{category.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {category.systems.map((system) => (
                        <Badge key={system} className="bg-blue-500/20 text-blue-300 border-blue-400/30 mr-2 mb-2">
                          {system}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <Cloud className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">API Robusta</h3>
                <p className="text-blue-100">Conecta cualquier sistema con nuestra API RESTful completa</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <Lock className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Seguridad Empresarial</h3>
                <p className="text-purple-100">Encriptación end-to-end y cumplimiento de estándares</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500 to-teal-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <Headphones className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Soporte 24/7</h3>
                <p className="text-green-100">Equipo especializado en integraciones empresariales</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA Final */}
      <section
        id="cta"
        className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 animate-float"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Transforma tu Gestión
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Comercial Hoy
              </span>
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Únete a más de 10,000 empresas que ya optimizaron sus ventas con nuestro módulo de gestión comercial
              inteligente.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl text-lg font-semibold shadow-2xl hover:shadow-white/25 transition-all duration-300 hover:scale-105"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                Comenzar Prueba Gratuita
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold backdrop-blur-sm transition-all duration-300 hover:scale-105"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Agendar Demo
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="glass-effect p-6 rounded-2xl">
                <div className="text-3xl font-bold text-white mb-2">30 días</div>
                <div className="text-blue-200">Prueba gratuita</div>
              </div>
              <div className="glass-effect p-6 rounded-2xl">
                <div className="text-3xl font-bold text-white mb-2">24/7</div>
                <div className="text-blue-200">Soporte técnico</div>
              </div>
              <div className="glass-effect p-6 rounded-2xl">
                <div className="text-3xl font-bold text-white mb-2">99.9%</div>
                <div className="text-blue-200">Disponibilidad</div>
              </div>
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

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.8); }
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }

        @keyframes scale-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .animate-scale-pulse {
          animation: scale-pulse 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
