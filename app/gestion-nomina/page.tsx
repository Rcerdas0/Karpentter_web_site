"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Users,
  ChevronUp,
  ChevronDown,
  Mail,
  Calendar,
  CheckSquare,
  Globe,
  Shield,
  Cog,
  Clock,
  UserCheck,
  FileText,
  Headphones,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const traducciones = {
  es: {
    encabezado: {
      logo: "Karpentter Cloud Solutions",
      nav: {
        inicio: "Inicio",
        acerca: "Sobre Nosotros",
        servicios: "Servicios",
        beneficios: "Beneficios",
        info: "Información y Soporte",
        caracteristicas: "Características",
        noticias: "Noticias",
        contacto: "Contacto",
      },
      ingresar: "Ingresar",
      crearCuenta: "Crear cuenta",
    },
    hero: {
      titulo: "Gestión de Nómina Avanzada",
      subtitulo: "Simplifique su proceso de nómina con nuestra solución integral",
      cta: "Solicitar Demo",
      estadisticas: [
        { numero: "99.9%", texto: "Precisión" },
        { numero: "50%", texto: "Ahorro de Tiempo" },
        { numero: "24/7", texto: "Soporte" },
      ],
    },
    caracteristicas: {
      titulo: "Características Principales",
      lista: [
        {
          titulo: "Cálculo Automático de Nómina",
          descripcion: "Semanal, bisemanal y quincenal con precisión y eficiencia.",
          icon: Clock,
        },
        {
          titulo: "Gestión de Horas Extras",
          descripcion: "Cálculo y control automatizado de horas extras.",
          icon: Calendar,
        },
        {
          titulo: "Control de Vacaciones",
          descripcion: "Seguimiento y cálculo preciso de vacaciones acumuladas y tomadas.",
          icon: FileText,
        },
        {
          titulo: "Automatización de Incidencias",
          descripcion: "Gestión eficiente de todas las incidencias laborales.",
          icon: CheckSquare,
        },
        {
          titulo: "Validación de Incapacidades",
          descripcion: "Verificación en línea de incapacidades médicas.",
          icon: Users,
        },
        {
          titulo: "Proceso de Aprobaciones",
          descripcion: "Flujo de trabajo para aprobaciones de nómina.",
          icon: CheckSquare,
        },
        {
          titulo: "Expediente Digital",
          descripcion: "Gestión completa de documentos de empleados en formato digital.",
          icon: FileText,
        },
        {
          titulo: "Presentación Automática de Planillas",
          descripcion: "Integración con INS y CCSS para reportes automáticos.",
          icon: CheckSquare,
        },
        {
          titulo: "Comprobantes Electrónicos",
          descripcion: "Generación y envío de comprobantes de pago electrónicos.",
          icon: Mail,
        },
        {
          titulo: "Nómina Internacional",
          descripcion: "Soporte para nómina internacional y legislación laboral aplicable.",
          icon: Globe,
        },
      ],
    },
    funcionesAdaptables: {
      titulo: "Funciones que se adaptan a su negocio",
      lista: [
        {
          titulo: "Protección contra sanciones fiscales",
          descripcion: "Con la protección contra multas fiscales, pagaremos hasta $25,000 si recibe una multa.**",
          icon: Shield,
          accion: "Vea lo que está cubierto",
        },
        {
          titulo: "Configuración experta",
          descripcion:
            "Un experto se encargará de configurar la nómina una vez que usted proporcione la información.**",
          icon: Cog,
        },
        {
          titulo: "Seguimiento del tiempo",
          descripcion: "Apruebe hojas de horas y cree facturas sobre la marcha.**",
          icon: Clock,
          accion: "Explora el seguimiento del tiempo",
        },
        {
          titulo: "Asesor de RRHH",
          descripcion: "Hable con un asesor de RR.HH., con tecnología de Mineral.**",
          icon: UserCheck,
          accion: "Vea cómo conectarse",
        },
        {
          titulo: "Impuestos y formularios de automóviles",
          descripcion: "Calcularemos, presentaremos y pagaremos sus impuestos sobre la nómina por usted.**",
          icon: FileText,
        },
        {
          titulo: "Soporte experto 24 horas al día, 7 días a la semana",
          descripcion: "El soporte de devolución de llamada significa que recibirás respuestas en cualquier momento.**",
          icon: Headphones,
        },
      ],
    },
    detalles: {
      titulo: "Detalles de Nuestro Sistema de Gestión de Nómina",
      secciones: [
        {
          titulo: "Cálculo Automático de Nómina",
          contenido:
            "Nuestro sistema ofrece cálculos precisos y automáticos para nóminas semanales, bisemanales y quincenales. Utilizamos algoritmos avanzados que consideran todas las variables relevantes, como salario base, deducciones, bonificaciones e impuestos aplicables. Esto no solo ahorra tiempo, sino que también minimiza errores humanos, asegurando que cada empleado reciba su pago correcto y a tiempo.",
        },
        {
          titulo: "Gestión de Horas Extras",
          contenido:
            "El módulo de horas extras permite un seguimiento detallado y cálculo automático de las horas adicionales trabajadas. El sistema puede manejar diferentes tasas de pago por horas extras, según la legislación laboral y las políticas de la empresa. Además, ofrece reportes detallados que ayudan a los gerentes a monitorear y controlar los costos asociados con las horas extras.",
        },
        {
          titulo: "Control de Vacaciones",
          contenido:
            "Nuestro sistema automatiza el cálculo y seguimiento de vacaciones, considerando la antigüedad del empleado, días acumulados y tomados. Ofrece una interfaz intuitiva para que los empleados soliciten vacaciones y los gerentes las aprueben. También genera alertas para evitar conflictos en la programación de vacaciones y asegurar una cobertura adecuada del personal.",
        },
        {
          titulo: "Automatización de Incidencias",
          contenido:
            "Todas las incidencias laborales, como ausencias, retardos, permisos especiales o licencias, se gestionan de manera eficiente a través de nuestro sistema. Esto permite un seguimiento preciso y automático de cómo estas incidencias afectan la nómina, asegurando que todos los ajustes necesarios se realicen correctamente en cada ciclo de pago.",
        },
        {
          titulo: "Validación de Incapacidades",
          contenido:
            "El sistema se integra con las bases de datos de las instituciones de salud relevantes para validar en tiempo real las incapacidades médicas presentadas por los empleados. Esto ayuda a prevenir fraudes y asegura que los pagos por incapacidad se realicen correctamente, cumpliendo con todas las regulaciones aplicables.",
        },
        {
          titulo: "Proceso de Aprobaciones en Nómina",
          contenido:
            "Implementamos un flujo de trabajo configurable para las aprobaciones de nómina. Esto permite múltiples niveles de revisión y autorización antes de que se finalice cada ciclo de nómina, garantizando la precisión y el cumplimiento de las políticas internas de la empresa.",
        },
        {
          titulo: "Expediente Digital",
          contenido:
            "Nuestra solución incluye un robusto sistema de gestión documental que permite almacenar y organizar todos los documentos relacionados con cada empleado en formato digital. Esto incluye contratos, evaluaciones de desempeño, certificaciones y cualquier otro documento relevante, facilitando el acceso rápido y seguro a la información cuando sea necesario.",
        },
        {
          titulo: "Presentación Automática de Planilla",
          contenido:
            "El sistema se integra directamente con las plataformas del Instituto Nacional de Seguros (INS) y la Caja Costarricense de Seguro Social (CCSS) para la presentación automática de planillas. Esto no solo ahorra tiempo, sino que también reduce el riesgo de errores en la presentación de informes obligatorios, ayudando a evitar multas y sanciones por incumplimiento.",
        },
        {
          titulo: "Comprobantes Electrónicos",
          contenido:
            "Generamos y enviamos comprobantes de pago electrónicos que cumplen con todas las regulaciones fiscales. Estos comprobantes se pueden enviar automáticamente a los empleados por correo electrónico, reduciendo costos de impresión y distribución, y proporcionando a los empleados un acceso fácil y rápido a su información de pago.",
        },
        {
          titulo: "Nómina Internacional y Legislación Laboral",
          contenido:
            "Para empresas con operaciones en múltiples países, nuestro sistema ofrece soporte para nómina internacional. Se mantiene actualizado con las leyes laborales y fiscales de diferentes jurisdicciones, permitiendo a las empresas gestionar eficientemente su nómina global mientras se mantienen en cumplimiento con las regulaciones locales de cada país donde operan.",
        },
      ],
    },
    submenus: {
      sobreNosotros: [
        {
          title: "Nuestra Compañía",
          items: ["Historia", "Equipo de liderazgo", "Cultura y valores", "Responsabilidad social"],
        },
        {
          title: "Carreras",
          items: ["Oportunidades de trabajo", "Desarrollo profesional", "Beneficios", "Vida en Karpentter"],
        },
        {
          title: "Innovación",
          items: ["Centros de I+D", "Patentes y tecnologías", "Colaboraciones", "Casos de estudio"],
        },
      ],
      servicios: [
        {
          title: "Consultoría",
          items: ["Estrategia de negocio", "Transformación digital", "Gestión del cambio", "Optimización de procesos"],
        },
        { title: "Implementación", items: ["SAP", "Oracle", "Microsoft Dynamics", "Salesforce"] },
        {
          title: "Desarrollo",
          items: ["Aplicaciones web", "Aplicaciones móviles", "Integraciones", "Migración de datos"],
        },
        { title: "Soporte", items: ["Soporte 24/7", "Mantenimiento", "Actualizaciones", "Capacitación"] },
      ],
      beneficios: [
        {
          title: "Para Empresas",
          items: [
            "Aumento de productividad",
            "Reducción de costos",
            "Mejora en la toma de decisiones",
            "Escalabilidad",
          ],
        },
        {
          title: "Para Empleados",
          items: [
            "Simplificación de tareas",
            "Colaboración mejorada",
            "Acceso a datos en tiempo real",
            "Desarrollo de habilidades",
          ],
        },
        {
          title: "Para Clientes",
          items: [
            "Mejor experiencia",
            "Servicios personalizados",
            "Tiempos de respuesta más rápidos",
            "Innovación continua",
          ],
        },
      ],
    },
    pieDePagina: {
      enlacesRapidos: "Enlaces rápidos",
      tendencias: "Tendencia",
      acercaDe: "Acerca de",
      infoSitio: "Información del sitio",
      contacto: "Contáctenos",
      direccion: "San José, Costa Rica",
      telefono: "+506 4070-0955",
      email: "info@karpentter.com",
      whatsapp: "Chatea con nosotros en WhatsApp",
      derechos: "© 2024 karpentter Cloud Solutions S.R.L. Todos los derechos reservados.",
      aviso:
        "Se advierte al público que Karpentter Cloud Solutions SRL es supervisada solamente en materia de prevención de legitimación de capitales, financiamiento al terrorismo y financiamiento de la proliferación de armas de destrucción masiva, y además se encuentra sujeta a disposiciones vinculantes de la Unidad de Inteligencia Financiera del Instituto Costarricense sobre Drogas. Por lo tanto, la SUGEF no supervisa en materia financiera a Karpentter Cloud Solutions S.R.L, ni los negocios que ofrece, ni su seguridad, estabilidad o solvencia.",
    },
    volverArriba: "Volver arriba",
  },
  en: {
    // ... (English translations would go here)
  },
}

