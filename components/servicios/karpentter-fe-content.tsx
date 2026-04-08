"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  User,
  Globe,
  Zap,
  CheckCircle,
  Star,
  ArrowRight,
  Phone,
  Sparkles,
  Shield,
  Clock,
  Settings,
  Download,
  Upload,
  Printer,
  Eye,
  Edit,
  Send,
  DollarSign,
  Award,
  Target,
  Rocket,
} from "lucide-react"

// Floating particles component
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-[#2FB8EC]/20 rounded-full"
          initial={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
            y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
          }}
          animate={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
            y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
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

// Holographic text component
const HolographicText = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#2FB8EC] via-[#0A2C56] to-[#2FB8EC] bg-clip-text text-transparent blur-sm"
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
      <div className="relative bg-gradient-to-r from-[#0A2C56] via-[#2FB8EC] to-[#0A2C56] bg-clip-text text-transparent">
        {children}
      </div>
    </motion.div>
  )
}

export default function KarpentterFeContent() {
  const [activeCountry, setActiveCountry] = useState("costa-rica")

  const paises = [
    {
      id: "costa-rica",
      nombre: "Costa Rica",
      flag: "🇨🇷",
      documentos: ["Factura Electrónica", "Nota de Crédito", "Nota de Débito", "Tiquete Electrónico"],
      certificacion: "Ministerio de Hacienda",
    },
    {
      id: "mexico",
      nombre: "México",
      flag: "🇲🇽",
      documentos: ["CFDI", "Carta Porte", "Recibo de Nómina", "Recibo de Pagos"],
      certificacion: "SAT",
    },
    {
      id: "colombia",
      nombre: "Colombia",
      flag: "🇨🇴",
      documentos: ["Factura Electrónica", "Nota Crédito", "Nota Débito", "Documento Soporte"],
      certificacion: "DIAN",
    },
    {
      id: "peru",
      nombre: "Perú",
      flag: "🇵🇪",
      documentos: ["Factura Electrónica", "Boleta Electrónica", "Nota de Crédito", "Nota de Débito"],
      certificacion: "SUNAT",
    },
    {
      id: "chile",
      nombre: "Chile",
      flag: "🇨🇱",
      documentos: ["Factura Electrónica", "Boleta Electrónica", "Nota de Crédito", "Nota de Débito"],
      certificacion: "SII",
    },
    {
      id: "ecuador",
      nombre: "Ecuador",
      flag: "🇪🇨",
      documentos: ["Factura Electrónica", "Nota de Crédito", "Nota de Débito", "Comprobante de Retención"],
      certificacion: "SRI",
    },
  ]

  const caracteristicas = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Solo Facturación Electrónica",
      description: "Versión especializada únicamente en emisión de documentos electrónicos",
      details: ["Enfoque específico", "Interfaz simplificada", "Proceso optimizado"],
      color: "from-[#2FB8EC] to-[#0A2C56]",
    },
    {
      icon: <User className="h-8 w-8" />,
      title: "1 Usuario Incluido",
      description: "Diseñado para profesionales independientes que trabajan solos",
      details: ["Licencia individual", "Acceso personal", "Control total"],
      color: "from-[#0A2C56] to-[#2FB8EC]",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Cobertura América",
      description: "Cumple con las normativas de facturación de todos los países americanos",
      details: ["Certificaciones oficiales", "Actualizaciones legales", "Soporte local"],
      color: "from-[#2FB8EC] to-[#0A2C56]",
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Personalización Total",
      description: "Personaliza completamente el diseño y contenido de tus facturas",
      details: ["Logos personalizados", "Colores corporativos", "Campos adicionales"],
      color: "from-[#0A2C56] to-[#2FB8EC]",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Automatización Inteligente",
      description: "Automatiza la emisión y envío de facturas electrónicas",
      details: ["Envío automático", "Recordatorios", "Programación"],
      color: "from-[#2FB8EC] to-[#0A2C56]",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Cumplimiento Legal",
      description: "100% compatible con todas las regulaciones fiscales americanas",
      details: ["Validación automática", "Formatos oficiales", "Trazabilidad completa"],
      color: "from-[#0A2C56] to-[#2FB8EC]",
    },
  ]

  const funcionalidades = [
    {
      icon: <Edit className="h-6 w-6" />,
      title: "Crear Facturas",
      description: "Interfaz intuitiva para crear facturas rápidamente",
    },
    {
      icon: <Eye className="h-6 w-6" />,
      title: "Vista Previa",
      description: "Visualiza cómo se verá tu factura antes de enviarla",
    },
    {
      icon: <Send className="h-6 w-6" />,
      title: "Envío Automático",
      description: "Envía facturas por email automáticamente",
    },
    {
      icon: <Download className="h-6 w-6" />,
      title: "Descarga PDF",
      description: "Genera y descarga facturas en formato PDF",
    },
    {
      icon: <Upload className="h-6 w-6" />,
      title: "Carga Masiva",
      description: "Importa datos desde Excel o CSV",
    },
    {
      icon: <Printer className="h-6 w-6" />,
      title: "Impresión",
      description: "Imprime facturas con formato profesional",
    },
  ]

  const beneficios = [
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: "Económico",
      description: "Solución de bajo costo para profesionales independientes",
      stat: "70% menos costoso",
      color: "text-green-400",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Rápido",
      description: "Implementación inmediata, comienza a facturar hoy mismo",
      stat: "Listo en 5 minutos",
      color: "text-[#2FB8EC]",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Especializado",
      description: "Enfocado únicamente en facturación electrónica",
      stat: "100% especializado",
      color: "text-[#0A2C56]",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Certificado",
      description: "Cumple con todas las normativas fiscales americanas",
      stat: "20+ países",
      color: "text-yellow-400",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-[#0A2C56] to-slate-900 relative overflow-hidden">
      <FloatingParticles />

      {/* Hero Section */}
      <motion.section
        className="relative py-32 px-6 text-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge className="mb-6 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] text-white border-0 px-6 py-2 text-lg">
              <FileText className="mr-2 h-5 w-5" />
              Solución Básica Especializada
            </Badge>
          </motion.div>

          <HolographicText className="text-5xl md:text-8xl font-bold mb-8">
            Karpentter{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2FB8EC] via-white to-[#2FB8EC]">
              Fe
            </span>
          </HolographicText>

          <motion.p
            className="text-xl md:text-3xl mb-8 text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            La solución{" "}
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#2FB8EC] to-white"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              más simple y económica
            </motion.span>{" "}
            para facturación electrónica en América
          </motion.p>

          <motion.div
            className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <GlassCard className="p-6 text-center">
              <User className="h-12 w-12 text-[#2FB8EC] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">1 Usuario</h3>
              <p className="text-blue-200">Perfecto para profesionales independientes</p>
            </GlassCard>

            <GlassCard className="p-6 text-center">
              <Globe className="h-12 w-12 text-[#2FB8EC] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">20+ Países</h3>
              <p className="text-blue-200">Cobertura en toda América</p>
            </GlassCard>

            <GlassCard className="p-6 text-center">
              <FileText className="h-12 w-12 text-[#2FB8EC] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Solo Facturación</h3>
              <p className="text-blue-200">Especializado y enfocado</p>
            </GlassCard>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] hover:from-[#0A2C56] hover:to-[#2FB8EC] text-white border-0 px-8 py-4 text-lg shadow-2xl relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
              <Rocket className="mr-3 h-6 w-6" />
              Comenzar Ahora
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#2FB8EC] text-[#2FB8EC] hover:bg-[#2FB8EC] hover:text-white px-8 py-4 text-lg backdrop-blur-sm bg-white/10 shadow-2xl"
            >
              <Phone className="mr-3 h-6 w-6" />
              Demo Gratuita
            </Button>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Características Principales */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <HolographicText className="text-4xl md:text-6xl font-bold mb-6">
              Características Principales
            </HolographicText>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Karpentter Fe está diseñado específicamente para profesionales independientes que necesitan una solución
              simple y efectiva
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caracteristicas.map((caracteristica, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <GlassCard className="h-full group">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div
                        className={`p-3 bg-gradient-to-r ${caracteristica.color} rounded-xl shadow-lg`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        {caracteristica.icon}
                      </motion.div>
                      <CardTitle className="text-xl font-bold text-white">{caracteristica.title}</CardTitle>
                    </div>
                    <CardDescription className="text-blue-200 leading-relaxed">
                      {caracteristica.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-3">
                      {caracteristica.details.map((detail, detailIndex) => (
                        <motion.li
                          key={detailIndex}
                          className="flex items-center gap-3 text-blue-100"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: detailIndex * 0.1 }}
                        >
                          <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                          <span className="text-sm">{detail}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Cobertura por Países */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <HolographicText className="text-4xl md:text-6xl font-bold mb-6">Cobertura en América</HolographicText>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Emite todos los documentos legales requeridos en cada país con certificaciones oficiales
            </p>
          </motion.div>

          {/* Selector de países */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {paises.map((pais) => (
              <motion.button
                key={pais.id}
                onClick={() => setActiveCountry(pais.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeCountry === pais.id
                    ? "bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] text-white shadow-lg"
                    : "bg-white/10 text-blue-200 hover:bg-white/20"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl mr-2">{pais.flag}</span>
                {pais.nombre}
              </motion.button>
            ))}
          </div>

          {/* Información del país seleccionado */}
          <AnimatePresence mode="wait">
            {paises
              .filter((pais) => pais.id === activeCountry)
              .map((pais) => (
                <motion.div
                  key={pais.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5 }}
                >
                  <GlassCard className="max-w-4xl mx-auto p-8">
                    <div className="text-center mb-8">
                      <h3 className="text-4xl font-bold text-white mb-4">
                        <span className="text-6xl mr-4">{pais.flag}</span>
                        {pais.nombre}
                      </h3>
                      <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2">
                        <Shield className="mr-2 h-4 w-4" />
                        Certificado por {pais.certificacion}
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-2xl font-bold text-[#2FB8EC] mb-6">Documentos Disponibles</h4>
                        <div className="space-y-4">
                          {pais.documentos.map((documento, index) => (
                            <motion.div
                              key={index}
                              className="flex items-center gap-3 p-3 bg-white/5 rounded-lg"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <FileText className="h-6 w-6 text-[#2FB8EC]" />
                              <span className="text-white font-medium">{documento}</span>
                              <CheckCircle className="h-5 w-5 text-green-400 ml-auto" />
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-2xl font-bold text-[#2FB8EC] mb-6">Características</h4>
                        <div className="space-y-4">
                          {[
                            "Validación automática",
                            "Formato oficial",
                            "Envío a autoridades",
                            "Trazabilidad completa",
                            "Respaldo legal",
                          ].map((caracteristica, index) => (
                            <motion.div
                              key={index}
                              className="flex items-center gap-3 p-3 bg-white/5 rounded-lg"
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <Star className="h-6 w-6 text-yellow-400" />
                              <span className="text-white font-medium">{caracteristica}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Funcionalidades */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <HolographicText className="text-4xl md:text-6xl font-bold mb-6">Funcionalidades Incluidas</HolographicText>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Todo lo que necesitas para gestionar tu facturación electrónica de manera profesional
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {funcionalidades.map((func, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <GlassCard className="p-6 text-center h-full">
                  <motion.div
                    className="p-4 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] rounded-full w-fit mx-auto mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {func.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-3">{func.title}</h3>
                  <p className="text-blue-200">{func.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Beneficios */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <HolographicText className="text-4xl md:text-6xl font-bold mb-6">
              ¿Por Qué Elegir Karpentter Fe?
            </HolographicText>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              La solución perfecta para profesionales independientes que buscan simplicidad y efectividad
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {beneficios.map((beneficio, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <GlassCard className="p-6 text-center h-full">
                  <motion.div
                    className={`p-4 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] rounded-full w-fit mx-auto mb-4`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {beneficio.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-3">{beneficio.title}</h3>
                  <p className="text-blue-200 mb-4">{beneficio.description}</p>
                  <div className={`text-2xl font-bold ${beneficio.color}`}>{beneficio.stat}</div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Final */}
      <motion.section
        className="py-24 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
      >
        <div className="container mx-auto text-center">
          <GlassCard className="max-w-4xl mx-auto p-12">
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
              <HolographicText className="text-4xl md:text-6xl font-bold mb-6">Comienza Hoy Mismo</HolographicText>
            </motion.div>

            <p className="text-xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Únete a miles de profesionales independientes que ya confían en{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2FB8EC] to-white font-bold">
                Karpentter Fe
              </span>{" "}
              para su facturación electrónica
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] hover:from-[#0A2C56] hover:to-[#2FB8EC] text-white px-10 py-5 text-xl font-bold rounded-2xl shadow-2xl"
              >
                <Rocket className="mr-3 h-6 w-6" />
                Comenzar Gratis
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-[#2FB8EC] text-[#2FB8EC] hover:bg-[#2FB8EC] hover:text-white px-10 py-5 text-xl font-bold rounded-2xl backdrop-blur-sm bg-white/10 shadow-2xl"
              >
                <Phone className="mr-3 h-6 w-6" />
                Hablar con Asesor
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 text-sm text-blue-300 flex-wrap">
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Setup en 5 minutos
              </span>
              <span className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Certificado oficialmente
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Soporte 24/7
              </span>
            </div>
          </GlassCard>
        </div>
      </motion.section>
    </div>
  )
}
