"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion"
import {
  Shield,
  CheckCircle,
  Users,
  Globe,
  Award,
  FileText,
  BarChart3,
  Lock,
  Zap,
  Target,
  Star,
  ArrowRight,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Eye,
  Search,
  BookOpen,
  Briefcase,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import "@/styles/auditoria-externa-animations.css"

export default function AuditoriaExternaContent() {
  const [currentRegion, setCurrentRegion] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const heroRef = useRef(null)
  const featuresRef = useRef(null)
  const servicesRef = useRef(null)
  const regionsRef = useRef(null)

  const { scrollYProgress } = useScroll()
  const heroInView = useInView(heroRef, { once: true })
  const featuresInView = useInView(featuresRef, { once: true })
  const servicesInView = useInView(servicesRef, { once: true })
  const regionsInView = useInView(regionsRef, { once: true })

  const y = useTransform(scrollYProgress, [0, 1], [0, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  // Regiones con cobertura de auditoría
  const regiones = [
    {
      nombre: "Centro América",
      paises: ["Costa Rica", "Guatemala", "Honduras", "El Salvador", "Nicaragua", "Panamá"],
      especialidades: ["NIIF", "Auditoría Fiscal", "SOX Compliance", "Auditoría Operacional"],
      clientes: "150+",
      experiencia: "20 años",
    },
    {
      nombre: "Sur América",
      paises: ["Colombia", "Perú", "Ecuador", "Chile", "Argentina", "Brasil", "Uruguay"],
      especialidades: ["IFRS", "Auditoría Financiera", "Due Diligence", "Auditoría de TI"],
      clientes: "200+",
      experiencia: "18 años",
    },
    {
      nombre: "Norte América",
      paises: ["México", "Estados Unidos", "Canadá"],
      especialidades: ["GAAP", "SOX", "Auditoría Forense", "Compliance Regulatorio"],
      clientes: "100+",
      experiencia: "15 años",
    },
  ]

  // Servicios de auditoría
  const serviciosAuditoria = [
    {
      titulo: "Auditoría Financiera",
      descripcion: "Revisión integral de estados financieros bajo estándares internacionales",
      icono: BarChart3,
      caracteristicas: ["NIIF/IFRS", "Opinión independiente", "Cumplimiento normativo", "Análisis de riesgos"],
      contacto: "Solicitar Cotización",
    },
    {
      titulo: "Auditoría Operacional",
      descripcion: "Evaluación de eficiencia y efectividad de procesos operativos",
      icono: Target,
      caracteristicas: ["Optimización de procesos", "Control interno", "Mejores prácticas", "KPIs"],
      contacto: "Solicitar Cotización",
    },
    {
      titulo: "Auditoría de Cumplimiento",
      descripcion: "Verificación del cumplimiento de leyes y regulaciones aplicables",
      icono: Shield,
      caracteristicas: ["Marco regulatorio", "Políticas internas", "Procedimientos", "Documentación"],
      contacto: "Solicitar Cotización",
    },
    {
      titulo: "Auditoría de TI",
      descripcion: "Evaluación de controles y seguridad de sistemas de información",
      icono: Lock,
      caracteristicas: ["Ciberseguridad", "Controles de acceso", "Backup y recuperación", "GDPR"],
      contacto: "Solicitar Cotización",
    },
    {
      titulo: "Due Diligence",
      descripcion: "Análisis exhaustivo para fusiones, adquisiciones e inversiones",
      icono: Search,
      caracteristicas: ["Análisis financiero", "Riesgos legales", "Valoración", "Recomendaciones"],
      contacto: "Solicitar Cotización",
    },
    {
      titulo: "Auditoría Forense",
      descripcion: "Investigación de fraudes y irregularidades financieras",
      icono: Eye,
      caracteristicas: ["Detección de fraude", "Análisis forense", "Evidencia legal", "Peritaje"],
      contacto: "Solicitar Cotización",
    },
  ]

  // Características principales del servicio
  const caracteristicasPrincipales = [
    {
      titulo: "Integración Tecnológica Avanzada",
      descripcion:
        "Combinamos auditoría tradicional con herramientas SaaS de última generación para mayor eficiencia y precisión en nuestros análisis.",
      icono: Zap,
      ventajas: ["Automatización de procesos", "Análisis en tiempo real", "Reportes interactivos"],
    },
    {
      titulo: "Equipo de Auditores Expertos",
      descripcion:
        "Contamos con profesionales certificados con más de 20 años de experiencia en auditoría internacional y conocimiento profundo de normativas locales.",
      icono: Users,
      ventajas: ["CPA certificados", "Experiencia internacional", "Formación continua"],
    },
    {
      titulo: "Metodología Integral",
      descripcion:
        "Aplicamos metodologías probadas que combinan análisis cuantitativo y cualitativo para brindar una visión completa del estado de su organización.",
      icono: BookOpen,
      ventajas: ["Enfoque 360°", "Análisis predictivo", "Recomendaciones estratégicas"],
    },
    {
      titulo: "Cumplimiento Normativo Global",
      descripcion:
        "Especialistas en normativas internacionales (NIIF, SOX, GAAP) y regulaciones locales de cada país donde operamos.",
      icono: Globe,
      ventajas: ["Estándares internacionales", "Regulaciones locales", "Actualizaciones constantes"],
    },
    {
      titulo: "Reportes Ejecutivos Detallados",
      descripcion:
        "Entregamos informes comprensibles con hallazgos, recomendaciones y planes de acción específicos para la mejora continua.",
      icono: FileText,
      ventajas: ["Dashboards interactivos", "Análisis visual", "Planes de acción"],
    },
    {
      titulo: "Soporte Post-Auditoría",
      descripcion:
        "Acompañamiento continuo en la implementación de recomendaciones y seguimiento de mejoras identificadas durante el proceso.",
      icono: Award,
      ventajas: ["Seguimiento continuo", "Capacitación", "Consultoría especializada"],
    },
  ]

  // Auto-play para regiones
  useEffect(() => {
    if (isAutoplay) {
      const interval = setInterval(() => {
        setCurrentRegion((prev) => (prev + 1) % regiones.length)
      }, 4000)
      return () => clearInterval(interval)
    }
  }, [isAutoplay, regiones.length])

  // Mouse tracking para efectos magnéticos
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 overflow-hidden">
      {/* Partículas flotantes */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center px-6 py-20"
        style={{ y, opacity }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10 animate-pulse" />

        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Badge className="mb-4 px-6 py-2 text-lg glass-morphism">
              <Shield className="w-5 h-5 mr-2" />
              Auditoría Externa Profesional
            </Badge>

            <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">Auditoría Externa</h1>

            <h2 className="text-3xl md:text-4xl font-semibold mb-8 text-gray-700">
              Transparencia y Confianza en Cada Análisis
            </h2>

            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              Servicios profesionales de auditoría externa con tecnología SaaS avanzada. Más de 20 años de experiencia
              garantizando cumplimiento normativo y excelencia operacional.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={heroInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button
              size="lg"
              className="px-12 py-6 text-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 wave-button magnetic transform transition-all duration-300 hover:scale-105"
            >
              <Calendar className="w-6 h-6 mr-3" />
              Solicitar Auditoría
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="px-12 py-6 text-xl glass-morphism magnetic transform transition-all duration-300 hover:scale-105"
            >
              <Play className="w-6 h-6 mr-3" />
              Ver Demo
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Características principales */}
      <motion.div
        ref={featuresRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 px-6"
        initial={{ opacity: 0, y: 50 }}
        animate={featuresInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, staggerChildren: 0.1 }}
      >
        {caracteristicasPrincipales.map((caracteristica, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            className="card-3d"
          >
            <Card className="h-full glass-morphism border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 animate-breathing">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="p-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 mr-4 animate-pulse-custom">
                    <caracteristica.icono className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">{caracteristica.titulo}</h3>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">{caracteristica.descripcion}</p>

                <div className="space-y-3">
                  {caracteristica.ventajas.map((ventaja, vIndex) => (
                    <div key={vIndex} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 animate-pulse" />
                      <span className="text-gray-700">{ventaja}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Servicios de Auditoría */}
      <motion.section
        ref={servicesRef}
        className="py-20 px-6"
        initial={{ opacity: 0 }}
        animate={servicesInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">Servicios Especializados</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos una gama completa de servicios de auditoría externa adaptados a las necesidades específicas de
              su organización
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviciosAuditoria.map((servicio, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={servicesInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, rotateX: 5 }}
                className="card-3d magnetic"
              >
                <Card className="h-full glass-morphism border-0 shadow-xl hover:shadow-2xl transition-all duration-500 levitate">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="p-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mr-4 animate-floating">
                        <servicio.icono className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">{servicio.titulo}</h3>
                        <Badge variant="secondary" className="text-sm px-3 py-1 bg-blue-100 text-blue-800">
                          {servicio.contacto}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed">{servicio.descripcion}</p>

                    <div className="space-y-3 mb-6">
                      {servicio.caracteristicas.map((caracteristica, cIndex) => (
                        <div key={cIndex} className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500 mr-3 animate-pulse" />
                          <span className="text-gray-700">{caracteristica}</span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 wave-button">
                      <ArrowRight className="w-5 h-5 mr-2" />
                      Solicitar Información
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Sección de Contacto y Cotización */}
      <motion.section
        className="py-20 px-6 bg-gradient-to-r from-slate-50 to-blue-50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">Solicite su Cotización</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada organización es única. Nuestros expertos evaluarán sus necesidades específicas para brindarle una
              propuesta personalizada y competitiva.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Card className="glass-morphism border-0 shadow-xl hover:shadow-2xl transition-all duration-500 card-3d">
                <CardContent className="p-8">
                  <div className="p-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 w-16 h-16 mx-auto mb-6 animate-pulse-custom">
                    <Calendar className="w-8 h-8 text-white mx-auto mt-1" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Consulta Inicial</h3>
                  <p className="text-gray-600 mb-6">Evaluación gratuita de sus necesidades de auditoría</p>
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 wave-button">
                    Agendar Cita
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Card className="glass-morphism border-0 shadow-xl hover:shadow-2xl transition-all duration-500 card-3d">
                <CardContent className="p-8">
                  <div className="p-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 mx-auto mb-6 animate-floating">
                    <FileText className="w-8 h-8 text-white mx-auto mt-1" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Propuesta Detallada</h3>
                  <p className="text-gray-600 mb-6">Cotización personalizada con alcance y cronograma</p>
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 wave-button">
                    Solicitar Propuesta
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Card className="glass-morphism border-0 shadow-xl hover:shadow-2xl transition-all duration-500 card-3d">
                <CardContent className="p-8">
                  <div className="p-4 rounded-full bg-gradient-to-r from-green-500 to-teal-500 w-16 h-16 mx-auto mb-6 animate-breathing">
                    <Briefcase className="w-8 h-8 text-white mx-auto mt-1" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Inicio del Proyecto</h3>
                  <p className="text-gray-600 mb-6">Implementación profesional con seguimiento continuo</p>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 wave-button">
                    Comenzar Auditoría
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Cobertura Regional */}
      <motion.section
        ref={regionsRef}
        className="py-20 px-6 bg-gradient-to-r from-blue-50 to-indigo-50"
        initial={{ opacity: 0 }}
        animate={regionsInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={regionsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">Cobertura Regional</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Presencia en más de 20 países con equipos especializados en normativas locales e internacionales
            </p>

            <div className="flex justify-center items-center gap-4 mb-8">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentRegion((prev) => (prev - 1 + regiones.length) % regiones.length)}
                className="magnetic"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>

              <Button
                variant={isAutoplay ? "default" : "outline"}
                size="sm"
                onClick={() => setIsAutoplay(!isAutoplay)}
                className="magnetic"
              >
                {isAutoplay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isAutoplay ? "Pausar" : "Reproducir"}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentRegion((prev) => (prev + 1) % regiones.length)}
                className="magnetic"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentRegion}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              <Card className="glass-morphism border-0 shadow-2xl card-3d">
                <CardContent className="p-12">
                  <div className="text-center mb-8">
                    <h3 className="text-4xl font-bold mb-4 gradient-text">{regiones[currentRegion].nombre}</h3>
                    <div className="flex justify-center gap-8 mb-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">{regiones[currentRegion].clientes}</div>
                        <div className="text-gray-600">Clientes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600">{regiones[currentRegion].experiencia}</div>
                        <div className="text-gray-600">Experiencia</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-2xl font-semibold mb-4 text-gray-800">Países de Cobertura</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {regiones[currentRegion].paises.map((pais, index) => (
                          <Badge key={index} variant="outline" className="justify-center py-2 animate-fadeInUp">
                            <Globe className="w-4 h-4 mr-2" />
                            {pais}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-2xl font-semibold mb-4 text-gray-800">Especialidades</h4>
                      <div className="space-y-3">
                        {regiones[currentRegion].especialidades.map((especialidad, index) => (
                          <div key={index} className="flex items-center animate-slideInRight">
                            <Award className="w-5 h-5 text-yellow-500 mr-3" />
                            <span className="text-gray-700">{especialidad}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center mt-8 gap-2">
            {regiones.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentRegion(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentRegion ? "bg-blue-600 scale-125" : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-20 px-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6">¿Listo para una Auditoría Profesional?</h2>
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-90">
              Contacte a nuestros expertos y reciba una cotización personalizada. Descubra cómo podemos ayudarle a
              alcanzar la excelencia operacional y el cumplimiento normativo
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                size="lg"
                variant="secondary"
                className="px-12 py-6 text-xl bg-white text-blue-600 hover:bg-gray-100 wave-button magnetic transform transition-all duration-300 hover:scale-105"
              >
                <Briefcase className="w-6 h-6 mr-3" />
                Solicitar Cotización
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="px-12 py-6 text-xl border-white text-white hover:bg-white hover:text-blue-600 magnetic transform transition-all duration-300 hover:scale-105"
              >
                <FileText className="w-6 h-6 mr-3" />
                Contactar Experto
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}
