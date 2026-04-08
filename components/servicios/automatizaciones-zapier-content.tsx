"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Zap,
  ArrowRight,
  CheckCircle,
  Clock,
  TrendingUp,
  Users,
  Mail,
  Calendar,
  FileText,
  Database,
  BarChart3,
  Shield,
  Target,
  Workflow,
  Bot,
  Sparkles,
  Rocket,
  Brain,
  Phone,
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

export default function AutomatizacionesZapierContent() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const automatizaciones = [
    {
      icon: <Mail className="h-8 w-8" />,
      title: "Notificaciones Automáticas",
      description: "Recibe alertas por email o Slack cuando se generen facturas, vencimientos o cambios importantes",
      apps: ["Gmail", "Slack", "Microsoft Teams", "WhatsApp"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Sincronización de Datos",
      description: "Mantén tus datos sincronizados entre Karpentter y tus CRM, ERP o sistemas de gestión",
      apps: ["Salesforce", "HubSpot", "Monday.com", "Airtable"],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Generación de Reportes",
      description: "Crea y envía reportes financieros automáticamente a Google Sheets, Excel o tu dashboard",
      apps: ["Google Sheets", "Excel", "Power BI", "Tableau"],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Programación de Tareas",
      description: "Automatiza recordatorios de pagos, citas con clientes y seguimiento de procesos",
      apps: ["Google Calendar", "Calendly", "Outlook", "Todoist"],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Análisis y Métricas",
      description: "Envía datos financieros automáticamente a herramientas de análisis y dashboards",
      apps: ["Google Analytics", "Mixpanel", "Looker", "Grafana"],
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Gestión de Clientes",
      description: "Sincroniza información de clientes y facturas con tu CRM automáticamente",
      apps: ["Pipedrive", "Zoho CRM", "Freshworks", "Copper"],
      color: "from-teal-500 to-cyan-500",
    },
  ]

  const beneficios = [
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Ahorro de Tiempo",
      description: "Reduce hasta 80% el tiempo en tareas repetitivas",
      stat: "80%",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Mayor Productividad",
      description: "Aumenta la eficiencia de tu equipo significativamente",
      stat: "3x",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Menos Errores",
      description: "Elimina errores humanos en procesos manuales",
      stat: "95%",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Mejor Precisión",
      description: "Datos más precisos y actualizados en tiempo real",
      stat: "99%",
    },
  ]

  const procesosPopulares = [
    "Envío automático de facturas por email",
    "Sincronización de clientes con CRM",
    "Backup automático de datos contables",
    "Notificaciones de vencimientos de pagos",
    "Generación de reportes mensuales",
    "Actualización de inventarios en tiempo real",
    "Alertas de flujo de caja bajo",
    "Integración con bancos para conciliación",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated cursor follower */}
      <motion.div
        className="fixed w-6 h-6 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />

      <FloatingParticles />

      {/* Hero Section */}
      <motion.section
        className="relative py-32 px-6 text-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge className="mb-6 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] text-white border-0 px-6 py-2 text-lg">
              <Zap className="mr-2 h-5 w-5" />
              Automatización Inteligente
            </Badge>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-8xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#2FB8EC] via-white to-[#0A2C56]"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Automatizaciones con{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56]">Zapier</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-3xl mb-12 text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Conecta Karpentter con más de{" "}
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#2FB8EC] to-white font-bold"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              5,000 aplicaciones
            </motion.span>{" "}
            y automatiza tus procesos empresariales para trabajar más inteligentemente
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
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
              Comenzar Automatización
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#2FB8EC] text-[#2FB8EC] hover:bg-[#2FB8EC] hover:text-white px-8 py-4 text-lg backdrop-blur-sm bg-white/10 shadow-2xl"
            >
              <Phone className="mr-3 h-6 w-6" />
              Consulta Gratuita
              <Brain className="ml-3 h-6 w-6" />
            </Button>
          </motion.div>
        </div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-20 w-20 h-20 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] rounded-full opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-16 h-16 bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC] rounded-full opacity-20"
          animate={{
            y: [0, 20, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </motion.section>

      {/* Automatizaciones Section */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#2FB8EC] to-white">
              Tipos de Automatizaciones
            </h2>
            <p className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
              Descubre las diferentes formas en que podemos automatizar tus procesos empresariales
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {automatizaciones.map((auto, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, rotateY: 5 }}
                style={{ perspective: "1000px" }}
              >
                <GlassCard className="h-full group relative overflow-hidden">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${auto.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  <CardHeader className="relative z-10">
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div
                        className={`p-3 bg-gradient-to-r ${auto.color} rounded-xl shadow-lg`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        {auto.icon}
                      </motion.div>
                      <CardTitle className="text-xl font-bold text-white">{auto.title}</CardTitle>
                    </div>
                    <CardDescription className="text-blue-200 leading-relaxed">{auto.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <h4 className="font-semibold text-[#2FB8EC] mb-3">Aplicaciones compatibles:</h4>
                    <div className="flex flex-wrap gap-2">
                      {auto.apps.map((app, appIndex) => (
                        <motion.div
                          key={appIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: appIndex * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <Badge className="bg-white/10 text-blue-100 border-white/20">{app}</Badge>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      className="mt-6 p-3 bg-white/5 rounded-lg border border-white/10"
                      whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center gap-2 text-yellow-400">
                        <Sparkles className="h-4 w-4" />
                        <span className="text-sm font-semibold">Configuración Incluida</span>
                      </div>
                    </motion.div>
                  </CardContent>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Beneficios Section */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-[#2FB8EC]">
              Beneficios Comprobados
            </h2>
            <p className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
              Resultados reales que nuestros clientes experimentan con las automatizaciones
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {beneficios.map((beneficio, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <GlassCard className="text-center p-8 h-full">
                  <motion.div
                    className="mx-auto mb-6 p-4 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] rounded-full w-fit"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {beneficio.icon}
                  </motion.div>

                  <motion.div
                    className="text-4xl font-bold text-[#2FB8EC] mb-4"
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  >
                    {beneficio.stat}
                  </motion.div>

                  <h3 className="text-xl font-bold text-white mb-3">{beneficio.title}</h3>
                  <p className="text-blue-200">{beneficio.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Procesos Populares Section */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC]">
              Automatizaciones Más Populares
            </h2>
            <p className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
              Los procesos que más automatizamos para nuestros clientes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {procesosPopulares.map((proceso, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
              >
                <GlassCard className="p-6">
                  <div className="flex items-center gap-4">
                    <motion.div
                      className="p-2 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] rounded-lg"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <CheckCircle className="h-6 w-6 text-white" />
                    </motion.div>
                    <span className="text-white font-medium">{proceso}</span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-24 px-6 relative z-10 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2C56]/80 via-[#2FB8EC]/80 to-[#0A2C56]/80" />
        <motion.div
          className="container mx-auto text-center relative z-10"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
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
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-[#2FB8EC]">
              ¿Listo para Automatizar?
            </h2>
          </motion.div>

          <motion.p
            className="text-xl mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 2 }}
          >
            Nuestro equipo de expertos te ayudará a identificar y configurar las automatizaciones perfectas para tu
            empresa.{" "}
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#2FB8EC] to-white font-bold"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              ¡Comienza hoy mismo!
            </motion.span>
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center mb-8"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] hover:from-[#0A2C56] hover:to-[#2FB8EC] text-white px-10 py-5 text-xl font-bold rounded-2xl shadow-2xl relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8 }}
              />
              <Workflow className="mr-3 h-6 w-6" />
              Configurar Automatizaciones
              <Rocket className="ml-3 h-6 w-6" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#2FB8EC] text-[#2FB8EC] hover:bg-[#2FB8EC] hover:text-white px-10 py-5 text-xl font-bold rounded-2xl backdrop-blur-sm bg-white/10 shadow-2xl"
            >
              <Phone className="mr-3 h-6 w-6" />
              Consulta Gratuita
              <Bot className="ml-3 h-6 w-6" />
            </Button>
          </motion.div>

          <motion.p
            className="text-sm text-blue-300 flex items-center justify-center gap-4 flex-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.4 }}
          >
            <span className="flex items-center gap-1">
              <Sparkles className="h-4 w-4" />
              Configuración gratuita
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-4 w-4" />
              Sin compromisos
            </span>
            <span className="flex items-center gap-1">
              <Zap className="h-4 w-4" />
              Resultados inmediatos
            </span>
          </motion.p>
        </motion.div>
      </motion.section>
    </div>
  )
}
