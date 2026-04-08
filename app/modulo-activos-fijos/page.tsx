"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import {
  Building2,
  MapPin,
  Users,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  Settings,
  FileText,
  Calculator,
  Tag,
  RefreshCw,
  Archive,
  Plus,
  DollarSign,
  Clock,
  Database,
  Scan,
  Target,
  Layers,
  CheckCircle,
  Sparkles,
  Cpu,
  Activity,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ModuloActivosFijos() {
  const [activeSection, setActiveSection] = useState("hero")
  const [showBackToTop, setShowBackToTop] = useState(false)
  const heroRef = useRef(null)
  const featuresRef = useRef(null)
  const controlRef = useRef(null)
  const benefitsRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -50])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  useEffect(() => {
    // Ensure page always starts from top
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "features", "control", "benefits"]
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

      setShowBackToTop(window.scrollY > 400)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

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
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, 0],
      scale: [1, 1.05, 1],
      transition: {
        duration: 6,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50 relative overflow-hidden">
      {/* Advanced Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Quantum Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Liquid Morphism Blobs */}
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-emerald-400/20 via-teal-400/20 to-cyan-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 0.8, 1],
            rotate: [0, 90, 180, 360],
            borderRadius: ["50%", "40%", "60%", "50%"],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-teal-400/20 via-emerald-400/20 to-green-400/20 rounded-full blur-3xl"
          animate={{
            scale: [0.8, 1.3, 1, 0.8],
            rotate: [360, 180, 90, 0],
            borderRadius: ["60%", "50%", "40%", "60%"],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 5,
          }}
        />

        {/* Holographic Grid */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(16, 185, 129, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(16, 185, 129, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
              animation: "holographicMove 30s linear infinite",
            }}
          />
        </div>

        {/* Neon Energy Lines */}
        <motion.div
          className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-emerald-400/50 to-transparent"
          animate={{
            opacity: [0, 1, 0],
            scaleY: [0, 1, 0],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute right-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-teal-400/50 to-transparent"
          animate={{
            opacity: [0, 1, 0],
            scaleY: [0, 1, 0],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Floating Geometric Shapes */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-8 h-8 border-2 border-emerald-400/30 rotate-45"
          animate={{
            y: [0, -30, 0],
            rotate: [45, 135, 45],
            borderColor: ["rgba(16, 185, 129, 0.3)", "rgba(20, 184, 166, 0.5)", "rgba(16, 185, 129, 0.3)"],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-1/3 right-1/3 w-6 h-6 bg-teal-400/20 rounded-full"
          animate={{
            y: [0, 25, 0],
            scale: [1, 1.3, 1],
            backgroundColor: ["rgba(20, 184, 166, 0.2)", "rgba(16, 185, 129, 0.4)", "rgba(20, 184, 166, 0.2)"],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      {/* Navigation Rail */}
      <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
        <motion.div
          className="bg-white/80 backdrop-blur-lg rounded-full p-2 shadow-lg border border-white/20"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="flex flex-col gap-3">
            {[
              { id: "hero", icon: Building2, label: "Inicio" },
              { id: "features", icon: Settings, label: "Características" },
              { id: "control", icon: Shield, label: "Control Total" },
              { id: "benefits", icon: TrendingUp, label: "Beneficios" },
            ].map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`p-3 rounded-full transition-all duration-300 group relative ${
                  activeSection === item.id
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                    : "bg-white/50 text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon className="w-5 h-5" />
                <div className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.label}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden min-h-screen flex items-center" id="hero" ref={heroRef}>
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0">
          {/* Primary Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50"></div>

          {/* Animated Gradient Overlay */}
          <motion.div
            className="absolute inset-0 opacity-60"
            style={{
              background: `
                radial-gradient(circle at 20% 30%, rgba(16, 185, 129, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 80% 70%, rgba(20, 184, 166, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)
              `,
            }}
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
              opacity: [0.6, 0.8, 0.6],
            }}
            transition={{
              duration: 15,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />

          {/* Enhanced Quantum Particles */}
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 bg-emerald-400/40 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -150, 0],
                  x: [0, Math.random() * 100 - 50, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: Math.random() * 15 + 10,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: Math.random() * 8,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Enhanced Liquid Morphism Blobs */}
          <motion.div
            className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-gradient-to-r from-emerald-400/20 via-teal-400/25 to-cyan-400/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 0.9, 1],
              rotate: [0, 120, 240, 360],
              borderRadius: ["50%", "35%", "65%", "50%"],
              x: [0, 50, -30, 0],
              y: [0, -40, 20, 0],
            }}
            transition={{
              duration: 25,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute -bottom-20 -right-20 w-[450px] h-[450px] bg-gradient-to-r from-teal-400/25 via-emerald-400/20 to-green-400/25 rounded-full blur-3xl"
            animate={{
              scale: [0.9, 1.4, 1.1, 0.9],
              rotate: [360, 240, 120, 0],
              borderRadius: ["60%", "40%", "70%", "60%"],
              x: [0, -60, 40, 0],
              y: [0, 30, -50, 0],
            }}
            transition={{
              duration: 30,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 8,
            }}
          />

          {/* Enhanced Holographic Grid */}
          <motion.div
            className="absolute inset-0 opacity-15"
            animate={{
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(16, 185, 129, 0.4) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(16, 185, 129, 0.4) 1px, transparent 1px),
                  linear-gradient(rgba(20, 184, 166, 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(20, 184, 166, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px, 60px 60px, 120px 120px, 120px 120px",
                animation: "holographicMove 40s linear infinite",
              }}
            />
          </motion.div>

          {/* Enhanced Neon Energy Lines */}
          <motion.div
            className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-transparent via-emerald-400/60 to-transparent"
            animate={{
              opacity: [0, 1, 0],
              scaleY: [0, 1, 0],
              boxShadow: [
                "0 0 10px rgba(16, 185, 129, 0.5)",
                "0 0 30px rgba(16, 185, 129, 0.8)",
                "0 0 10px rgba(16, 185, 129, 0.5)",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute right-0 top-0 w-2 h-full bg-gradient-to-b from-transparent via-teal-400/60 to-transparent"
            animate={{
              opacity: [0, 1, 0],
              scaleY: [0, 1, 0],
              boxShadow: [
                "0 0 10px rgba(20, 184, 166, 0.5)",
                "0 0 30px rgba(20, 184, 166, 0.8)",
                "0 0 10px rgba(20, 184, 166, 0.5)",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 2.5,
            }}
          />

          {/* Enhanced Floating Geometric Shapes */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-12 h-12 border-3 border-emerald-400/40 rotate-45"
            animate={{
              y: [0, -40, 0],
              rotate: [45, 180, 45],
              borderColor: [
                "rgba(16, 185, 129, 0.4)",
                "rgba(20, 184, 166, 0.6)",
                "rgba(6, 182, 212, 0.5)",
                "rgba(16, 185, 129, 0.4)",
              ],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute bottom-1/3 right-1/3 w-8 h-8 bg-teal-400/30 rounded-full"
            animate={{
              y: [0, 35, 0],
              scale: [1, 1.5, 1],
              backgroundColor: [
                "rgba(20, 184, 166, 0.3)",
                "rgba(16, 185, 129, 0.5)",
                "rgba(6, 182, 212, 0.4)",
                "rgba(20, 184, 166, 0.3)",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 2,
            }}
          />

          {/* Additional Floating Elements */}
          <motion.div
            className="absolute top-1/2 left-1/6 w-6 h-6 bg-gradient-to-r from-emerald-400/30 to-teal-400/30 rounded-full"
            animate={{
              y: [0, -25, 0],
              x: [0, 15, 0],
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 12,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 4,
            }}
          />

          <motion.div
            className="absolute bottom-1/4 left-3/4 w-4 h-4 border-2 border-cyan-400/40 rounded-full"
            animate={{
              y: [0, 30, 0],
              x: [0, -20, 0],
              borderColor: [
                "rgba(6, 182, 212, 0.4)",
                "rgba(16, 185, 129, 0.6)",
                "rgba(20, 184, 166, 0.5)",
                "rgba(6, 182, 212, 0.4)",
              ],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 9,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 6,
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-lg text-emerald-800 rounded-full text-sm font-medium mb-8 border border-emerald-200/50 shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <Building2 className="w-5 h-5" />
                Módulo de Activos Fijos
                <motion.div
                  className="w-2 h-2 bg-emerald-400 rounded-full ml-2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              </motion.div>

              {/* Información adicional sobre capacidades del sistema */}
              <motion.div
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                {[
                  { icon: MapPin, title: "Localización GPS", desc: "Control por zona y ubicación" },
                  { icon: Tag, title: "Plaqueo QR/RFID", desc: "Identificación única avanzada" },
                  { icon: Calculator, title: "Depreciación Auto", desc: "Cálculos automáticos NIIF" },
                  { icon: Shield, title: "Auditoría Total", desc: "Trazabilidad completa" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-emerald-200/30 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -3 }}
                  >
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <item.icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-600">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.h1
                className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.5 }}
              >
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  Control Total de
                </span>
                <br />
                <motion.span
                  className="relative inline-block bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 bg-clip-text text-transparent"
                  animate={{
                    textShadow: [
                      "0 0 30px rgba(16, 185, 129, 0.6)",
                      "0 0 60px rgba(20, 184, 166, 0.9)",
                      "0 0 30px rgba(16, 185, 129, 0.6)",
                    ],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                >
                  Activos Fijos
                  <motion.div
                    className="absolute -inset-2 bg-gradient-to-r from-emerald-400/20 via-teal-400/20 to-cyan-400/20 rounded-lg blur-xl -z-10"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  />
                </motion.span>
              </motion.h1>

              <motion.p
                className="text-xl md:text-2xl lg:text-3xl text-gray-700 mb-10 max-w-5xl mx-auto leading-relaxed font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.7 }}
              >
                Sistema avanzado para la gestión integral de activos fijos con{" "}
                <span className="text-emerald-600 font-semibold">control por zona</span>,{" "}
                <span className="text-teal-600 font-semibold">centro de costos</span>,{" "}
                <span className="text-cyan-600 font-semibold">ubicación y encargado</span>. Automatización completa de
                depreciaciones y seguimiento en tiempo real.
              </motion.p>

              {/* Características clave del sistema */}
              <motion.div
                className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white/30 max-w-5xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Database className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Control Total</h3>
                    <p className="text-sm text-gray-600">
                      Gestión completa por zona, centro de costos, ubicación y encargado responsable
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Automatización IA</h3>
                    <p className="text-sm text-gray-600">
                      Registro automático de depreciaciones y revaluaciones sin intervención humana
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Tiempo Real</h3>
                    <p className="text-sm text-gray-600">
                      Monitoreo continuo y alertas instantáneas del estado de todos los activos
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.9 }}
              >
                <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-10 py-5 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 border-0">
                    <Sparkles className="w-6 h-6 mr-3" />
                    Comenzar Demo Interactivo
                    <motion.div
                      className="ml-3 w-2 h-2 bg-white rounded-full"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                    />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    className="border-3 border-emerald-600 text-emerald-600 hover:bg-emerald-50 hover:border-emerald-700 px-10 py-5 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  >
                    <FileText className="w-6 h-6 mr-3" />
                    Explorar Características
                  </Button>
                </motion.div>
              </motion.div>

              {/* Enhanced Trust Indicators */}
              <motion.div
                className="flex flex-wrap justify-center gap-8 text-sm text-gray-600"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.1 }}
              >
                {[
                  { icon: Shield, text: "Seguridad Empresarial" },
                  { icon: CheckCircle, text: "NIIF Compliant" },
                  { icon: Users, text: "1000+ Empresas" },
                  { icon: Zap, text: "99.9% Uptime" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-gray-200/50"
                    whileHover={{ scale: 1.05, y: -2 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 1.3 + index * 0.1 }}
                  >
                    <item.icon className="w-4 h-4 text-emerald-600" />
                    <span className="font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Beneficios específicos */}
              <motion.div
                className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.4 }}
              >
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200/50">
                  <h4 className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Ahorro Comprobado
                  </h4>
                  <ul className="space-y-2 text-sm text-emerald-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      75% reducción en tiempo de gestión
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      99.9% precisión en cálculos
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      ROI promedio de 340% en 12 meses
                    </li>
                  </ul>
                </div>
                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200/50">
                  <h4 className="font-bold text-teal-800 mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Cumplimiento Total
                  </h4>
                  <ul className="space-y-2 text-sm text-teal-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Cumple normativas NIIF
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Auditoría automática completa
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Reportes fiscales automáticos
                    </li>
                  </ul>
                </div>
              </motion.div>
            </motion.div>

            {/* Enhanced Interactive Dashboard Preview */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.5, delay: 1.2 }}
              variants={floatingVariants}
              animate="animate"
            >
              <div className="relative bg-white/15 backdrop-blur-xl rounded-3xl p-10 border border-white/30 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-3xl"></div>

                {/* Enhanced Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400/20 via-teal-400/20 to-cyan-400/20 rounded-3xl blur-xl"></div>

                {/* Dashboard Header */}
                <div className="relative z-10 mb-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-3xl font-bold text-gray-800">Dashboard de Activos Fijos</h3>
                    <div className="flex gap-3">
                      <div className="w-4 h-4 bg-red-400 rounded-full shadow-lg"></div>
                      <div className="w-4 h-4 bg-yellow-400 rounded-full shadow-lg"></div>
                      <div className="w-4 h-4 bg-green-400 rounded-full shadow-lg"></div>
                    </div>
                  </div>

                  {/* Enhanced Stats Cards */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    {[
                      { label: "Total Activos", value: "1,247", icon: Building2, color: "emerald", trend: "+12%" },
                      { label: "Valor Total", value: "$2.4M", icon: DollarSign, color: "teal", trend: "+8%" },
                      { label: "En Uso", value: "1,156", icon: CheckCircle, color: "green", trend: "+5%" },
                      { label: "Depreciación", value: "$45K", icon: TrendingUp, color: "cyan", trend: "-3%" },
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        className={`bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-${stat.color}-200/50 shadow-lg hover:shadow-xl transition-all duration-300`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 1.4 + index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className={`w-10 h-10 bg-${stat.color}-100 rounded-xl flex items-center justify-center`}>
                            <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                          </div>
                          <span
                            className={`text-xs font-medium px-2 py-1 rounded-full ${
                              stat.trend.startsWith("+") ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                            }`}
                          >
                            {stat.trend}
                          </span>
                        </div>
                        <div className={`text-3xl font-bold text-${stat.color}-600 mb-1`}>{stat.value}</div>
                        <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Enhanced Interactive Chart Area */}
                  <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/40 shadow-lg">
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-xl font-semibold text-gray-800">Distribución por Categoría</h4>
                      <div className="flex gap-3">
                        <motion.div
                          className="w-3 h-3 bg-emerald-400 rounded-full shadow-lg"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                        />
                        <motion.div
                          className="w-3 h-3 bg-teal-400 rounded-full shadow-lg"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.7 }}
                        />
                        <motion.div
                          className="w-3 h-3 bg-cyan-400 rounded-full shadow-lg"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 1.4 }}
                        />
                      </div>
                    </div>

                    {/* Enhanced Simulated Chart Bars */}
                    <div className="flex items-end gap-4 h-40 mb-4">
                      {[
                        { height: 75, label: "Equipos" },
                        { height: 55, label: "Vehículos" },
                        { height: 90, label: "Inmuebles" },
                        { height: 45, label: "Mobiliario" },
                        { height: 95, label: "Tecnología" },
                        { height: 65, label: "Maquinaria" },
                        { height: 80, label: "Otros" },
                      ].map((bar, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <motion.div
                            className="w-full bg-gradient-to-t from-emerald-400 via-teal-400 to-cyan-400 rounded-t-lg shadow-lg relative overflow-hidden"
                            style={{ height: `${bar.height}%` }}
                            initial={{ height: 0 }}
                            animate={{ height: `${bar.height}%` }}
                            transition={{ duration: 1.5, delay: 1.8 + index * 0.1 }}
                            whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
                          >
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"
                              animate={{ opacity: [0.2, 0.4, 0.2] }}
                              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5 }}
                            />
                          </motion.div>
                          <span className="text-xs text-gray-600 mt-2 font-medium">{bar.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Enhanced Floating Action Buttons */}
                <div className="absolute -right-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-4">
                  {[
                    { icon: Plus, label: "Agregar", color: "emerald" },
                    { icon: Scan, label: "Escanear", color: "teal" },
                    { icon: RefreshCw, label: "Sincronizar", color: "cyan" },
                  ].map((action, index) => (
                    <motion.button
                      key={index}
                      className={`w-14 h-14 bg-${action.color}-500 hover:bg-${action.color}-600 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center group relative`}
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 2.2 + index * 0.1 }}
                    >
                      <action.icon className="w-6 h-6" />
                      <div className="absolute right-full mr-3 px-3 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {action.label}
                      </div>
                      <motion.div
                        className={`absolute inset-0 bg-${action.color}-400/30 rounded-full`}
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: index * 0.7 }}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative" id="features" ref={featuresRef}>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Características Avanzadas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sistema integral con tecnología de vanguardia para el control total de activos fijos
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: MapPin,
                title: "Localización Inteligente",
                description: "Control por zona, centro de costos, ubicación específica y encargado responsable",
                color: "emerald",
                features: [
                  "Geolocalización GPS",
                  "Mapas interactivos",
                  "Alertas de ubicación",
                  "Historial de movimientos",
                ],
              },
              {
                icon: Plus,
                title: "Altas y Bajas Automáticas",
                description: "Gestión automatizada del ciclo de vida completo de activos fijos",
                color: "teal",
                features: [
                  "Registro automático",
                  "Workflows de aprobación",
                  "Notificaciones en tiempo real",
                  "Auditoría completa",
                ],
              },
              {
                icon: TrendingUp,
                title: "Revaluaciones Dinámicas",
                description: "Control avanzado de revaluaciones con cálculos automáticos y reportes",
                color: "cyan",
                features: ["Cálculos automáticos", "Múltiples métodos", "Reportes detallados", "Historial de cambios"],
              },
              {
                icon: Tag,
                title: "Sistema de Plaqueo",
                description: "Control de plaqueo con códigos QR y RFID para identificación única",
                color: "green",
                features: ["Códigos QR/RFID", "Escáner móvil", "Etiquetas personalizadas", "Inventario rápido"],
              },
              {
                icon: Calculator,
                title: "Depreciaciones Automáticas",
                description: "Configuración y cálculo automático de depreciaciones según normativas",
                color: "emerald",
                features: ["Múltiples métodos", "Cálculo automático", "Reportes fiscales", "Configuración flexible"],
              },
              {
                icon: Database,
                title: "Base de Datos Avanzada",
                description: "Almacenamiento seguro con respaldos automáticos y acceso en tiempo real",
                color: "teal",
                features: ["Respaldos automáticos", "Acceso en tiempo real", "Seguridad avanzada", "Escalabilidad"],
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="group relative"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r from-${feature.color}-400/20 to-${feature.color}-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>

                <div className="relative bg-white/80 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500">
                  <div
                    className={`w-16 h-16 bg-gradient-to-r from-${feature.color}-400 to-${feature.color}-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>

                  <ul className="space-y-2">
                    {feature.features.map((item, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-center text-sm text-gray-600"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                      >
                        <CheckCircle className={`w-4 h-4 text-${feature.color}-500 mr-2 flex-shrink-0`} />
                        {item}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Interactive Hover Effect */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.div
                      className={`w-3 h-3 bg-${feature.color}-400 rounded-full`}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Control Total Section */}
      <section
        className="py-20 bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 text-white relative overflow-hidden"
        id="control"
        ref={controlRef}
      >
        {/* Advanced Background Effects */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-0 left-0 w-full h-full opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.3) 0%, transparent 50%),
                               radial-gradient(circle at 80% 20%, rgba(20, 184, 166, 0.3) 0%, transparent 50%),
                               radial-gradient(circle at 40% 80%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)`,
            }}
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
            }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Control Total y Avanzado
            </h2>
            <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
              Sistema de gestión de activos fijos más completo del mercado con tecnología de vanguardia
            </p>
          </motion.div>

          {/* Control Features Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Side - Features List */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {[
                {
                  icon: Shield,
                  title: "Control de Seguridad",
                  description: "Acceso controlado con roles y permisos específicos para cada usuario",
                  details: [
                    "Autenticación multifactor",
                    "Logs de auditoría",
                    "Permisos granulares",
                    "Encriptación avanzada",
                  ],
                },
                {
                  icon: Activity,
                  title: "Monitoreo en Tiempo Real",
                  description: "Seguimiento continuo del estado y ubicación de todos los activos",
                  details: ["Dashboard en vivo", "Alertas automáticas", "Notificaciones push", "Reportes instantáneos"],
                },
                {
                  icon: Cpu,
                  title: "Inteligencia Artificial",
                  description: "IA para predicción de mantenimientos y optimización de recursos",
                  details: [
                    "Mantenimiento predictivo",
                    "Análisis de patrones",
                    "Optimización automática",
                    "Machine Learning",
                  ],
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-emerald-300 mb-2 group-hover:text-white transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-emerald-100 mb-4 leading-relaxed">{feature.description}</p>
                      <ul className="space-y-1">
                        {feature.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center text-sm text-emerald-200">
                            <CheckCircle className="w-3 h-3 text-emerald-400 mr-2" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Right Side - Interactive Control Panel */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-6">Panel de Control Avanzado</h3>

                {/* Control Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { label: "Activos Monitoreados", value: "100%", color: "emerald" },
                    { label: "Uptime Sistema", value: "99.9%", color: "teal" },
                    { label: "Alertas Activas", value: "3", color: "yellow" },
                    { label: "Usuarios Conectados", value: "47", color: "cyan" },
                  ].map((metric, index) => (
                    <motion.div
                      key={index}
                      className="bg-white/20 backdrop-blur-sm rounded-xl p-4"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className={`text-2xl font-bold text-${metric.color}-300`}>{metric.value}</div>
                      <div className="text-sm text-white/80">{metric.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Interactive Buttons */}
                <div className="space-y-3">
                  {[
                    { label: "Generar Reporte", icon: FileText, color: "emerald" },
                    { label: "Ejecutar Backup", icon: Archive, color: "teal" },
                    { label: "Sincronizar Datos", icon: RefreshCw, color: "cyan" },
                  ].map((button, index) => (
                    <motion.button
                      key={index}
                      className={`w-full flex items-center gap-3 bg-${button.color}-500/20 hover:bg-${button.color}-500/30 border border-${button.color}-400/30 rounded-xl p-4 text-white transition-all duration-300`}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    >
                      <button.icon className="w-5 h-5" />
                      {button.label}
                      <motion.div
                        className={`ml-auto w-2 h-2 bg-${button.color}-400 rounded-full`}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5 }}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Floating Status Indicators */}
              <div className="absolute -top-4 -right-4 flex flex-col gap-2">
                {["emerald", "teal", "cyan"].map((color, index) => (
                  <motion.div
                    key={index}
                    className={`w-4 h-4 bg-${color}-400 rounded-full shadow-lg`}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: index * 0.3,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Advanced Features Showcase */}
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {[
              {
                title: "Configuración de Depreciaciones",
                description: "Sistema avanzado con múltiples métodos de depreciación y cálculos automáticos",
                icon: Settings,
                features: ["Línea recta", "Suma de dígitos", "Unidades producidas", "Doble saldo decreciente"],
              },
              {
                title: "Registro Automático",
                description: "Automatización completa del registro de depreciaciones sin intervención manual",
                icon: Zap,
                features: ["Cálculo automático", "Programación flexible", "Reportes automáticos", "Notificaciones"],
              },
              {
                title: "Sistema Avanzado",
                description: "Tecnología de vanguardia para el control más completo de activos fijos",
                icon: Target,
                features: ["IA integrada", "Blockchain", "IoT compatible", "API completa"],
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-emerald-100 mb-4">{item.description}</p>
                <ul className="space-y-1">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-emerald-200">
                      <CheckCircle className="w-3 h-3 text-emerald-400 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 relative" id="benefits" ref={benefitsRef}>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Beneficios Transformadores
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Revoluciona la gestión de activos fijos con resultados medibles y ROI garantizado
            </p>
          </motion.div>

          {/* ROI Calculator Interactive */}
          <motion.div
            className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-8 mb-16 border border-emerald-200"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-emerald-800 mb-4">Calculadora de ROI</h3>
              <p className="text-emerald-600">Descubre el impacto financiero en tu organización</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Ahorro en Tiempo",
                  value: "75%",
                  description: "Reducción en tiempo de gestión manual",
                  icon: Clock,
                  color: "emerald",
                },
                {
                  title: "Precisión Mejorada",
                  value: "99.9%",
                  description: "Exactitud en cálculos y reportes",
                  icon: Target,
                  color: "teal",
                },
                {
                  title: "ROI Promedio",
                  value: "340%",
                  description: "Retorno de inversión en 12 meses",
                  icon: TrendingUp,
                  color: "cyan",
                },
              ].map((metric, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div
                    className={`w-16 h-16 bg-gradient-to-r from-${metric.color}-400 to-${metric.color}-600 rounded-2xl flex items-center justify-center mx-auto mb-4`}
                  >
                    <metric.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className={`text-4xl font-bold text-${metric.color}-600 mb-2`}>{metric.value}</div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{metric.title}</h4>
                  <p className="text-gray-600">{metric.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Benefits Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Layers,
                title: "Gestión Centralizada",
                description: "Todos los activos en una sola plataforma con acceso desde cualquier dispositivo",
                benefits: [
                  "Dashboard unificado",
                  "Acceso móvil",
                  "Sincronización en tiempo real",
                  "Reportes centralizados",
                ],
              },
              {
                icon: Shield,
                title: "Cumplimiento Normativo",
                description: "Cumple con todas las normativas fiscales y contables locales e internacionales",
                benefits: ["NIIF compliant", "Reportes fiscales", "Auditoría automática", "Trazabilidad completa"],
              },
              {
                icon: Zap,
                title: "Automatización Total",
                description: "Elimina procesos manuales y reduce errores humanos significativamente",
                benefits: ["Cálculos automáticos", "Workflows inteligentes", "Alertas proactivas", "Integración API"],
              },
              {
                icon: BarChart3,
                title: "Analytics Avanzado",
                description: "Inteligencia de negocios con reportes predictivos y análisis profundo",
                benefits: [
                  "Dashboards interactivos",
                  "Análisis predictivo",
                  "KPIs personalizados",
                  "Exportación flexible",
                ],
              },
              {
                icon: Users,
                title: "Colaboración Mejorada",
                description: "Facilita el trabajo en equipo con roles y permisos granulares",
                benefits: [
                  "Roles personalizados",
                  "Flujos de aprobación",
                  "Comentarios en tiempo real",
                  "Historial de cambios",
                ],
              },
              {
                icon: RefreshCw,
                title: "Escalabilidad Infinita",
                description: "Crece con tu empresa sin limitaciones de usuarios o activos",
                benefits: [
                  "Sin límites de activos",
                  "Usuarios ilimitados",
                  "Almacenamiento escalable",
                  "Performance optimizado",
                ],
              },
            ].map((benefit, index) => (
              <motion.div key={index} className="group" variants={itemVariants} whileHover={{ y: -10, scale: 1.02 }}>
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:border-emerald-200">
                  <div className="w-14 h-14 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                    {benefit.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">{benefit.description}</p>

                  <ul className="space-y-2">
                    {benefit.benefits.map((item, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-center text-sm text-gray-600"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-12 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 animate-pulse"></div>

              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para Transformar tu Gestión de Activos?</h3>
                <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
                  Únete a más de 1,000 empresas que ya optimizaron su gestión de activos fijos
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-4 text-lg font-semibold rounded-full">
                      <Sparkles className="w-5 h-5 mr-2" />
                      Comenzar Demo Gratuito
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-full"
                    >
                      <Users className="w-5 h-5 mr-2" />
                      Hablar con Experto
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Advanced CSS Animations */}
      <style jsx>{`
        @keyframes holographicMove {
          0% { transform: translateX(-100%) translateY(-100%); }
          50% { transform: translateX(50%) translateY(50%); }
          100% { transform: translateX(100%) translateY(100%); }
        }

        @keyframes quantumFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          25% { transform: translateY(-25px) rotate(90deg) scale(1.1); }
          50% { transform: translateY(-15px) rotate(180deg) scale(0.9); }
          75% { transform: translateY(-35px) rotate(270deg) scale(1.2); }
        }

        @keyframes neonPulse {
          0%, 100% { 
            box-shadow: 0 0 8px rgba(16, 185, 129, 0.6),
                        0 0 16px rgba(16, 185, 129, 0.6),
                        0 0 24px rgba(16, 185, 129, 0.6);
          }
          50% { 
            box-shadow: 0 0 16px rgba(16, 185, 129, 0.9),
                        0 0 32px rgba(16, 185, 129, 0.9),
                        0 0 48px rgba(16, 185, 129, 0.9);
          }
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .quantum-float {
          animation: quantumFloat 10s ease-in-out infinite;
        }

        .neon-pulse {
          animation: neonPulse 4s ease-in-out infinite;
        }

        .gradient-shift {
          animation: gradientShift 6s ease infinite;
          background-size: 200% 200%;
        }
      `}</style>
    </div>
  )
}
