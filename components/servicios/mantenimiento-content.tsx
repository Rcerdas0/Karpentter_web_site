"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Settings,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Wrench,
  Monitor,
  Database,
  Zap,
  HeadphonesIcon,
  FileText,
} from "lucide-react"

export default function MantenimientoContent() {
  const [activeTab, setActiveTab] = useState("preventivo")

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const services = [
    {
      icon: Settings,
      title: "Mantenimiento Preventivo",
      description: "Revisiones programadas para prevenir problemas antes de que ocurran",
      features: ["Auditorías mensuales", "Optimización de rendimiento", "Limpieza de datos"],
    },
    {
      icon: AlertTriangle,
      title: "Mantenimiento Correctivo",
      description: "Resolución rápida de incidencias y problemas técnicos",
      features: ["Respuesta en menos de 2 horas", "Diagnóstico especializado", "Reparación inmediata"],
    },
    {
      icon: TrendingUp,
      title: "Optimización Continua",
      description: "Mejoras constantes en el rendimiento y funcionalidad del sistema",
      features: ["Análisis de uso", "Recomendaciones de mejora", "Implementación de optimizaciones"],
    },
    {
      icon: Shield,
      title: "Seguridad y Respaldos",
      description: "Protección integral de datos y sistemas de respaldo automático",
      features: ["Respaldos automáticos diarios", "Monitoreo de seguridad", "Recuperación de datos"],
    },
  ]

  const plans = [
    {
      name: "Básico",
      price: "$99",
      period: "/mes",
      description: "Ideal para pequeñas empresas",
      features: [
        "Soporte técnico en horario laboral",
        "Actualizaciones automáticas",
        "Respaldos semanales",
        "Monitoreo básico",
        "1 hora de consultoría mensual",
      ],
      popular: false,
    },
    {
      name: "Profesional",
      price: "$199",
      period: "/mes",
      description: "Perfecto para empresas en crecimiento",
      features: [
        "Soporte técnico 24/7",
        "Actualizaciones prioritarias",
        "Respaldos diarios",
        "Monitoreo avanzado",
        "3 horas de consultoría mensual",
        "Optimización trimestral",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$399",
      period: "/mes",
      description: "Para grandes organizaciones",
      features: [
        "Soporte dedicado 24/7",
        "Actualizaciones personalizadas",
        "Respaldos en tiempo real",
        "Monitoreo empresarial",
        "Consultoría ilimitada",
        "Optimización mensual",
        "SLA garantizado",
      ],
      popular: false,
    },
  ]

  const maintenanceTypes = {
    preventivo: {
      title: "Mantenimiento Preventivo",
      description: "Evitamos problemas antes de que ocurran",
      items: [
        { icon: Database, title: "Optimización de Base de Datos", desc: "Limpieza y optimización regular" },
        { icon: Monitor, title: "Monitoreo de Rendimiento", desc: "Supervisión continua del sistema" },
        { icon: FileText, title: "Auditorías de Seguridad", desc: "Revisiones periódicas de seguridad" },
        { icon: Zap, title: "Actualizaciones Programadas", desc: "Instalación de mejoras y parches" },
      ],
    },
    correctivo: {
      title: "Mantenimiento Correctivo",
      description: "Solucionamos problemas de manera inmediata",
      items: [
        { icon: AlertTriangle, title: "Resolución de Incidencias", desc: "Atención inmediata a problemas críticos" },
        { icon: Wrench, title: "Reparación de Errores", desc: "Corrección de bugs y fallos del sistema" },
        { icon: HeadphonesIcon, title: "Soporte Técnico", desc: "Asistencia especializada cuando la necesite" },
        { icon: Settings, title: "Configuración y Ajustes", desc: "Optimización de configuraciones" },
      ],
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC] opacity-5"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-[#2FB8EC]/10 text-[#0A2C56] border-[#2FB8EC]/20 animate-fade-in-up">
              Servicios de Mantenimiento
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-[#0A2C56] mb-6 animate-fade-in-up animation-delay-200">
              Mantenimiento <span className="text-[#2FB8EC]">Profesional</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-400">
              Mantenga su sistema Karpentter funcionando de manera óptima con nuestros servicios profesionales de
              mantenimiento, soporte técnico y optimización continua.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
              <Button
                size="lg"
                className="bg-[#0A2C56] hover:bg-[#2FB8EC] text-white px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
              >
                Contratar Mantenimiento
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-[#0A2C56] text-[#0A2C56] hover:bg-[#0A2C56] hover:text-white px-8 py-4 text-lg transition-all duration-300"
              >
                Consulta Gratuita
              </Button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-[#2FB8EC]/10 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-[#0A2C56]/10 rounded-full animate-float animation-delay-1000"></div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-[#0A2C56] text-center mb-12 animate-fade-in-up">
            Nuestros Servicios de Mantenimiento
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-[#2FB8EC]/10 rounded-lg group-hover:bg-[#2FB8EC]/20 transition-colors">
                      <service.icon className="h-6 w-6 text-[#0A2C56]" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[#0A2C56] mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-1">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-3 w-3 text-[#2FB8EC]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Types */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#0A2C56]/5 to-[#2FB8EC]/5">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-[#0A2C56] text-center mb-12 animate-fade-in-up">
            Tipos de Mantenimiento
          </h2>

          <div className="flex justify-center mb-8">
            <div className="flex gap-4">
              {Object.keys(maintenanceTypes).map((type) => (
                <Button
                  key={type}
                  variant={activeTab === type ? "default" : "outline"}
                  onClick={() => setActiveTab(type)}
                  className={`transition-all duration-300 ${
                    activeTab === type
                      ? "bg-[#0A2C56] text-white"
                      : "border-[#0A2C56] text-[#0A2C56] hover:bg-[#0A2C56] hover:text-white"
                  }`}
                >
                  {maintenanceTypes[type].title}
                </Button>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 animate-fade-in-up">
              <h3 className="text-2xl font-semibold text-[#0A2C56] mb-4">{maintenanceTypes[activeTab].title}</h3>
              <p className="text-gray-600">{maintenanceTypes[activeTab].description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {maintenanceTypes[activeTab].items.map((item, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-[#2FB8EC]/10 rounded-lg group-hover:bg-[#2FB8EC]/20 transition-colors">
                        <item.icon className="h-5 w-5 text-[#0A2C56]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#0A2C56] mb-2">{item.title}</h4>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-[#0A2C56] text-center mb-12 animate-fade-in-up">
            Planes de Mantenimiento
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative group hover:shadow-xl transition-all duration-300 border-0 shadow-lg animate-fade-in-up ${
                  plan.popular ? "ring-2 ring-[#2FB8EC] scale-105" : ""
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#2FB8EC] text-white">
                    Más Popular
                  </Badge>
                )}
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-[#0A2C56] mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-4">{plan.description}</p>
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold text-[#0A2C56]">{plan.price}</span>
                      <span className="text-gray-600 ml-1">{plan.period}</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-[#2FB8EC] flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full transition-all duration-300 ${
                      plan.popular
                        ? "bg-[#2FB8EC] hover:bg-[#0A2C56] text-white"
                        : "bg-[#0A2C56] hover:bg-[#2FB8EC] text-white"
                    }`}
                  >
                    Seleccionar Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC]">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 animate-fade-in-up">
            ¿Necesita Mantenimiento Personalizado?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Contáctenos para crear un plan de mantenimiento adaptado a las necesidades específicas de su empresa
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-[#0A2C56] hover:bg-gray-100 px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
            >
              Solicitar Cotización
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#0A2C56] px-8 py-4 text-lg transition-all duration-300"
            >
              Hablar con Especialista
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
