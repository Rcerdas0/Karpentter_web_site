"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Package,
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Zap,
  Shield,
  Globe,
  Database,
  RefreshCw,
  CheckCircle,
  Clock,
  Users,
  Settings,
  ArrowRight,
  Scan,
  Truck,
  PieChart,
  LineChart,
  Target,
  FileText,
  Bell,
  Calendar,
  MapPin,
  DollarSign,
  BarChart,
  Activity,
} from "lucide-react"

// Estilos CSS personalizados para animaciones avanzadas
const customStyles = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-10px) rotate(1deg); }
    66% { transform: translateY(5px) rotate(-1deg); }
  }

  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
    50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
  }

  @keyframes slide-in-left {
    0% { transform: translateX(-100px); opacity: 0; }
    100% { transform: translateX(0); opacity: 1; }
  }

  @keyframes slide-in-right {
    0% { transform: translateX(100px); opacity: 0; }
    100% { transform: translateX(0); opacity: 1; }
  }

  @keyframes bounce-in {
    0% { transform: scale(0.3); opacity: 0; }
    50% { transform: scale(1.05); }
    70% { transform: scale(0.9); }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes gradient-shift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  @keyframes rotate-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @keyframes scale-pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }

  .float { animation: float 6s ease-in-out infinite; }
  .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
  .slide-in-left { animation: slide-in-left 0.8s ease-out; }
  .slide-in-right { animation: slide-in-right 0.8s ease-out; }
  .bounce-in { animation: bounce-in 0.6s ease-out; }
  .gradient-shift { 
    background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #f5576c);
    background-size: 400% 400%;
    animation: gradient-shift 4s ease infinite;
  }
  .rotate-slow { animation: rotate-slow 20s linear infinite; }
  .scale-pulse { animation: scale-pulse 2s ease-in-out infinite; }

  .hover-lift {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .hover-lift:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }

  .glass-effect {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .text-gradient {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .parallax-bg {
    background-attachment: fixed;
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
  }
`

const railSections = [
  { id: "hero", label: "Inicio", icon: Package },
  { id: "features", label: "Características", icon: Settings },
  { id: "benefits", label: "Beneficios", icon: TrendingUp },
  { id: "analytics", label: "Análisis", icon: BarChart3 },
  { id: "automation", label: "Automatización", icon: Zap },
  { id: "integrations", label: "Integraciones", icon: Globe },
  { id: "contact", label: "Contacto", icon: Users },
]

export default function GestionInventarios() {
  const [activeSection, setActiveSection] = useState("hero")
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, 100])
  const y2 = useTransform(scrollY, [0, 300], [0, -100])

  // Forzar scroll al inicio en todas las pantallas
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      // Detectar sección activa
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
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <style jsx>{customStyles}</style>

      <div className="flex flex-col min-h-screen bg-gray-50">
        {/* Riel de navegación lateral */}
        <nav className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
          <div className="glass-effect rounded-2xl p-2 flex flex-col space-y-2">
            {railSections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`group relative p-3 rounded-xl transition-all duration-300 ${
                    activeSection === section.id
                      ? "bg-blue-600 text-white scale-110"
                      : "text-gray-600 hover:bg-white/20 hover:text-blue-600"
                  }`}
                  title={section.label}
                >
                  <Icon className="w-5 h-5" />
                  <span className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                    {section.label}
                  </span>
                </button>
              )
            })}
          </div>
        </nav>

        {/* Hero Section */}
        <section
          id="hero"
          className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
        >
          {/* Elementos de fondo animados */}
          <motion.div
            style={{ y: y1 }}
            className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
          />
          <motion.div
            style={{ y: y2 }}
            className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          />

          {/* Patrón de fondo */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 25px 25px, white 2px, transparent 0)`,
                backgroundSize: "50px 50px",
              }}
            />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8"
                >
                  <Package className="w-6 h-6 text-blue-400" />
                  <span className="text-white font-medium">Gestión de Inventarios Inteligente</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                >
                  Control Total de
                  <span className="block text-gradient">Inventarios</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed"
                >
                  Optimice su gestión de inventarios con tecnología avanzada, análisis predictivo y automatización
                  inteligente para maximizar la eficiencia operativa
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <Button className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                    Solicitar Demo
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg font-semibold rounded-full"
                  >
                    Ver Características
                  </Button>
                </motion.div>
              </motion.div>

              {/* Métricas flotantes */}
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
              >
                {[
                  { icon: TrendingUp, label: "Reducción de Costos", value: "35%", color: "text-green-400" },
                  { icon: Clock, label: "Tiempo Ahorrado", value: "60%", color: "text-blue-400" },
                  { icon: CheckCircle, label: "Precisión", value: "99.8%", color: "text-purple-400" },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 1.2 + index * 0.2 }}
                    className="glass-effect rounded-2xl p-6 text-center hover-lift"
                  >
                    <metric.icon className={`w-8 h-8 ${metric.color} mx-auto mb-3`} />
                    <div className={`text-3xl font-bold ${metric.color} mb-2`}>{metric.value}</div>
                    <div className="text-white/80">{metric.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Características Principales */}
        <section id="features" className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Características Avanzadas</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Descubra las funcionalidades que transformarán su gestión de inventarios
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Scan,
                  title: "Código de Barras y QR",
                  description:
                    "Escaneo automático para entrada y salida de productos con tecnología de reconocimiento avanzado",
                  color: "from-blue-500 to-cyan-500",
                  features: ["Escaneo masivo", "Códigos personalizados", "Integración móvil"],
                },
                {
                  icon: BarChart3,
                  title: "Análisis Predictivo",
                  description: "Algoritmos de IA para predecir demanda y optimizar niveles de stock automáticamente",
                  color: "from-purple-500 to-pink-500",
                  features: ["Predicción de demanda", "Alertas inteligentes", "Optimización automática"],
                },
                {
                  icon: Truck,
                  title: "Gestión de Proveedores",
                  description: "Control completo de proveedores, órdenes de compra y tiempos de entrega",
                  color: "from-green-500 to-emerald-500",
                  features: ["Evaluación de proveedores", "Órdenes automáticas", "Seguimiento de entregas"],
                },
                {
                  icon: MapPin,
                  title: "Multi-Ubicación",
                  description: "Gestione inventarios en múltiples almacenes, sucursales y ubicaciones",
                  color: "from-orange-500 to-red-500",
                  features: ["Transferencias automáticas", "Control por ubicación", "Sincronización en tiempo real"],
                },
                {
                  icon: AlertTriangle,
                  title: "Alertas Inteligentes",
                  description: "Notificaciones automáticas para stock mínimo, vencimientos y anomalías",
                  color: "from-yellow-500 to-orange-500",
                  features: ["Stock mínimo", "Fechas de vencimiento", "Movimientos anómalos"],
                },
                {
                  icon: LineChart,
                  title: "Reportes Avanzados",
                  description: "Dashboards interactivos con métricas clave y análisis de rendimiento",
                  color: "from-indigo-500 to-purple-500",
                  features: ["Dashboards personalizables", "Exportación automática", "Análisis de tendencias"],
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <Card className="h-full hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                    <CardContent className="p-8">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                        {feature.title}
                      </h3>

                      <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>

                      <div className="space-y-2">
                        {feature.features.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-600">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Beneficios Empresariales */}
        <section id="benefits" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Beneficios Empresariales</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transforme su operación con resultados medibles y mejoras inmediatas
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
                    icon: DollarSign,
                    title: "Reducción de Costos Operativos",
                    description:
                      "Minimice pérdidas por obsolescencia, optimice compras y reduzca costos de almacenamiento hasta un 35%",
                    stats: "35% menos costos",
                  },
                  {
                    icon: TrendingUp,
                    title: "Mejora en la Rotación",
                    description:
                      "Acelere la rotación de inventarios con análisis predictivo y gestión inteligente de stock",
                    stats: "45% más rotación",
                  },
                  {
                    icon: Shield,
                    title: "Control de Calidad",
                    description:
                      "Trazabilidad completa desde la entrada hasta la salida, garantizando calidad y cumplimiento",
                    stats: "99.8% precisión",
                  },
                  {
                    icon: Zap,
                    title: "Automatización Completa",
                    description: "Procesos automatizados que eliminan errores humanos y aceleran operaciones diarias",
                    stats: "60% tiempo ahorrado",
                  },
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <benefit.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{benefit.title}</h3>
                        <Badge variant="secondary" className="bg-green-100 text-green-700">
                          {benefit.stats}
                        </Badge>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 animate-pulse"></div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Métricas de Rendimiento</h3>

                  <div className="space-y-6">
                    {[
                      { label: "Reducción de Stock Muerto", value: 85, color: "bg-green-500" },
                      { label: "Mejora en Precisión", value: 95, color: "bg-blue-500" },
                      { label: "Optimización de Espacio", value: 70, color: "bg-purple-500" },
                      { label: "Satisfacción del Cliente", value: 92, color: "bg-orange-500" },
                    ].map((metric, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                          <span className="text-sm font-bold text-gray-900">{metric.value}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${metric.value}%` }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className={`h-2 rounded-full ${metric.color}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Análisis y Reportes */}
        <section id="analytics" className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Análisis Inteligente</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Tome decisiones basadas en datos con nuestros dashboards avanzados y análisis predictivo
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-blue-900 to-purple-900 rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>

                  <h3 className="text-2xl font-bold mb-6">Dashboard en Tiempo Real</h3>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[
                      { label: "Productos Activos", value: "2,847", icon: Package },
                      { label: "Valor Total", value: "$1.2M", icon: DollarSign },
                      { label: "Movimientos Hoy", value: "156", icon: Activity },
                      { label: "Alertas Activas", value: "3", icon: Bell },
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
                      >
                        <stat.icon className="w-6 h-6 text-blue-300 mb-2" />
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-sm text-blue-200">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Productos Más Vendidos</h4>
                    {[
                      { name: "Producto A", sales: 85 },
                      { name: "Producto B", sales: 72 },
                      { name: "Producto C", sales: 68 },
                    ].map((product, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm">{product.name}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-white/20 rounded-full h-2">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${product.sales}%` }}
                              transition={{ duration: 1, delay: index * 0.2 }}
                              viewport={{ once: true }}
                              className="h-2 bg-blue-400 rounded-full"
                            />
                          </div>
                          <span className="text-sm">{product.sales}%</span>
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
                className="space-y-8"
              >
                {[
                  {
                    icon: PieChart,
                    title: "Análisis de Categorías",
                    description:
                      "Visualice el rendimiento por categorías de productos con gráficos interactivos y métricas detalladas",
                  },
                  {
                    icon: TrendingUp,
                    title: "Predicción de Demanda",
                    description:
                      "Algoritmos de machine learning analizan patrones históricos para predecir demanda futura",
                  },
                  {
                    icon: Target,
                    title: "Optimización de Stock",
                    description:
                      "Recomendaciones automáticas para niveles óptimos de inventario basadas en rotación y demanda",
                  },
                  {
                    icon: BarChart,
                    title: "Reportes Personalizados",
                    description:
                      "Cree reportes específicos para su negocio con filtros avanzados y exportación automática",
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Automatización */}
        <section
          id="automation"
          className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)`,
                backgroundSize: "20px 20px",
                animation: "gradient-shift 20s linear infinite",
              }}
            />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Automatización Inteligente</h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                Elimine tareas manuales y errores humanos con nuestros flujos de trabajo automatizados
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: RefreshCw,
                  title: "Reabastecimiento Automático",
                  description:
                    "El sistema genera órdenes de compra automáticamente cuando el stock alcanza niveles mínimos",
                  features: [
                    "Puntos de reorden dinámicos",
                    "Cálculo de cantidades óptimas",
                    "Integración con proveedores",
                  ],
                },
                {
                  icon: Bell,
                  title: "Alertas Inteligentes",
                  description: "Notificaciones proactivas para eventos críticos y oportunidades de optimización",
                  features: ["Stock bajo", "Productos vencidos", "Movimientos anómalos"],
                },
                {
                  icon: Scan,
                  title: "Entrada/Salida Automática",
                  description: "Registro automático de movimientos mediante códigos de barras y tecnología RFID",

                  features: ["Escaneo masivo", "Validación automática", "Actualización en tiempo real"],
                },
                {
                  icon: FileText,
                  title: "Documentación Automática",
                  description: "Generación automática de reportes, facturas y documentos de cumplimiento",
                  features: ["Reportes programados", "Documentos legales", "Auditorías automáticas"],
                },
                {
                  icon: Calendar,
                  title: "Programación Inteligente",
                  description: "Planificación automática de inventarios basada en estacionalidad y tendencias",
                  features: ["Análisis estacional", "Planificación de promociones", "Optimización de espacio"],
                },
                {
                  icon: Database,
                  title: "Sincronización Continua",
                  description: "Integración en tiempo real con sistemas ERP, CRM y plataformas de e-commerce",
                  features: ["Sincronización bidireccional", "APIs robustas", "Actualizaciones instantáneas"],
                },
              ].map((automation, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 h-full">
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <automation.icon className="w-8 h-8 text-white" />
                      </div>

                      <h3 className="text-xl font-bold text-white mb-4">{automation.title}</h3>
                      <p className="text-blue-100 mb-6 leading-relaxed">{automation.description}</p>

                      <div className="space-y-2">
                        {automation.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-sm text-blue-100">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Integraciones */}
        <section id="integrations" className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Integraciones Seamless</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Conecte su sistema de inventarios con todas las herramientas que ya utiliza
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                {
                  category: "Sistemas ERP",
                  icon: Database,
                  color: "from-blue-500 to-cyan-500",
                  integrations: ["SAP", "Oracle", "Microsoft Dynamics", "NetSuite", "Odoo"],
                },
                {
                  category: "E-commerce",
                  icon: Globe,
                  color: "from-green-500 to-emerald-500",
                  integrations: ["Shopify", "WooCommerce", "Magento", "Amazon", "MercadoLibre"],
                },
                {
                  category: "Contabilidad",
                  icon: BarChart3,
                  color: "from-purple-500 to-pink-500",
                  integrations: ["QuickBooks", "Xero", "Sage", "FreshBooks", "Karpentter Finance"],
                },
              ].map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="h-full hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                    <CardContent className="p-8 text-center">
                      <div
                        className={`w-20 h-20 mx-auto rounded-3xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <category.icon className="w-10 h-10 text-white" />
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-6">{category.category}</h3>

                      <div className="space-y-3">
                        {category.integrations.map((integration, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-center justify-center gap-2 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="font-medium text-gray-700">{integration}</span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-16 text-center"
            >
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">¿No encuentra su integración?</h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Nuestro equipo de desarrollo puede crear integraciones personalizadas para sus sistemas específicos
                </p>
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full">
                  Solicitar Integración Personalizada
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Final */}
        <section
          id="contact"
          className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 25px 25px, white 2px, transparent 0)`,
                backgroundSize: "50px 50px",
              }}
            />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-4xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Transforme su Gestión de Inventarios Hoy</h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Únase a más de 1,000 empresas que ya optimizaron sus operaciones con nuestro sistema de inventarios
                inteligente
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  Solicitar Demo Gratuito
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg font-semibold rounded-full"
                >
                  Hablar con un Experto
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { icon: Users, title: "Soporte 24/7", description: "Equipo especializado disponible siempre" },
                  {
                    icon: Shield,
                    title: "Implementación Garantizada",
                    description: "Configuración completa en 30 días",
                  },
                  { icon: TrendingUp, title: "ROI Comprobado", description: "Retorno de inversión en 6 meses" },
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <benefit.icon className="w-12 h-12 text-blue-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                    <p className="text-blue-100">{benefit.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}