export default function GestionNominaPage() {
  const [idioma, setIdioma] = useState("es")
  const [mostrarEncabezado, setMostrarEncabezado] = useState(true)
  const [mostrarVolverArriba, setMostrarVolverArriba] = useState(false)
  const [submenuAbierto, setSubmenuAbierto] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)
  const [isVisible, setIsVisible] = useState({})
  const ultimoScroll = useRef(0)
  const submenuRef = useRef(null)
  const observerRef = useRef(null)
  const t = traducciones[idioma]

  // Always start at the top when page loads
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Intersection Observer for animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }))
          }
        })
      },
      { threshold: 0.1, rootMargin: "50px" },
    )

    // Observe all sections
    const sections = document.querySelectorAll("[data-animate]")
    sections.forEach((section) => {
      if (observerRef.current) {
        observerRef.current.observe(section)
      }
    })

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [])

  const cambiarIdioma = () => setIdioma(idioma === "es" ? "en" : "es")

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % t.detalles.secciones.length)
  }, [t.detalles.secciones.length])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + t.detalles.secciones.length) % t.detalles.secciones.length)
  }, [t.detalles.secciones.length])

  const handleManualNavigation = useCallback(
    (direction: "prev" | "next") => {
      setIsAutoplay(false)
      if (direction === "prev") {
        prevSlide()
      } else {
        nextSlide()
      }
    },
    [prevSlide, nextSlide],
  )

  useEffect(() => {
    const manejarScroll = () => {
      const scrollActual = window.scrollY
      setMostrarEncabezado(scrollActual < ultimoScroll.current || scrollActual < 50)
      setMostrarVolverArriba(scrollActual > 200)
      ultimoScroll.current = scrollActual
    }

    const handleClickOutside = (event) => {
      if (submenuRef.current && !submenuRef.current.contains(event.target)) {
        setSubmenuAbierto(null)
      }
    }

    window.addEventListener("scroll", manejarScroll)
    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      window.removeEventListener("scroll", manejarScroll)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null

    if (isAutoplay) {
      intervalId = setInterval(nextSlide, 5000)
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [isAutoplay, nextSlide])

  const volverArriba = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const mailtoLink = `mailto:info@karpentter.com?subject=Consulta sobre Gestión de Nómina&body=Hola equipo de Karpentter,%0D%0A%0D%0AEstoy interesado en saber más sobre su sistema de gestión de nómina. Me gustaría obtener más información sobre:%0D%0A%0D%0A- [Especifique sus intereses aquí]%0D%0A%0D%0A¡Espero su respuesta!%0D%0A%0D%0ASaludos,`

  const navLinks = [
    { key: "inicio", label: t.encabezado.nav.inicio, href: "/" },
    { key: "acerca", label: t.encabezado.nav.acerca, href: "/aboutus", submenu: "sobreNosotros" },
    { key: "servicios", label: t.encabezado.nav.servicios, href: "/servicios", submenu: "servicios" },
    { key: "beneficios", label: t.encabezado.nav.beneficios, href: "/beneficios", submenu: "beneficios" },
    { key: "info", label: t.encabezado.nav.info, href: "/informacion-soporte" },
    { key: "caracteristicas", label: t.encabezado.nav.caracteristicas, href: "/caracteristicas" },
    { key: "noticias", label: t.encabezado.nav.noticias, href: "/noticias" },
    { key: "contacto", label: t.encabezado.nav.contacto, href: "/contact" },
  ]

  const toggleSubmenu = (submenu) => {
    setSubmenuAbierto((prevSubmenu) => (prevSubmenu === submenu ? null : submenu))
  }

  return (
    <div className="flex flex-col min-h-[100dvh] overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-96 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <header
        className={`fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md text-black py-4 px-6 flex items-center justify-between shadow-lg transition-all duration-500 z-50 ${mostrarEncabezado ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
      >
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group" prefetch={false}>
            <div className="relative">
              <Image
                src="/Img/Logopng.png"
                alt="Karpentter Cloud Solutions Logo"
                width={40}
                height={40}
                className="h-10 w-auto transition-transform duration-300 group-hover:scale-110"
                quality={95}
              />
              <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {t.encabezado.logo}
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <nav className="hidden lg:flex gap-4">
              {navLinks.map((link, index) => (
                <div
                  key={link.key}
                  className="relative submenu-container"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {link.submenu ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleSubmenu(link.submenu)
                      }}
                      className="hover:text-blue-600 transition-all duration-300 flex items-center relative group"
                    >
                      {link.label}
                      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></div>
                      {submenuAbierto === link.submenu ? (
                        <ChevronUp className="ml-1 h-4 w-4 transition-transform duration-300" />
                      ) : (
                        <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-300" />
                      )}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="hover:text-blue-600 transition-all duration-300 relative group"
                      onClick={() => setSubmenuAbierto(null)}
                    >
                      {link.label}
                      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></div>
                    </Link>
                  )}
                </div>
              ))}
            </nav>
            <Button
              variant="ghost"
              onClick={cambiarIdioma}
              className="text-sm hover:bg-blue-50 transition-all duration-300"
            >
              {idioma === "es" ? "EN" : "ES"}
            </Button>
            <Button variant="outline" className="text-sm hover:scale-105 transition-all duration-300">
              {t.encabezado.ingresar}
            </Button>
            <Button
              variant="default"
              className="text-sm bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {t.encabezado.crearCuenta}
            </Button>
          </div>
        </div>
      </header>

      {submenuAbierto && (
        <div
          ref={submenuRef}
          className={`fixed top-[72px] left-0 right-0 bg-white/95 backdrop-blur-md shadow-xl py-8 z-40 transition-all duration-500 ${mostrarEncabezado ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
        >
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {t.submenus[submenuAbierto].map((column, columnIndex) => (
              <div
                key={columnIndex}
                className="space-y-4 animate-fadeInUp"
                style={{ animationDelay: `${columnIndex * 100}ms` }}
              >
                <h3 className="font-semibold text-lg text-blue-600">{column.title}</h3>
                <ul className="space-y-2">
                  {column.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <Link
                        href="#"
                        className="hover:text-blue-600 text-gray-600 transition-all duration-300 hover:translate-x-1"
                        onClick={() => setSubmenuAbierto(null)}
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      <main className={`flex-1 relative z-10 ${submenuAbierto ? "mt-[216px]" : "mt-16"}`}>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 lg:py-40 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:30px_30px] animate-pulse"></div>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce delay-1000"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-blue-400/20 rounded-full animate-bounce delay-2000"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-purple-400/20 rounded-full animate-bounce delay-3000"></div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center space-y-8 text-white">
              <div className="animate-fadeInUp">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
                  {t.hero.titulo}
                </h1>
              </div>
              <div className="animate-fadeInUp delay-300">
                <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
                  {t.hero.subtitulo}
                </p>
              </div>
              <div className="animate-fadeInUp delay-500">
                <Button className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-4 rounded-full hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-white/25">
                  <Zap className="mr-2 h-5 w-5" />
                  {t.hero.cta}
                </Button>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-fadeInUp delay-700">
                {t.hero.estadisticas.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/20 transition-all duration-500 hover:scale-105"
                    style={{ animationDelay: `${800 + index * 200}ms` }}
                  >
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.numero}</div>
                    <div className="text-blue-200">{stat.texto}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative" data-animate id="caracteristicas">
          <div className="container mx-auto px-4 md:px-6">
            <div
              className={`text-center mb-16 transition-all duration-1000 ${isVisible.caracteristicas ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t.caracteristicas.titulo}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {t.caracteristicas.lista.map((caracteristica, index) => (
                <div
                  key={index}
                  className={`group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover:border-blue-200 ${isVisible.caracteristicas ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <caracteristica.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                        {caracteristica.titulo}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{caracteristica.descripcion}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 to-purple-400/0 group-hover:from-blue-400/5 group-hover:to-purple-400/5 rounded-2xl transition-all duration-500"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Adaptable Functions Section */}
        <section
          className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden"
          data-animate
          id="funciones"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.1)_2px,transparent_2px)] bg-[length:50px_50px] animate-pulse"></div>
          </div>

          <div className="container mx-auto px-4 md:px-6">
            <div
              className={`text-center mb-16 transition-all duration-1000 ${isVisible.funciones ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t.funcionesAdaptables.titulo}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {t.funcionesAdaptables.lista.map((funcion, index) => (
                <div
                  key={index}
                  className={`group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover:border-blue-200 ${isVisible.funciones ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <funcion.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                        {funcion.titulo}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{funcion.descripcion}</p>
                      {funcion.accion && (
                        <Link
                          href="#"
                          className="text-blue-500 hover:text-blue-700 transition-colors duration-300 mt-4 block"
                        >
                          {funcion.accion}
                        </Link>
                      )}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 to-purple-400/0 group-hover:from-blue-400/5 group-hover:to-purple-400/5 rounded-2xl transition-all duration-500"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Details Section */}
        <section className="py-20 bg-white relative" data-animate id="detalles">
          <div className="container mx-auto px-4 md:px-6">
            <div
              className={`text-center mb-16 transition-all duration-1000 ${isVisible.detalles ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t.detalles.titulo}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
            </div>
            <div className="relative px-12">
              <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8 border border-gray-100 hover:shadow-3xl transition-all duration-500">
                <h3 className="text-3xl font-semibold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {t.detalles.secciones[currentIndex].titulo}
                </h3>
                <p className="text-gray-700 text-center leading-relaxed text-lg">
                  {t.detalles.secciones[currentIndex].contenido}
                </p>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white/90 backdrop-blur-md hover:bg-blue-50 hover:scale-110 transition-all duration-300 shadow-lg"
                onClick={() => handleManualNavigation("prev")}
              >
                <ChevronLeft className="h-6 w-6" />
                <span className="sr-only">Anterior</span>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white/90 backdrop-blur-md hover:bg-blue-50 hover:scale-110 transition-all duration-300 shadow-lg"
                onClick={() => handleManualNavigation("next")}
              >
                <ChevronRight className="h-6 w-6" />
                <span className="sr-only">Siguiente</span>
              </Button>
            </div>
            <div className="flex justify-center mt-8 space-x-2">
              {t.detalles.secciones.map((_, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  className={`w-3 h-3 rounded-full p-0 transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  onClick={() => {
                    setCurrentIndex(index)
                    setIsAutoplay(false)
                  }}
                >
                  <span className="sr-only">{`Slide ${index + 1}`}</span>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white relative overflow-hidden">
          {/* Floating Elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce delay-1000"></div>
          <div className="absolute bottom-10 right-10 w-16 h-16 bg-blue-400/20 rounded-full animate-bounce delay-2000"></div>

          <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
            <div className="animate-fadeInUp">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
                Simplifique su Gestión de Nómina Hoy
              </h2>
            </div>
            <div className="animate-fadeInUp delay-300">
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
                Únase a las empresas líderes que confían en nuestra solución de nómina
              </p>
            </div>
            <div className="animate-fadeInUp delay-500">
              <Button className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-4 rounded-full hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-white/25">
                <Zap className="mr-2 h-5 w-5" />
                Solicitar Demo
              </Button>
            </div>
          </div>
        </section>
      </main>

      {mostrarVolverArriba && (
        <button
          onClick={volverArriba}
          className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-colors duration-300 z-50"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </div>
  )
}
