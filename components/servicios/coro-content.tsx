"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Mail,
  Lock,
  Eye,
  AlertTriangle,
  CheckCircle,
  Users,
  Globe,
  Zap,
  Award,
  TrendingUp,
  Phone,
  MessageCircle,
} from "lucide-react"
import Link from "next/link"

export default function CoroContent() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const servicios = [
    {
      icon: Mail,
      title: "Email Security",
      description: "Protección avanzada contra phishing, malware y amenazas por correo electrónico",
      features: [
        "Filtrado de spam avanzado",
        "Detección de phishing en tiempo real",
        "Protección contra malware",
        "Análisis de enlaces maliciosos",
      ],
    },
    {
      icon: Shield,
      title: "Endpoint Protection",
      description: "Seguridad completa para todos los dispositivos de tu empresa",
      features: [
        "Antivirus de nueva generación",
        "Detección de comportamiento",
        "Protección contra ransomware",
        "Gestión centralizada",
      ],
    },
    {
      icon: Eye,
      title: "Threat Detection",
      description: "Monitoreo 24/7 y detección proactiva de amenazas",
      features: [
        "Monitoreo continuo",
        "Análisis de comportamiento",
        "Alertas en tiempo real",
        "Respuesta automatizada",
      ],
    },
    {
      icon: Lock,
      title: "Data Protection",
      description: "Protección y cifrado de datos sensibles empresariales",
      features: ["Cifrado de datos", "Control de acceso", "Prevención de pérdida de datos", "Cumplimiento normativo"],
    },
  ]

  const beneficios = [
    {
      icon: TrendingUp,
      title: "99.9% de Efectividad",
      description: "Bloqueo de amenazas con precisión excepcional",
    },
    {
      icon: Zap,
      title: "Implementación Rápida",
      description: "Configuración en menos de 24 horas",
    },
    {
      icon: Users,
      title: "Soporte Especializado",
      description: "Equipo de expertos disponible 24/7",
    },
    {
      icon: Globe,
      title: "Cobertura Global",
      description: "Protección en más de 100 países",
    },
  ]

  const estadisticas = [
    { numero: "500K+", label: "Empresas Protegidas" },
    { numero: "99.9%", label: "Efectividad" },
    { numero: "24/7", label: "Monitoreo" },
    { numero: "<1min", label: "Tiempo de Respuesta" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2C56]/10 to-[#2FB8EC]/10" />

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#2FB8EC]/20 rounded-full"
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + i * 0.2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.1,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-[#2FB8EC]/10 text-[#0A2C56] border-[#2FB8EC]/20">
              <Award className="w-4 h-4 mr-2" />
              Socio Oficial de Coro Cybersecurity
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold text-[#0A2C56] mb-6">
              Ciberseguridad
              <span className="text-[#2FB8EC]"> Empresarial</span>
              <br />
              con Coro
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Como socio oficial de Coro Cybersecurity, ofrecemos las soluciones más avanzadas en protección
              empresarial. Protege tu negocio con tecnología de vanguardia y el respaldo de expertos certificados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#0A2C56] hover:bg-[#2FB8EC] text-white px-8 py-4 text-lg">
                <Shield className="w-5 h-5 mr-2" />
                Evaluar mi Seguridad
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-[#0A2C56] text-[#0A2C56] hover:bg-[#0A2C56] hover:text-white px-8 py-4 text-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Consulta Gratuita
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Estadísticas */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {estadisticas.map((stat, index) => (
              <motion.div key={index} className="text-center" variants={fadeInUp}>
                <div className="text-4xl md:text-5xl font-bold text-[#0A2C56] mb-2">{stat.numero}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Servicios Principales */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-[#0A2C56] mb-6">Soluciones de Ciberseguridad</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Protección integral con las tecnologías más avanzadas del mercado
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {servicios.map((servicio, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-white/70 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-[#2FB8EC]/10 rounded-lg flex items-center justify-center mr-4">
                        <servicio.icon className="w-6 h-6 text-[#2FB8EC]" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#0A2C56]">{servicio.title}</h3>
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed">{servicio.description}</p>

                    <ul className="space-y-3">
                      {servicio.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-[#2FB8EC] mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC] text-white">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">¿Por Qué Elegir Coro con Karpentter?</h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              La combinación perfecta entre tecnología avanzada y experiencia local
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {beneficios.map((beneficio, index) => (
              <motion.div key={index} className="text-center" variants={fadeInUp}>
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <beneficio.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{beneficio.title}</h3>
                <p className="opacity-90">{beneficio.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Proceso de Implementación */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-[#0A2C56] mb-6">Proceso de Implementación</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Implementación rápida y sin interrupciones en tu operación
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                paso: "01",
                titulo: "Evaluación",
                descripcion: "Análisis completo de tu infraestructura actual y identificación de vulnerabilidades",
              },
              {
                paso: "02",
                titulo: "Configuración",
                descripcion: "Implementación personalizada de las soluciones Coro según tus necesidades específicas",
              },
              {
                paso: "03",
                titulo: "Monitoreo",
                descripcion: "Supervisión continua 24/7 y soporte especializado de nuestro equipo certificado",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="h-full border-0 bg-white/70 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-[#2FB8EC] text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                      {item.paso}
                    </div>
                    <h3 className="text-2xl font-bold text-[#0A2C56] mb-4">{item.titulo}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.descripcion}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <AlertTriangle className="w-16 h-16 text-[#2FB8EC] mx-auto mb-6" />

            <h2 className="text-4xl font-bold text-[#0A2C56] mb-6">No Esperes a Ser Víctima de un Ciberataque</h2>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              El 60% de las pequeñas empresas cierran dentro de 6 meses después de un ciberataque. Protege tu negocio
              hoy con las soluciones más avanzadas del mercado.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#0A2C56] hover:bg-[#2FB8EC] text-white px-8 py-4 text-lg">
                <Shield className="w-5 h-5 mr-2" />
                Evaluación Gratuita
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-[#0A2C56] text-[#0A2C56] hover:bg-[#0A2C56] hover:text-white px-8 py-4 text-lg"
                asChild
              >
                <Link href="/contact">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Contactar Experto
                </Link>
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-[#2FB8EC]" />
                Sin compromiso
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-[#2FB8EC]" />
                Respuesta en 24h
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-[#2FB8EC]" />
                Expertos certificados
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
