"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Code2,
  Smartphone,
  Database,
  Shield,
  Zap,
  Users,
  CheckCircle,
  ArrowRight,
  Globe,
  Cog,
  BarChart3,
  Lock,
} from "lucide-react"

// Add these animation classes (you can add them to a CSS file or use Tailwind's arbitrary values)
const animationClasses = `
  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
    
  }
  
  @keyframes slide-in-left {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-15px);
    }
  }
  
  @keyframes spin-slow {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes bounce-slow {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-20px);
    }
  }
  
  .animate-fade-in-up {
    animation: fade-in-up 0.8s ease-out;
  }
  
  .animate-slide-in-left {
    animation: slide-in-left 0.8s ease-out;
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  .animate-spin-slow {
    animation: spin-slow 12s linear infinite;
  }
  
  .animate-bounce-slow {
    animation: bounce-slow 4s ease-in-out infinite;
  }
  
  .delay-300 {
    animation-delay: 300ms;
  }
`

export default function DesarrolloAplicacionesWebContent() {
  const [activeTab, setActiveTab] = useState("overview")

  // Scroll to top on component mount and add entrance animations
  useEffect(() => {
    window.scrollTo(0, 0)

    // Add entrance animations to elements
    const animateElements = document.querySelectorAll(".animate-on-load")
    animateElements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add("animate-fade-in-up")
      }, index * 100)
    })
  }, [])

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [activeTab])

  // Add animation styles
  useEffect(() => {
    const style = document.createElement("style")
    style.textContent = `
    ${animationClasses}
    
    .animate-on-load {
      opacity: 0;
      transform: translateY(30px);
    }
    
    .animate-fade-in-up {
      animation: fade-in-up 0.8s ease-out forwards;
    }
    
    .animate-slide-in-right {
      animation: slide-in-right 0.8s ease-out forwards;
    }
    
    @keyframes slide-in-right {
      from {
        opacity: 0;
        transform: translateX(30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    .stagger-animation {
      animation-delay: var(--delay, 0ms);
    }
  `
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [])

  const features = [
    {
      icon: Code2,
      title: "Desarrollo Frontend Moderno",
      description: "Interfaces de usuario intuitivas y responsivas utilizando las últimas tecnologías web.",
    },
    {
      icon: Database,
      title: "Backend Robusto",
      description: "Arquitecturas escalables y seguras para manejar datos y procesos empresariales complejos.",
    },
    {
      icon: Smartphone,
      title: "Diseño Responsivo",
      description: "Aplicaciones que funcionan perfectamente en todos los dispositivos y tamaños de pantalla.",
    },
    {
      icon: Shield,
      title: "Seguridad Avanzada",
      description: "Implementación de las mejores prácticas de seguridad para proteger datos sensibles.",
    },
    {
      icon: Zap,
      title: "Integración con Karpentter",
      description: "Conexión perfecta con tu ecosistema Karpentter para automatización completa.",
    },
    {
      icon: Users,
      title: "Gestión de Usuarios",
      description: "Sistemas de autenticación y autorización personalizados según tus necesidades.",
    },
  ]

  const benefits = [
    "Soluciones 100% personalizadas a tus procesos",
    "Integración nativa con Karpentter",
    "Escalabilidad empresarial",
    "Soporte técnico especializado",
    "Actualizaciones y mantenimiento incluido",
    "Capacitación del equipo",
  ]

  const technologies = [
    { name: "React/Next.js", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "TypeScript", category: "Lenguaje" },
    { name: "PostgreSQL", category: "Base de Datos" },
    { name: "MongoDB", category: "Base de Datos" },
    { name: "AWS/Azure", category: "Cloud" },
    { name: "Docker", category: "DevOps" },
    { name: "API REST/GraphQL", category: "Integración" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <Badge variant="outline" className="mb-4 bg-white/50 animate-on-load">
            Desarrollo Web Personalizado
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 animate-on-load">
            Aplicaciones Web
            <span className="text-[#2FB8EC] block">Personalizadas</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto animate-on-load">
            Desarrollamos soluciones web a medida que complementan perfectamente tu ecosistema Karpentter, desde sitios
            web estáticos con animaciones impactantes hasta tiendas en línea completas con pasarelas de pago y
            aplicaciones empresariales personalizadas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-on-load">
            <Button
              size="lg"
              className="bg-[#0A2C56] hover:bg-[#2FB8EC] text-white transform hover:scale-105 transition-all duration-300"
            >
              Solicitar Consulta
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="transform hover:scale-105 transition-all duration-300">
              Ver Casos de Éxito
            </Button>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="px-6 mb-12">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-8 animate-on-load">
            {[
              { id: "overview", label: "Visión General" },
              { id: "features", label: "Características" },
              { id: "websites", label: "Sitios Web" },
              { id: "integration", label: "Integración Karpentter" },
              { id: "process", label: "Proceso" },
            ].map((tab, index) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "outline"}
                onClick={() => setActiveTab(tab.id)}
                className={`${activeTab === tab.id ? "bg-[#0A2C56] text-white" : ""} transform hover:scale-105 transition-all duration-300 stagger-animation`}
                style={{ "--delay": `${index * 100}ms` } as React.CSSProperties}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="px-6 pb-16">
        <div className="container mx-auto">
          {activeTab === "overview" && (
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Soluciones Web que Potencian tu Negocio</h2>
                <p className="text-gray-600 mb-6">
                  Nuestro servicio de desarrollo de aplicaciones web personalizadas está diseñado para complementar y
                  extender las capacidades de Karpentter, creando soluciones específicas que se adaptan perfectamente a
                  tus procesos empresariales únicos.
                </p>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-6 text-center">
                  <Globe className="h-12 w-12 text-[#2FB8EC] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Web Apps</h3>
                  <p className="text-sm text-gray-600">Aplicaciones web completas</p>
                </Card>
                <Card className="p-6 text-center">
                  <Cog className="h-12 w-12 text-[#2FB8EC] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Automatización</h3>
                  <p className="text-sm text-gray-600">Procesos automatizados</p>
                </Card>
                <Card className="p-6 text-center">
                  <BarChart3 className="h-12 w-12 text-[#2FB8EC] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Analytics</h3>
                  <p className="text-sm text-gray-600">Dashboards personalizados</p>
                </Card>
                <Card className="p-6 text-center">
                  <Lock className="h-12 w-12 text-[#2FB8EC] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Seguridad</h3>
                  <p className="text-sm text-gray-600">Protección avanzada</p>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "features" && (
            <div>
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Características Principales</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <Card
                    key={index}
                    className="p-6 hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 animate-on-load stagger-animation"
                    style={{ "--delay": `${index * 150}ms` } as React.CSSProperties}
                  >
                    <CardHeader className="pb-4">
                      <feature.icon className="h-12 w-12 text-[#2FB8EC] mb-4 transform group-hover:rotate-12 transition-transform duration-300" />
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-600">{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "integration" && (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                Integración Perfecta con Karpentter
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-8">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Zap className="h-6 w-6 text-[#2FB8EC]" />
                      Automatización Extendida
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Nuestras aplicaciones web se conectan directamente con Karpentter para:
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Sincronización de datos en tiempo real</li>
                      <li>• Workflows automatizados personalizados</li>
                      <li>• Reportes y dashboards integrados</li>
                      <li>• Notificaciones y alertas automáticas</li>
                    </ul>
                  </CardContent>
                </Card>
                <Card className="p-8">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Database className="h-6 w-6 text-[#2FB8EC]" />
                      Datos Unificados
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">Acceso centralizado a toda tu información empresarial:</p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Base de datos única y consistente</li>
                      <li>• APIs seguras para intercambio de datos</li>
                      <li>• Backup y recuperación automática</li>
                      <li>• Escalabilidad según crecimiento</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "process" && (
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Nuestro Proceso de Desarrollo</h2>
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  {
                    step: "01",
                    title: "Análisis",
                    description: "Evaluamos tus procesos actuales y identificamos oportunidades de mejora.",
                  },
                  {
                    step: "02",
                    title: "Diseño",
                    description: "Creamos prototipos y wireframes que se alineen con tu flujo de trabajo.",
                  },
                  {
                    step: "03",
                    title: "Desarrollo",
                    description: "Construimos la aplicación con las mejores prácticas y tecnologías modernas.",
                  },
                  {
                    step: "04",
                    title: "Integración",
                    description: "Conectamos la aplicación con Karpentter y realizamos pruebas exhaustivas.",
                  },
                ].map((phase, index) => (
                  <Card key={index} className="p-6 text-center relative">
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-[#2FB8EC] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                        {phase.step}
                      </div>
                    </div>
                    <CardHeader className="pt-8">
                      <CardTitle className="text-lg">{phase.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{phase.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "websites" && (
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Sitios Web Profesionales</h2>

              {/* 3D Animation Section */}
              <div className="relative h-64 md:h-96 mb-16 rounded-xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A2C56]/90 to-[#2FB8EC]/90 z-10 opacity-60"></div>
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">Diseño Web Impactante</h3>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto">
                      Creamos experiencias digitales que destacan tu marca
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 z-0">
                  <div className="w-full h-full bg-[#0A2C56] relative overflow-hidden">
                    {/* Animated 3D Elements */}
                    <div className="absolute w-40 h-40 md:w-64 md:h-64 bg-[#2FB8EC]/30 rounded-full blur-2xl top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
                    <div
                      className="absolute w-32 h-32 md:w-48 md:h-48 bg-[#0A2C56]/40 rounded-full blur-xl top-1/3 right-1/4 animate-pulse"
                      style={{ animationDelay: "1s" }}
                    ></div>
                    <div
                      className="absolute w-24 h-24 md:w-40 md:h-40 bg-white/20 rounded-full blur-xl bottom-1/4 right-1/3 animate-pulse"
                      style={{ animationDelay: "1.5s" }}
                    ></div>

                    {/* Floating 3D Objects */}
                    <div className="absolute top-1/4 left-1/4 w-16 h-16 md:w-24 md:h-24">
                      <div className="w-full h-full relative animate-float">
                        <div className="absolute inset-0 bg-[#2FB8EC] rounded-lg transform rotate-45 animate-spin-slow"></div>
                      </div>
                    </div>

                    <div className="absolute bottom-1/4 right-1/4 w-12 h-12 md:w-20 md:h-20">
                      <div className="w-full h-full relative animate-float" style={{ animationDelay: "0.7s" }}>
                        <div className="absolute inset-0 bg-white/80 rounded-full transform animate-bounce-slow"></div>
                      </div>
                    </div>

                    <div className="absolute top-1/2 right-1/3 w-10 h-10 md:w-16 md:h-16">
                      <div className="w-full h-full relative animate-float" style={{ animationDelay: "1.2s" }}>
                        <div className="absolute inset-0 border-4 border-[#2FB8EC]/60 rounded-lg transform rotate-12 animate-spin-slow"></div>
                      </div>
                    </div>

                    {/* Grid Lines */}
                    <div className="absolute inset-0 grid grid-cols-6 gap-4 opacity-20">
                      {Array(6)
                        .fill(0)
                        .map((_, i) => (
                          <div key={i} className="h-full w-px bg-white/50 transform translate-x-full"></div>
                        ))}
                    </div>
                    <div className="absolute inset-0 grid grid-rows-6 gap-4 opacity-20">
                      {Array(6)
                        .fill(0)
                        .map((_, i) => (
                          <div key={i} className="w-full h-px bg-white/50 transform translate-y-full"></div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12 mb-16">
                <div>
                  <h3 className="text-2xl font-bold text-[#0A2C56] mb-6">Páginas Web Estáticas</h3>
                  <p className="text-gray-600 mb-6">
                    Diseñamos y desarrollamos sitios web estáticos de alto impacto visual con animaciones fluidas y
                    experiencias interactivas que cautivan a tus visitantes desde el primer momento.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Diseño personalizado y adaptado a tu marca</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Animaciones y transiciones fluidas</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Optimización para dispositivos móviles</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Carga rápida y rendimiento optimizado</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Formularios de contacto y captación de leads</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#0A2C56] mb-6">Tiendas en Línea</h3>
                  <p className="text-gray-600 mb-6">
                    Implementamos soluciones de comercio electrónico completas con pasarelas de pago seguras, gestión de
                    inventario y experiencias de compra optimizadas para maximizar tus conversiones.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Catálogo de productos personalizado</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Integración con múltiples pasarelas de pago</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Gestión de inventario y pedidos</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Carrito de compras optimizado para conversión</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#2FB8EC] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Integración con sistemas de envío</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC] rounded-xl p-8 text-white mb-16">
                <h3 className="text-2xl font-bold mb-6 text-center">Servicios Complementarios</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all">
                    <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Globe className="h-5 w-5" /> SEO Profesional
                    </h4>
                    <p className="text-white/90">
                      Optimizamos tu sitio para los motores de búsqueda con estrategias SEO avanzadas que mejoran tu
                      visibilidad y posicionamiento orgánico.
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all">
                    <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Database className="h-5 w-5" /> Hosting Gestionado
                    </h4>
                    <p className="text-white/90">
                      Ofrecemos soluciones de alojamiento web optimizadas, seguras y escalables con soporte técnico
                      especializado 24/7.
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all">
                    <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Shield className="h-5 w-5" /> Mantenimiento Web
                    </h4>
                    <p className="text-white/90">
                      Cuidamos de tu sitio web con actualizaciones periódicas, copias de seguridad, monitoreo de
                      seguridad y optimización continua.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-[#0A2C56] mb-6">Solución Web Completa</h3>
                <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
                  Nos encargamos de todo el proceso, desde el diseño y desarrollo hasta la implementación, optimización
                  y mantenimiento de tu presencia digital, para que tú puedas enfocarte en tu negocio.
                </p>
                <Button size="lg" className="bg-[#0A2C56] hover:bg-[#2FB8EC] text-white">
                  Solicitar Propuesta Personalizada
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Technologies Section */}
      <section className="bg-white py-16 px-6">
        <div className="container mx-auto relative">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200/30 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute top-32 right-20 w-16 h-16 bg-purple-200/30 rounded-full blur-lg animate-bounce"></div>
            <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-cyan-200/30 rounded-full blur-xl animate-pulse delay-1000"></div>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-16">
              <div className="inline-block">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#0A2C56] via-[#2FB8EC] to-[#0A2C56] bg-clip-text text-transparent mb-4 animate-fade-in-up">
                  Tecnologías que Utilizamos
                </h2>
                <div className="h-1 w-32 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] mx-auto rounded-full animate-slide-in-left"></div>
              </div>
              <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto animate-fade-in-up delay-300">
                Utilizamos las tecnologías más modernas y robustas para crear soluciones escalables y de alto
                rendimiento
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {technologies.map((tech, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Card with glass morphism effect */}
                  <div className="relative p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 cursor-pointer">
                    {/* Gradient border animation */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#2FB8EC] via-purple-500 to-[#0A2C56] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>

                    {/* Inner content */}
                    <div className="relative z-10">
                      {/* Category badge with animation */}
                      <div className="mb-4">
                        <Badge
                          variant="outline"
                          className="text-xs font-medium bg-gradient-to-r from-[#2FB8EC]/10 to-[#0A2C56]/10 border-[#2FB8EC]/30 text-[#0A2C56] group-hover:bg-gradient-to-r group-hover:from-[#2FB8EC] group-hover:to-[#0A2C56] group-hover:text-white transition-all duration-300"
                        >
                          {tech.category}
                        </Badge>
                      </div>

                      {/* Technology name with hover effect */}
                      <p className="font-bold text-lg text-gray-900 group-hover:text-[#0A2C56] transition-colors duration-300 mb-2">
                        {tech.name}
                      </p>

                      {/* Animated progress bar */}
                      <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] rounded-full transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out"></div>
                      </div>
                    </div>

                    {/* Floating particles effect */}
                    <div className="absolute top-2 right-2 w-2 h-2 bg-[#2FB8EC] rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300"></div>
                    <div className="absolute bottom-2 left-2 w-1 h-1 bg-[#0A2C56] rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300 delay-150"></div>
                  </div>

                  {/* Ripple effect on hover */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#2FB8EC]/20 to-[#0A2C56]/20 transform scale-0 group-hover:scale-100 transition-transform duration-500 rounded-2xl"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional decorative elements */}
            <div className="mt-16 text-center">
              <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-[#0A2C56]/5 to-[#2FB8EC]/5 rounded-full border border-[#2FB8EC]/20">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] rounded-full animate-pulse"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-[#0A2C56] to-purple-500 rounded-full animate-pulse delay-300"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-[#2FB8EC] rounded-full animate-pulse delay-500"></div>
                </div>
                <span className="text-sm font-medium text-gray-600">
                  Y muchas más tecnologías según tus necesidades
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0A2C56] text-white py-16 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">¿Listo para Potenciar tu Negocio?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Desarrollemos juntos la aplicación web perfecta que complemente tu ecosistema Karpentter y automatice tus
            procesos empresariales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#2FB8EC] hover:bg-[#2FB8EC]/90 text-white">
              Solicitar Cotización
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#0A2C56]">
              Agendar Reunión
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
