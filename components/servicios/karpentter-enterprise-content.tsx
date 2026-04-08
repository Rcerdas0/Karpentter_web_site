"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Users,
  BarChart3,
  Shield,
  Globe,
  Zap,
  CheckCircle,
  ArrowRight,
  Star,
  TrendingUp,
  Database,
  Settings,
  Lock,
  Cloud,
} from "lucide-react"

export default function KarpentterEnterpriseContent() {
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const features = [
    {
      icon: Building2,
      title: "Gestión Multi-Sucursal",
      description: "Administre múltiples ubicaciones desde una plataforma centralizada",
    },
    {
      icon: Users,
      title: "Gestión Avanzada de Usuarios",
      description: "Control granular de permisos y roles para equipos grandes",
    },
    {
      icon: BarChart3,
      title: "Reportes Empresariales",
      description: "Dashboards ejecutivos y reportes personalizables en tiempo real",
    },
    {
      icon: Shield,
      title: "Seguridad Empresarial",
      description: "Cifrado avanzado, auditorías y cumplimiento normativo",
    },
    {
      icon: Globe,
      title: "Operaciones Globales",
      description: "Soporte para múltiples monedas, idiomas y regulaciones",
    },
    {
      icon: Zap,
      title: "Automatización Avanzada",
      description: "Workflows complejos y automatización de procesos empresariales",
    },
  ]

  const modules = [
    {
      name: "Contabilidad Empresarial",
      description: "Sistema contable completo con consolidación multi-entidad",
      features: ["Consolidación financiera", "Contabilidad por centros de costo", "Reportes NIIF"],
    },
    {
      name: "Gestión de Proyectos",
      description: "Administración completa de proyectos empresariales",
      features: ["Planificación de recursos", "Seguimiento de rentabilidad", "Gestión de equipos"],
    },
    {
      name: "CRM Empresarial",
      description: "Gestión avanzada de relaciones con clientes",
      features: ["Segmentación avanzada", "Automatización de marketing", "Análisis predictivo"],
    },
    {
      name: "Business Intelligence",
      description: "Análisis avanzado de datos empresariales",
      features: ["Dashboards ejecutivos", "Análisis predictivo", "KPIs personalizados"],
    },
  ]

  const benefits = [
    "Escalabilidad ilimitada para crecimiento empresarial",
    "Integración con sistemas empresariales existentes",
    "Soporte técnico 24/7 con SLA garantizado",
    "Implementación y migración asistida",
    "Capacitación especializada para equipos",
    "Cumplimiento normativo automático",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC] opacity-5"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-[#2FB8EC]/10 text-[#0A2C56] border-[#2FB8EC]/20 animate-fade-in-up">
              Solución Empresarial
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-[#0A2C56] mb-6 animate-fade-in-up animation-delay-200">
              Karpentter <span className="text-[#2FB8EC]">Enterprise</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-400">
              La solución empresarial más completa para grandes organizaciones. ERP avanzado, contabilidad empresarial y
              gestión integral en una sola plataforma.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
              <Button
                size="lg"
                className="bg-[#0A2C56] hover:bg-[#2FB8EC] text-white px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
              >
                Solicitar Demo Empresarial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-[#0A2C56] text-[#0A2C56] hover:bg-[#0A2C56] hover:text-white px-8 py-4 text-lg transition-all duration-300"
              >
                Hablar con Consultor
              </Button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-[#2FB8EC]/10 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-[#0A2C56]/10 rounded-full animate-float animation-delay-1000"></div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 px-6 border-b border-gray-200">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { id: "overview", label: "Visión General" },
              { id: "modules", label: "Módulos" },
              { id: "features", label: "Características" },
              { id: "implementation", label: "Implementación" },
            ].map((tab, index) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "outline"}
                onClick={() => setActiveTab(tab.id)}
                className={`transition-all duration-300 animate-fade-in-up ${
                  activeTab === tab.id
                    ? "bg-[#0A2C56] text-white"
                    : "border-[#0A2C56] text-[#0A2C56] hover:bg-[#0A2C56] hover:text-white"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          {activeTab === "overview" && (
            <div className="space-y-20">
              {/* Features Grid */}
              <div>
                <h2 className="text-3xl font-bold text-[#0A2C56] text-center mb-12 animate-fade-in-up">
                  Características Empresariales
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {features.map((feature, index) => (
                    <Card
                      key={index}
                      className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-105 animate-fade-in-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center mb-4">
                          <div className="p-3 bg-[#2FB8EC]/10 rounded-lg group-hover:bg-[#2FB8EC]/20 transition-colors">
                            <feature.icon className="h-6 w-6 text-[#0A2C56]" />
                          </div>
                        </div>
                        <h3 className="text-xl font-semibold text-[#0A2C56] mb-2">{feature.title}</h3>
                        <p className="text-gray-600">{feature.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-gradient-to-r from-[#0A2C56]/5 to-[#2FB8EC]/5 rounded-2xl p-8">
                <h2 className="text-3xl font-bold text-[#0A2C56] text-center mb-12 animate-fade-in-up">
                  Beneficios Empresariales
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 animate-fade-in-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "modules" && (
            <div>
              <h2 className="text-3xl font-bold text-[#0A2C56] text-center mb-12 animate-fade-in-up">
                Módulos Empresariales
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {modules.map((module, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg animate-fade-in-up"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <CardContent className="p-8">
                      <h3 className="text-2xl font-semibold text-[#0A2C56] mb-4">{module.name}</h3>
                      <p className="text-gray-600 mb-6">{module.description}</p>
                      <ul className="space-y-2">
                        {module.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-[#2FB8EC]" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "features" && (
            <div className="space-y-12">
              <h2 className="text-3xl font-bold text-[#0A2C56] text-center mb-12 animate-fade-in-up">
                Características Técnicas Avanzadas
              </h2>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 animate-fade-in-up">
                  <h3 className="text-2xl font-semibold text-[#0A2C56]">Arquitectura Empresarial</h3>
                  <div className="space-y-4">
                    {[
                      { icon: Database, text: "Base de datos distribuida y replicación" },
                      { icon: Cloud, text: "Infraestructura cloud escalable" },
                      { icon: Lock, text: "Seguridad de nivel empresarial" },
                      { icon: Settings, text: "APIs robustas para integraciones" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <item.icon className="h-5 w-5 text-[#2FB8EC]" />
                        <span className="text-gray-700">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative animate-fade-in-up animation-delay-300">
                  <div className="w-full h-64 bg-gradient-to-br from-[#0A2C56] to-[#2FB8EC] rounded-2xl flex items-center justify-center">
                    <TrendingUp className="h-24 w-24 text-white opacity-80" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "implementation" && (
            <div className="space-y-12">
              <h2 className="text-3xl font-bold text-[#0A2C56] text-center mb-12 animate-fade-in-up">
                Proceso de Implementación
              </h2>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    step: "1",
                    title: "Análisis y Planificación",
                    description: "Evaluación completa de necesidades empresariales y diseño de arquitectura",
                  },
                  {
                    step: "2",
                    title: "Implementación Gradual",
                    description: "Despliegue por fases con migración de datos y configuración personalizada",
                  },
                  {
                    step: "3",
                    title: "Capacitación y Soporte",
                    description: "Entrenamiento especializado y soporte continuo post-implementación",
                  },
                ].map((phase, index) => (
                  <Card
                    key={index}
                    className="text-center group hover:shadow-xl transition-all duration-300 border-0 shadow-lg animate-fade-in-up"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-[#2FB8EC] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform">
                        {phase.step}
                      </div>
                      <h3 className="text-xl font-semibold text-[#0A2C56] mb-4">{phase.title}</h3>
                      <p className="text-gray-600">{phase.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC]">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 animate-fade-in-up">
            ¿Listo para Transformar su Empresa?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Descubra cómo Karpentter Enterprise puede revolucionar la gestión de su organización
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-[#0A2C56] hover:bg-gray-100 px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
            >
              Solicitar Demo Personalizada
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#0A2C56] px-8 py-4 text-lg transition-all duration-300"
            >
              Descargar Brochure
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
