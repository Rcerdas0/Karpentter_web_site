"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Target,
  Clock,
  Users,
  FileText,
  CheckSquare,
  TrendingUp,
  Shield,
  Briefcase,
  BarChart,
  Zap,
  MessageCircle,
  Layers,
  ArrowRight,
  PieChart,
  Settings,
  Database,
  Code,
  LineChart,
  Rocket,
  Puzzle,
  Phone,
  Mail,
  MapPin,
  Star,
  Award,
  Workflow,
  GitBranch,
  Timer,
  Activity,
} from "lucide-react"

// Navigation rail sections
const railSections = [
  { id: "hero", label: "Inicio", icon: Target },
  { id: "features", label: "Características", icon: Settings },
  { id: "benefits", label: "Beneficios", icon: Award },
  { id: "methodology", label: "Metodologías", icon: Workflow },
  { id: "analytics", label: "Análisis", icon: BarChart },
  { id: "integrations", label: "Integraciones", icon: Puzzle },
  { id: "cta", label: "Contacto", icon: Phone },
]

export default function GestionProyectos() {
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
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                    : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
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
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            style={{ y: y1 }}
            className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"
          />
          <motion.div
            style={{ y: y2 }}
            className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"
          />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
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
            className="absolute top-3/4 right-1/4 w-12 h-12 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full"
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
                <Rocket className="w-5 h-5 mr-2 text-blue-300" />
                <span className="text-sm font-medium">Gestión de Proyectos Avanzada</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                Proyectos que
              </span>
              <br />
              <span className="text-white">Transforman Empresas</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed"
            >
              Gestione proyectos de cualquier complejidad con metodologías ágiles, control financiero integrado y
              análisis predictivo en tiempo real
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 group">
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
                { label: "Proyectos Gestionados", value: "10,000+", icon: Target },
                { label: "Tiempo Ahorrado", value: "40%", icon: Clock },
                { label: "Satisfacción Cliente", value: "98%", icon: Star },
              ].map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <metric.icon className="w-8 h-8 text-blue-300 mb-3 mx-auto" />
                  <div className="text-3xl font-bold mb-2">{metric.value}</div>
                  <div className="text-blue-100 text-sm">{metric.label}</div>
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
      <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
              Características Avanzadas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Herramientas profesionales para la gestión integral de proyectos empresariales
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Gestión Multi-Proyecto",
                description: "Administre múltiples proyectos simultáneamente con metodologías PMBOK y PRINCE2",
                icon: Layers,
                color: "from-blue-500 to-cyan-500",
                features: ["Tableros Kanban", "Diagramas de Gantt", "Metodologías Ágiles"],
              },
              {
                title: "Seguimiento en Tiempo Real",
                description: "Monitoree el progreso y rendimiento con dashboards interactivos",
                icon: Activity,
                color: "from-purple-500 to-pink-500",
                features: ["KPIs Personalizables", "Alertas Automáticas", "Reportes en Vivo"],
              },
              {
                title: "Gestión de Recursos",
                description: "Optimice la asignación de recursos humanos y materiales",
                icon: Users,
                color: "from-green-500 to-teal-500",
                features: ["Carga de Trabajo", "Disponibilidad", "Eficiencia"],
              },
              {
                title: "Control Financiero",
                description: "Integración completa con sistemas contables y presupuestarios",
                icon: PieChart,
                color: "from-orange-500 to-red-500",
                features: ["Presupuestos", "Costos Reales", "ROI Análisis"],
              },
              {
                title: "Flujos de Aprobación",
                description: "Procesos automatizados para decisiones y aprobaciones",
                icon: CheckSquare,
                color: "from-indigo-500 to-purple-500",
                features: ["Workflows", "Notificaciones", "Auditoría"],
              },
              {
                title: "Análisis Predictivo",
                description: "IA y machine learning para predicciones y optimización",
                icon: TrendingUp,
                color: "from-cyan-500 to-blue-500",
                features: ["Predicciones", "Riesgos", "Oportunidades"],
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
                  <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>

                  {/* Features list */}
                  <ul className="space-y-2">
                    {feature.features.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-500">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Beneficios Empresariales</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transforme su organización con resultados medibles y sostenibles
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
                  title: "Eficiencia Operativa",
                  description: "Reduzca tiempos de entrega hasta un 40% con automatización inteligente",
                  icon: Zap,
                  metric: "+40%",
                },
                {
                  title: "Control Financiero",
                  description: "Visibilidad completa de costos y presupuestos en tiempo real",
                  icon: BarChart,
                  metric: "100%",
                },
                {
                  title: "Colaboración Mejorada",
                  description: "Equipos más productivos con herramientas de comunicación integradas",
                  icon: MessageCircle,
                  metric: "+60%",
                },
                {
                  title: "Cumplimiento Normativo",
                  description: "Asegure el cumplimiento de estándares internacionales",
                  icon: Shield,
                  metric: "ISO",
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
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{benefit.title}</h3>
                      <span className="text-2xl font-bold text-blue-600">{benefit.metric}</span>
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
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900">Resultados Comprobados</h3>
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { label: "Proyectos Exitosos", value: "95%", icon: Target },
                      { label: "Tiempo Ahorrado", value: "40%", icon: Clock },
                      { label: "ROI Promedio", value: "300%", icon: TrendingUp },
                      { label: "Satisfacción", value: "98%", icon: Star },
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                        viewport={{ once: true }}
                        className="text-center p-4 bg-white/80 rounded-xl backdrop-blur-sm"
                      >
                        <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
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

      {/* Methodology Section */}
      <section
        id="methodology"
        className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden"
      >
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Metodologías Soportadas
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Adaptamos las mejores prácticas de la industria a sus necesidades específicas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "PMBOK",
                description: "Project Management Body of Knowledge",
                icon: Briefcase,
                features: ["Gestión de Alcance", "Control de Tiempo", "Gestión de Riesgos"],
              },
              {
                name: "PRINCE2",
                description: "Projects IN Controlled Environments",
                icon: Shield,
                features: ["Enfoque por Productos", "Gestión por Etapas", "Roles Definidos"],
              },
              {
                name: "Agile/Scrum",
                description: "Metodologías Ágiles",
                icon: Zap,
                features: ["Sprints", "Daily Standups", "Retrospectivas"],
              },
              {
                name: "Kanban",
                description: "Flujo Visual de Trabajo",
                icon: GitBranch,
                features: ["Tableros Visuales", "WIP Limits", "Flujo Continuo"],
              },
            ].map((methodology, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group"
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-500 h-full">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <methodology.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-2">{methodology.name}</h3>
                  <p className="text-blue-100 mb-4 text-sm">{methodology.description}</p>

                  <ul className="space-y-2">
                    {methodology.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-blue-200">
                        <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Análisis y Reportes Avanzados</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tome decisiones basadas en datos con nuestras herramientas de Business Intelligence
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
                  title: "Dashboards Personalizables",
                  description: "Visualice KPIs y métricas clave en tiempo real con gráficos interactivos",
                  icon: BarChart,
                },
                {
                  title: "Análisis Predictivo",
                  description: "IA que predice riesgos, retrasos y oportunidades de optimización",
                  icon: TrendingUp,
                },
                {
                  title: "Reportes Automatizados",
                  description: "Genere informes detallados automáticamente para stakeholders",
                  icon: FileText,
                },
                {
                  title: "Análisis de Rentabilidad",
                  description: "Evalúe el ROI y rentabilidad por proyecto, cliente o departamento",
                  icon: PieChart,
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
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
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
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900">Dashboard en Tiempo Real</h3>

                  {/* Mock dashboard elements */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Proyectos Activos</span>
                          <Target className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">24</div>
                        <div className="text-xs text-green-600">+12% vs mes anterior</div>
                      </div>
                      <div className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Eficiencia</span>
                          <Activity className="w-4 h-4 text-purple-600" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">94%</div>
                        <div className="text-xs text-green-600">+5% vs mes anterior</div>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-gray-600">Progreso General</span>
                        <Timer className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "78%" }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          viewport={{ once: true }}
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                        ></motion.div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">78% completado</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section id="integrations" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
              Integraciones Empresariales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conecte con sus herramientas existentes para un ecosistema unificado
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: "Sistemas Financieros",
                integrations: ["SAP", "Oracle ERP", "QuickBooks", "Karpentter Finanzas"],
                icon: BarChart,
                color: "from-green-500 to-emerald-500",
              },
              {
                category: "Recursos Humanos",
                integrations: ["Workday", "BambooHR", "ADP", "Karpentter RRHH"],
                icon: Users,
                color: "from-blue-500 to-cyan-500",
              },
              {
                category: "Comunicación",
                integrations: ["Slack", "Microsoft Teams", "Zoom", "Email"],
                icon: MessageCircle,
                color: "from-purple-500 to-pink-500",
              },
              {
                category: "Almacenamiento",
                integrations: ["Google Drive", "OneDrive", "Dropbox", "SharePoint"],
                icon: Database,
                color: "from-orange-500 to-red-500",
              },
              {
                category: "Desarrollo",
                integrations: ["GitHub", "GitLab", "Jira", "Azure DevOps"],
                icon: Code,
                color: "from-indigo-500 to-purple-500",
              },
              {
                category: "Business Intelligence",
                integrations: ["Power BI", "Tableau", "Looker", "Analytics"],
                icon: LineChart,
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
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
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
              <Puzzle className="w-16 h-16 text-blue-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900">APIs RESTful y Webhooks</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Integre fácilmente con cualquier sistema mediante nuestras APIs robustas y documentación completa.
                Soporte para SSO, autenticación OAuth 2.0 y webhooks en tiempo real.
              </p>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                Ver Documentación API
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Transforme su Gestión de Proyectos
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Únase a más de 1,000 empresas que han revolucionado su gestión de proyectos con Karpentter
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 group">
                Solicitar Demo Gratuito
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                variant="outline"
                className="border-white/30 text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg rounded-full backdrop-blur-sm transition-all duration-300"
              >
                Hablar con un Experto
              </Button>
            </div>

            {/* Contact information */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="flex items-center justify-center space-x-3"
              >
                <Phone className="w-5 h-5 text-blue-300" />
                <span className="text-blue-100">+506 4070-0955</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex items-center justify-center space-x-3"
              >
                <Mail className="w-5 h-5 text-blue-300" />
                <span className="text-blue-100">proyectos@karpentter.com</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex items-center justify-center space-x-3"
              >
                <MapPin className="w-5 h-5 text-blue-300" />
                <span className="text-blue-100">San José, Costa Rica</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
