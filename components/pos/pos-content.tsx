"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CreditCard,
  Smartphone,
  Wifi,
  BarChart3,
  Users,
  Package,
  Clock,
  Shield,
  Zap,
  Globe,
  CheckCircle,
  Star,
  TrendingUp,
  Coffee,
  Utensils,
  Shirt,
  Bed,
  Fuel,
  Stethoscope,
  GraduationCap,
  Wrench,
  Play,
  Download,
  Phone,
  Calendar,
  DollarSign,
  BarChart,
  PieChart,
  LineChart,
  Sparkles,
  Rocket,
  Target,
} from "lucide-react"

// Advanced animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
      when: "beforeChildren",
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.8,
    rotateX: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

const cardHoverVariants = {
  rest: {
    scale: 1,
    y: 0,
    rotateY: 0,
    rotateX: 0,
    z: 0,
  },
  hover: {
    scale: 1.05,
    y: -10,
    rotateY: 5,
    rotateX: 5,
    z: 50,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
}

const textRevealVariants = {
  hidden: {
    opacity: 0,
    y: 100,
    skewY: 7,
  },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: {
      duration: 1,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

const industries = [
  {
    id: "retail",
    name: "Retail",
    icon: Shirt,
    color: "from-blue-500 via-blue-600 to-cyan-500",
    description: "Tiendas de ropa, calzado, accesorios y productos de consumo",
    features: [
      "Gestión de tallas y colores",
      "Control de temporadas",
      "Promociones y descuentos",
      "Programa de fidelización",
      "Inventario multi-sucursal",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Retail+POS",
    stats: { growth: "+35%", efficiency: "60%", satisfaction: "4.9/5" },
  },
  {
    id: "restaurants",
    name: "Restaurantes",
    icon: Utensils,
    color: "from-orange-500 via-red-500 to-pink-500",
    description: "Restaurantes, cafeterías, bares y servicios de comida",
    features: [
      "Gestión de mesas y comandas",
      "Modificadores de productos",
      "Control de cocina",
      "Propinas automáticas",
      "Delivery y take away",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Restaurant+POS",
    stats: { growth: "+42%", efficiency: "75%", satisfaction: "4.8/5" },
  },
  {
    id: "hotels",
    name: "Hoteles",
    icon: Bed,
    color: "from-purple-500 via-indigo-500 to-blue-500",
    description: "Hoteles, hostales y servicios de hospedaje",
    features: [
      "Integración con PMS",
      "Cargos a habitación",
      "Servicios adicionales",
      "Check-in/Check-out",
      "Gestión de huéspedes",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Hotel+POS",
    stats: { growth: "+28%", efficiency: "65%", satisfaction: "4.7/5" },
  },
  {
    id: "gas-stations",
    name: "Gasolineras",
    icon: Fuel,
    color: "from-green-500 via-emerald-500 to-teal-500",
    description: "Estaciones de servicio y tiendas de conveniencia",
    features: [
      "Control de surtidores",
      "Productos de conveniencia",
      "Pagos con tarjeta de crédito",
      "Control de turnos",
      "Reportes de combustible",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Gas+Station+POS",
    stats: { growth: "+31%", efficiency: "70%", satisfaction: "4.6/5" },
  },
  {
    id: "pharmacies",
    name: "Farmacias",
    icon: Stethoscope,
    color: "from-teal-500 via-cyan-500 to-blue-500",
    description: "Farmacias y establecimientos de salud",
    features: [
      "Control de medicamentos",
      "Recetas médicas",
      "Fechas de vencimiento",
      "Lotes y series",
      "Reportes sanitarios",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Pharmacy+POS",
    stats: { growth: "+25%", efficiency: "80%", satisfaction: "4.9/5" },
  },
  {
    id: "education",
    name: "Educación",
    icon: GraduationCap,
    color: "from-indigo-500 via-purple-500 to-pink-500",
    description: "Instituciones educativas y librerías",
    features: [
      "Gestión de estudiantes",
      "Pagos de mensualidades",
      "Productos educativos",
      "Descuentos estudiantiles",
      "Reportes académicos",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Education+POS",
    stats: { growth: "+38%", efficiency: "68%", satisfaction: "4.8/5" },
  },
  {
    id: "services",
    name: "Servicios",
    icon: Wrench,
    color: "from-yellow-500 via-orange-500 to-red-500",
    description: "Talleres, spa, salones de belleza y servicios",
    features: [
      "Agenda de citas",
      "Servicios por tiempo",
      "Gestión de técnicos",
      "Paquetes de servicios",
      "Historial de clientes",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Services+POS",
    stats: { growth: "+45%", efficiency: "72%", satisfaction: "4.7/5" },
  },
  {
    id: "cafes",
    name: "Cafeterías",
    icon: Coffee,
    color: "from-amber-500 via-yellow-500 to-orange-500",
    description: "Cafeterías, panaderías y establecimientos de bebidas",
    features: [
      "Menú personalizable",
      "Modificadores de bebidas",
      "Programa de lealtad",
      "Órdenes rápidas",
      "Control de stock diario",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Coffee+Shop+POS",
    stats: { growth: "+52%", efficiency: "78%", satisfaction: "4.9/5" },
  },
]

const features = [
  {
    icon: Smartphone,
    title: "Interfaz Táctil Intuitiva",
    description: "Diseño moderno y fácil de usar que reduce el tiempo de entrenamiento del personal.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Wifi,
    title: "Funciona Online y Offline",
    description: "Continúa operando sin conexión a internet y sincroniza automáticamente.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: CreditCard,
    title: "Múltiples Métodos de Pago",
    description: "Efectivo, tarjetas, transferencias, wallets digitales y criptomonedas.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: BarChart3,
    title: "Reportes en Tiempo Real",
    description: "Análisis de ventas, inventario y rendimiento instantáneo.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Shield,
    title: "Seguridad Avanzada",
    description: "Encriptación de datos y cumplimiento con estándares PCI DSS.",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Globe,
    title: "Multi-sucursal",
    description: "Gestiona múltiples ubicaciones desde una sola plataforma.",
    color: "from-teal-500 to-blue-500",
  },
]

const benefits = [
  {
    icon: TrendingUp,
    title: "Aumenta las Ventas",
    description: "Hasta 25% de incremento en ventas con nuestras herramientas de upselling.",
    stat: "+25%",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Clock,
    title: "Reduce Tiempos",
    description: "Procesa transacciones 60% más rápido que sistemas tradicionales.",
    stat: "60% más rápido",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    title: "Mejora la Experiencia",
    description: "95% de satisfacción del cliente con nuestro sistema POS.",
    stat: "95% satisfacción",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Package,
    title: "Control de Inventario",
    description: "Reduce pérdidas de inventario hasta en un 40%.",
    stat: "-40% pérdidas",
    color: "from-orange-500 to-red-500",
  },
]

const testimonials = [
  {
    name: "María González",
    business: "Boutique Fashion",
    industry: "Retail",
    quote:
      "El POS de Karpentter transformó completamente nuestra operación. Ahora podemos gestionar inventario en tiempo real y las ventas han aumentado un 30%.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=MG",
    savings: "₡2.5M",
    timeReduction: "40%",
  },
  {
    name: "Carlos Rodríguez",
    business: "Restaurante El Sabor",
    industry: "Restaurantes",
    quote:
      "La gestión de mesas y comandas es increíble. Nuestros meseros son más eficientes y los clientes están más satisfechos.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=CR",
    savings: "₡1.8M",
    timeReduction: "35%",
  },
  {
    name: "Ana Martínez",
    business: "Hotel Costa Azul",
    industry: "Hoteles",
    quote:
      "La integración con nuestro sistema hotelero es perfecta. Los huéspedes pueden cargar todo a su habitación sin problemas.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=AM",
    savings: "₡3.2M",
    timeReduction: "50%",
  },
]

// Floating particles component
function FloatingParticles() {
  return (
    <div className="floating-particles">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: 0,
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}

// Counter animation component
function AnimatedCounter({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView) {
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [inView, end, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export function PosContent() {
  const [selectedIndustry, setSelectedIndustry] = useState("retail")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const [isVisible, setIsVisible] = useState(false)

  // Auto scroll to top on component mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  // Mouse tracking for magnetic effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const selectedIndustryData = industries.find((industry) => industry.id === selectedIndustry)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <>
      <link rel="stylesheet" href="/styles/pos-advanced-animations.css" />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 pos-hero-background">
          <FloatingParticles />

          {/* Advanced Background Effects */}
          <motion.div className="absolute inset-0" style={{ y, opacity }}>
            <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
          </motion.div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              className="max-w-5xl mx-auto text-center"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-sm font-medium mb-8 pos-card-advanced"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
                POS de Nueva Generación con IA
                <Rocket className="w-4 h-4 ml-2 animate-bounce" />
              </motion.div>

              <motion.div variants={textRevealVariants} className="pos-text-reveal">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent leading-tight">
                  POS Avanzado para
                  <br />
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
                    Todas las Industrias
                  </span>
                </h1>
              </motion.div>

              <motion.p
                className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed"
                variants={itemVariants}
              >
                Sistema de punto de venta inteligente que se adapta perfectamente a tu negocio. Desde retail hasta
                restaurantes, hoteles y servicios especializados.
                <br />
                <span className="text-blue-600 font-semibold">Potenciado por Inteligencia Artificial</span>
              </motion.p>

              <motion.div className="flex flex-col sm:flex-row gap-6 justify-center mb-12" variants={itemVariants}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="pos-button-morph bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-pink-600 text-white px-10 py-6 text-lg font-semibold shadow-2xl"
                  >
                    <Play className="w-6 h-6 mr-3" />
                    Ver Demo en Vivo
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="px-10 py-6 text-lg font-semibold border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
                  >
                    <Download className="w-6 h-6 mr-3" />
                    Descargar Brochure
                  </Button>
                </motion.div>
              </motion.div>

              {/* Stats Section */}
              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
                variants={containerVariants}
              >
                {[
                  { label: "Empresas Activas", value: 5000, suffix: "+" },
                  { label: "Transacciones/Día", value: 250000, suffix: "+" },
                  { label: "Ahorro Promedio", value: 35, suffix: "%" },
                  { label: "Satisfacción", value: 4.9, suffix: "/5" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="text-center pos-card-advanced p-6"
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2 pos-stat-counter">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              className="text-center mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 text-sm font-medium mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <Target className="w-4 h-4 mr-2" />
                Soluciones Especializadas
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                Especializado para tu Industria
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Cada negocio es único. Nuestro POS se adapta a las necesidades específicas de tu industria con
                funcionalidades personalizadas y flujos de trabajo optimizados.
              </p>
            </motion.div>

            <Tabs value={selectedIndustry} onValueChange={setSelectedIndustry} className="w-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <TabsList className="grid grid-cols-4 lg:grid-cols-8 w-full mb-12 h-auto p-2 bg-gray-100/80 backdrop-blur-sm rounded-2xl">
                  {industries.map((industry, index) => {
                    const IconComponent = industry.icon
                    return (
                      <motion.div
                        key={industry.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <TabsTrigger
                          value={industry.id}
                          className="pos-industry-tab flex flex-col items-center p-6 data-[state=active]:bg-white data-[state=active]:shadow-lg"
                        >
                          <motion.div
                            className={`w-12 h-12 rounded-xl bg-gradient-to-r ${industry.color} flex items-center justify-center mb-3`}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                          >
                            <IconComponent className="w-6 h-6 text-white" />
                          </motion.div>
                          <span className="text-sm font-semibold">{industry.name}</span>
                        </TabsTrigger>
                      </motion.div>
                    )
                  })}
                </TabsList>
              </motion.div>

              <AnimatePresence mode="wait">
                {industries.map((industry) => (
                  <TabsContent key={industry.id} value={industry.id} className="mt-12">
                    <motion.div
                      className="grid lg:grid-cols-2 gap-16 items-center"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="space-y-8">
                        <motion.div
                          className="flex items-center gap-4"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div
                            className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${industry.color} flex items-center justify-center shadow-lg`}
                          >
                            <industry.icon className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-3xl font-bold text-gray-900">{industry.name}</h3>
                            <p className="text-gray-600 text-lg">{industry.description}</p>
                          </div>
                        </motion.div>

                        <motion.div
                          className="grid grid-cols-3 gap-6"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <div className="text-center p-4 bg-green-50 rounded-xl">
                            <div className="text-2xl font-bold text-green-600">{industry.stats.growth}</div>
                            <div className="text-sm text-green-700">Crecimiento</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 rounded-xl">
                            <div className="text-2xl font-bold text-blue-600">{industry.stats.efficiency}</div>
                            <div className="text-sm text-blue-700">Eficiencia</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 rounded-xl">
                            <div className="text-2xl font-bold text-purple-600">{industry.stats.satisfaction}</div>
                            <div className="text-sm text-purple-700">Satisfacción</div>
                          </div>
                        </motion.div>

                        <motion.div
                          className="space-y-4"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <h4 className="font-bold text-xl text-gray-900 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-yellow-500" />
                            Características Especializadas:
                          </h4>
                          <div className="grid gap-3">
                            {industry.features.map((feature, index) => (
                              <motion.div
                                key={index}
                                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                whileHover={{ x: 5 }}
                              >
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="font-medium">{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>

                        <motion.div
                          className="flex gap-4"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 }}
                        >
                          <Button
                            className={`pos-liquid-button bg-gradient-to-r ${industry.color} text-white px-8 py-3 font-semibold`}
                          >
                            Solicitar Demo
                          </Button>
                          <Button variant="outline" className="px-8 py-3 font-semibold">
                            Ver Casos de Éxito
                          </Button>
                        </motion.div>
                      </div>

                      <motion.div
                        className="relative"
                        initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                      >
                        <div
                          className={`absolute inset-0 bg-gradient-to-r ${industry.color} rounded-2xl blur-2xl opacity-30 animate-pulse`}
                        ></div>
                        <motion.div
                          className="relative z-10 pos-dashboard-preview"
                          whileHover={{ scale: 1.02, rotateY: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Image
                            src={industry.image || "/placeholder.svg"}
                            alt={`POS para ${industry.name}`}
                            width={600}
                            height={400}
                            className="rounded-2xl shadow-2xl"
                          />

                          {/* Overlay con información específica de la industria */}
                          <div className="absolute inset-0 bg-black/20 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="text-white text-center p-6">
                              <h4 className="text-xl font-bold mb-2">Sistema POS {industry.name}</h4>
                              <p className="text-sm opacity-90">Optimizado para {industry.description.toLowerCase()}</p>
                              <div className="mt-4 flex justify-center gap-2">
                                <Badge className="bg-white/20 text-white border-white/30">
                                  {industry.stats.growth} crecimiento
                                </Badge>
                                <Badge className="bg-white/20 text-white border-white/30">
                                  {industry.stats.efficiency} eficiencia
                                </Badge>
                              </div>
                            </div>
                          </div>

                          {/* Indicadores de características específicas */}
                          <div className="absolute top-4 right-4 flex flex-col gap-2">
                            {industry.features.slice(0, 3).map((feature, idx) => (
                              <div
                                key={idx}
                                className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-800 shadow-lg"
                              >
                                {feature}
                              </div>
                            ))}
                          </div>

                          {/* Icono de la industria en la esquina inferior izquierda */}
                          <div className="absolute bottom-4 left-4">
                            <div
                              className={`w-12 h-12 rounded-xl bg-gradient-to-r ${industry.color} flex items-center justify-center shadow-lg`}
                            >
                              <industry.icon className="w-6 h-6 text-white" />
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </TabsContent>
                ))}
              </AnimatePresence>
            </Tabs>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(255,154,158,0.1),transparent_50%)]"></div>
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              className="text-center mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 text-sm font-medium mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <Zap className="w-4 h-4 mr-2" />
                Tecnología Avanzada
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                Características de Vanguardia
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Tecnología de última generación que impulsa tu negocio hacia el futuro digital.
              </p>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {features.map((feature, index) => (
                <motion.div key={index} variants={itemVariants} className="group" whileHover="hover" initial="rest">
                  <motion.div variants={cardHoverVariants} className="pos-card-advanced h-full p-8">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                    <motion.div
                      className="mt-6 w-full h-1 bg-gray-200 rounded-full overflow-hidden"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ delay: index * 0.2, duration: 1 }}
                    >
                      <motion.div
                        className={`h-full bg-gradient-to-r ${feature.color} rounded-full`}
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ delay: index * 0.2 + 0.5, duration: 1 }}
                      />
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              className="text-center mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Resultados Comprobados
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Impacto Medible en tu Negocio</h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                Nuestros clientes experimentan mejoras significativas desde el primer día de implementación.
              </p>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {benefits.map((benefit, index) => (
                <motion.div key={index} variants={itemVariants} className="text-center group">
                  <motion.div
                    className={`w-20 h-20 bg-gradient-to-r ${benefit.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl`}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <benefit.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  <motion.div
                    className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text mb-4"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.2, type: "spring", stiffness: 200 }}
                  >
                    {benefit.stat}
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-blue-100 leading-relaxed">{benefit.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 text-sm font-medium mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <Star className="w-4 h-4 mr-2" />
                Testimonios Reales
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                Lo que Dicen Nuestros Clientes
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Historias reales de éxito de empresas que transformaron su operación con nuestro POS avanzado.
              </p>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div key={index} variants={itemVariants} className="pos-testimonial-3d">
                  <Card className="pos-card-advanced h-full p-8">
                    <div className="card-content">
                      <CardHeader className="p-0 mb-6">
                        <div className="flex items-center gap-4 mb-4">
                          <motion.div whileHover={{ scale: 1.1, rotate: 5 }} transition={{ duration: 0.3 }}>
                            <Image
                              src={testimonial.image || "/placeholder.svg"}
                              alt={testimonial.name}
                              width={60}
                              height={60}
                              className="rounded-full shadow-lg"
                            />
                          </motion.div>
                          <div>
                            <h4 className="font-bold text-lg">{testimonial.name}</h4>
                            <p className="text-sm text-gray-600">{testimonial.business}</p>
                            <Badge variant="secondary" className="text-xs mt-1">
                              {testimonial.industry}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ delay: i * 0.1, type: "spring" }}
                            >
                              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                            </motion.div>
                          ))}
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="text-center p-3 bg-green-50 rounded-lg">
                            <div className="text-lg font-bold text-green-600">{testimonial.savings}</div>
                            <div className="text-xs text-green-700">Ahorro Anual</div>
                          </div>
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">{testimonial.timeReduction}</div>
                            <div className="text-xs text-blue-700">Menos Tiempo</div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-0">
                        <blockquote className="text-gray-600 italic leading-relaxed">"{testimonial.quote}"</blockquote>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Analytics Dashboard Preview */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-800 text-sm font-medium mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Análisis Inteligente
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-purple-800 bg-clip-text text-transparent">
                Dashboard de Análisis Avanzado
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Toma decisiones informadas con nuestros reportes y análisis en tiempo real potenciados por IA.
              </p>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                {
                  title: "Ventas Hoy",
                  value: "₡1,234,567",
                  change: "+20.1%",
                  icon: DollarSign,
                  color: "from-green-500 to-emerald-500",
                },
                {
                  title: "Transacciones",
                  value: "+2,350",
                  change: "+180.1%",
                  icon: BarChart,
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  title: "Productos Vendidos",
                  value: "+12,234",
                  change: "+19%",
                  icon: Package,
                  color: "from-purple-500 to-pink-500",
                },
                {
                  title: "Clientes Activos",
                  value: "+573",
                  change: "+201",
                  icon: Users,
                  color: "from-orange-500 to-red-500",
                },
              ].map((stat, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="pos-card-advanced overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      <motion.div
                        className={`h-8 w-8 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <stat.icon className="h-4 w-4 text-white" />
                      </motion.div>
                    </CardHeader>
                    <CardContent>
                      <motion.div
                        className="text-2xl font-bold"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: index * 0.1, type: "spring" }}
                      >
                        {stat.value}
                      </motion.div>
                      <p className="text-xs text-muted-foreground">{stat.change} desde ayer</p>
                      <div className="mt-3 pos-progress-advanced">
                        <motion.div
                          className={`pos-progress-fill bg-gradient-to-r ${stat.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.random() * 40 + 60}%` }}
                          transition={{ delay: index * 0.2, duration: 1 }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="pos-dashboard-preview p-8"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="grid md:grid-cols-3 gap-8">
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-blue-600" />
                    Ventas por Categoría
                  </h3>
                  {[
                    { name: "Electrónicos", percentage: 45, color: "blue" },
                    { name: "Ropa", percentage: 30, color: "green" },
                    { name: "Accesorios", percentage: 25, color: "purple" },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="space-y-2"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-sm font-bold">{item.percentage}%</span>
                      </div>
                      <div className="pos-progress-advanced">
                        <motion.div
                          className={`pos-progress-fill bg-${item.color}-600`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percentage}%` }}
                          transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <LineChart className="w-5 h-5 text-green-600" />
                    Tendencias Inteligentes
                  </h3>
                  <div className="space-y-4 text-sm text-gray-600">
                    {[
                      "• Pico de ventas: 2:00 PM - 4:00 PM",
                      "• Mejor día: Viernes (+23%)",
                      "• Producto estrella: iPhone 15",
                      "• Método preferido: Tarjeta (67%)",
                      "• Predicción IA: +15% próxima semana",
                    ].map((item, index) => (
                      <motion.p
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="hover:text-blue-600 transition-colors cursor-pointer"
                      >
                        {item}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    M��tricas Clave
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: "Ticket Promedio", value: "₡45,230", trend: "+12%" },
                      { label: "Tiempo/Transacción", value: "1.2 min", trend: "-25%" },
                      { label: "Satisfacción Cliente", value: "4.8/5", trend: "+5%" },
                      { label: "Rotación Inventario", value: "12.5x", trend: "+18%" },
                    ].map((metric, index) => (
                      <motion.div
                        key={index}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 + index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <span className="text-sm font-medium">{metric.label}</span>
                        <div className="text-right">
                          <div className="font-bold">{metric.value}</div>
                          <div className="text-xs text-green-600">{metric.trend}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-8"
                whileHover={{ scale: 1.05 }}
              >
                <Rocket className="w-4 h-4 mr-2" />
                Únete a la Revolución Digital
              </motion.div>

              <motion.h2
                className="text-4xl md:text-5xl font-bold mb-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                ¿Listo para Revolucionar tu Punto de Venta?
              </motion.h2>

              <motion.p
                className="text-xl mb-10 text-blue-100 leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Únete a más de 5,000 empresas que ya transformaron su operación con nuestro POS avanzado.
                <br />
                <span className="font-semibold">Implementación gratuita y soporte 24/7 incluido.</span>
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="pos-liquid-button bg-white text-blue-600 hover:bg-gray-100 px-10 py-6 text-lg font-semibold shadow-2xl"
                  >
                    <Calendar className="w-6 h-6 mr-3" />
                    Agendar Demo Personalizada
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 px-10 py-6 text-lg font-semibold backdrop-blur-sm"
                  >
                    <Phone className="w-6 h-6 mr-3" />
                    Hablar con un Experto
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                className="grid md:grid-cols-3 gap-8 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                {[
                  { icon: CheckCircle, text: "Demo gratuita de 30 días" },
                  { icon: CheckCircle, text: "Configuración incluida" },
                  { icon: CheckCircle, text: "Soporte 24/7" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center justify-center gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <item.icon className="w-5 h-5 text-green-300" />
                    <span className="font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}
