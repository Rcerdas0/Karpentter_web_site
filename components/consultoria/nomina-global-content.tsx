"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  Shield,
  Globe,
  Clock,
  CheckCircle,
  Building,
  Calculator,
  FileText,
  Award,
  Target,
  Star,
  Phone,
  MessageCircle,
  DollarSign,
  Briefcase,
  Headphones,
  AlertTriangle,
  UserCheck,
  FileCheck,
  ShieldCheck,
  TrendingDown,
  ArrowRight,
  Download,
} from "lucide-react"

// Import the CSS file
import "@/styles/nomina-global-animations.css"

const serviciosNomina = [
  {
    titulo: "Procesamiento Completo de Nómina",
    descripcion:
      "Gestión integral de nóminas con cálculos precisos de salarios, deducciones, bonificaciones y beneficios. Procesamiento automatizado que garantiza exactitud y cumplimiento legal en cada ciclo de pago.",
    icon: Calculator,
    beneficios: [
      "Cálculos automáticos 100% precisos",
      "Gestión de deducciones legales",
      "Procesamiento de bonificaciones",
      "Cumplimiento fiscal garantizado",
      "Reportes detallados mensuales",
      "Integración con sistemas contables",
    ],
    casos: [
      "Empresas con 10-500 empleados",
      "Múltiples tipos de contratos",
      "Cálculos complejos de horas extras",
      "Gestión de comisiones variables",
    ],
    precio: "Desde $15 por empleado/mes",
  },
  {
    titulo: "Administración de Beneficios Obligatorios",
    descripcion:
      "Gestión completa de beneficios legales incluyendo seguro de desempleo, lesiones laborales, seguro médico, pensión nacional y compensación por horas extras según regulaciones locales.",
    icon: Shield,
    beneficios: [
      "Seguro de desempleo",
      "Seguro de lesiones laborales",
      "Seguro médico obligatorio",
      "Pensión nacional",
      "Compensación horas extras",
      "Actualizaciones automáticas de tasas",
    ],
    casos: [
      "Cumplimiento en 20+ países",
      "Empresas multinacionales",
      "Sucursales internacionales",
      "Cambios regulatorios frecuentes",
    ],
    precio: "Incluido en plan estándar",
  },
  {
    titulo: "Cumplimiento Legal y Fiscal",
    descripcion:
      "Mantenimiento actualizado de todas las regulaciones laborales y fiscales locales. Garantizamos el cumplimiento total con las leyes de cada jurisdicción para evitar sanciones.",
    icon: FileCheck,
    beneficios: [
      "Actualizaciones legales automáticas",
      "Cumplimiento fiscal 100%",
      "Prevención de sanciones",
      "Asesoría especializada",
      "Auditorías de cumplimiento",
      "Documentación legal completa",
    ],
    casos: [
      "Empresas con operaciones globales",
      "Cambios regulatorios constantes",
      "Auditorías gubernamentales",
      "Expansión a nuevos países",
    ],
    precio: "Consultoría especializada",
  },
  {
    titulo: "Gestión de Recursos Humanos",
    descripcion:
      "Servicios completos de administración de personal incluyendo contratación, gestión de expedientes digitales, administración de políticas laborales y acceso para empleados.",
    icon: Users,
    beneficios: [
      "Expedientes digitales seguros",
      "Gestión de contratos",
      "Políticas laborales actualizadas",
      "Portal de empleados",
      "Gestión de vacaciones",
      "Evaluaciones de desempeño",
    ],
    casos: ["Empresas en crecimiento", "Equipos distribuidos", "Gestión de talento", "Onboarding automatizado"],
    precio: "Módulo adicional disponible",
  },
]

const tiposEmpresas = [
  {
    tipo: "Pequeñas y Medianas Empresas",
    descripcion:
      "Empresas que prefieren utilizar proveedores externos de servicios de nómina e impuestos para liberar tiempo y recursos para las operaciones comerciales principales.",
    caracteristicas: [
      "Falta de departamento administrativo fuerte",
      "Recursos limitados para RRHH",
      "Necesidad de enfoque en core business",
      "Búsqueda de eficiencia operacional",
    ],
    beneficios: [
      "Reducción de costos operativos hasta 40%",
      "Acceso a expertise especializado",
      "Escalabilidad según crecimiento",
      "Liberación de recursos internos",
    ],
    icon: Building,
    casos: "10-200 empleados",
  },
  {
    tipo: "Oficinas de Representación",
    descripcion:
      "Sucursales que enfrentan dificultades relacionadas con una mano de obra limitada y requisitos de proporción de empleo extranjero.",
    caracteristicas: [
      "Sin departamento de RRHH local",
      "Limitaciones de personal extranjero",
      "Complejidad regulatoria local",
      "Necesidad de cumplimiento específico",
    ],
    beneficios: [
      "Cumplimiento legal local garantizado",
      "Gestión centralizada desde matriz",
      "Reducción de riesgos regulatorios",
      "Soporte en idioma local",
    ],
    icon: Globe,
    casos: "Sucursales internacionales",
  },
  {
    tipo: "Empresas Multinacionales",
    descripcion:
      "Compañías que buscan servicios de nómina para su gran base de empleados para garantizar la precisión y el pleno cumplimiento de las leyes locales.",
    caracteristicas: [
      "Gran base de empleados",
      "Operaciones en múltiples países",
      "Necesidad de estandarización",
      "Centralización de procesos",
    ],
    beneficios: [
      "Estandarización global de procesos",
      "Reportes consolidados",
      "Economías de escala",
      "Gestión unificada multiplataforma",
    ],
    icon: Briefcase,
    casos: "500+ empleados globales",
  },
]

const razonesSubcontratacion = [
  {
    titulo: "Mejor Servicio al Empleado",
    descripcion:
      "Las empresas nuevas o pequeñas tienen una sola persona de recursos humanos o un equipo muy pequeño, lo que hace que el buen servicio de los empleados sea un desafío.",
    icon: UserCheck,
    detalles: [
      "Respuesta especializada a consultas de empleados",
      "Acceso 24/7 al sistema de nómina",
      "Orientación experta sobre cálculos",
      "Información actualizada sobre regulaciones",
      "Portal de autoservicio para empleados",
      "Soporte multiidioma disponible",
    ],
    impacto: "95% satisfacción empleados",
    beneficio: "Mejora retención de talento",
  },
  {
    titulo: "Enfoque en su Negocio Principal",
    descripcion:
      "Subcontratar las tareas administrativas de nómina a Karpentter le permite concentrarse en su negocio principal y desarrollar su estrategia comercial.",
    icon: Target,
    detalles: [
      "Liberación de tiempo para estrategia",
      "Reducción de tareas administrativas",
      "Enfoque en generación de ingresos",
      "Optimización de recursos internos",
      "Mejora en productividad general",
      "Desarrollo de ventajas competitivas",
    ],
    impacto: "60% más tiempo para core business",
    beneficio: "Incremento en productividad",
  },
  {
    titulo: "Experiencia Funcional Especializada",
    descripcion:
      "El equipo de Karpentter está formado por los mejores expertos en nómina con formación integral y aprendizaje continuo.",
    icon: Award,
    detalles: [
      "Expertos certificados en nómina",
      "Conocimiento de regulaciones locales",
      "Formación continua del equipo",
      "Experiencia en múltiples industrias",
      "Metodologías probadas",
      "Asesoramiento estratégico especializado",
    ],
    impacto: "20+ años experiencia promedio",
    beneficio: "Cero errores en cálculos",
  },
  {
    titulo: "Ahorro Significativo de Tiempo",
    descripcion:
      "La subcontratación libera una cantidad significativa de tiempo para que pueda concentrarse en sus objetivos comerciales principales.",
    icon: Clock,
    detalles: [
      "Procesamiento automatizado de nómina",
      "Eliminación de tareas manuales",
      "Reportes automáticos generados",
      "Gestión proactiva de deadlines",
      "Integración con sistemas existentes",
      "Soporte técnico especializado",
    ],
    impacto: "80% reducción tiempo administrativo",
    beneficio: "Más tiempo para crecimiento",
  },
  {
    titulo: "Reducción Sustancial de Costos",
    descripcion:
      "Para muchas empresas emergentes y pymes, es mucho más rentable subcontratar el procesamiento de nómina que mantener un equipo interno.",
    icon: TrendingDown,
    detalles: [
      "Eliminación de costos de software",
      "Reducción de personal administrativo",
      "Sin inversión en hardware",
      "Eliminación de costos de capacitación",
      "Reducción de errores costosos",
      "Economías de escala compartidas",
    ],
    impacto: "50% reducción costos operativos",
    beneficio: "ROI positivo desde mes 1",
  },
  {
    titulo: "Gestión Integral de Riesgos",
    descripcion:
      "Karpentter no solo aligera su carga administrativa, sino que también comparte el riesgo al aceptar responsabilidades de cumplimiento.",
    icon: ShieldCheck,
    detalles: [
      "Transferencia de riesgos de cumplimiento",
      "Seguros de responsabilidad profesional",
      "Actualizaciones legales proactivas",
      "Auditorías preventivas regulares",
      "Respaldo legal especializado",
      "Garantías de cumplimiento",
    ],
    impacto: "100% cumplimiento garantizado",
    beneficio: "Cero sanciones regulatorias",
  },
]

const beneficiosObligatorios = [
  {
    categoria: "Seguros Obligatorios",
    descripcion:
      "Gestión completa de seguros requeridos por ley incluyendo desempleo, lesiones laborales y seguros médicos.",
    elementos: [
      "Seguro de desempleo",
      "Seguro de lesiones laborales",
      "Seguro médico obligatorio",
      "Seguros de vida grupales",
    ],
    complejidad: "Las tasas y bases de cotización se ajustan anualmente",
    riesgo: "Errores pueden resultar en sanciones gubernamentales",
  },
  {
    categoria: "Pensiones y Jubilación",
    descripcion:
      "Administración de contribuciones a sistemas de pensión nacional y planes de jubilación complementarios.",
    elementos: [
      "Pensión nacional obligatoria",
      "Planes de jubilación complementarios",
      "Contribuciones patronales",
      "Gestión de beneficiarios",
    ],
    complejidad: "Regulaciones varían por país y ciudad",
    riesgo: "Incumplimiento genera multas significativas",
  },
  {
    categoria: "Compensaciones Especiales",
    descripcion:
      "Cálculo y gestión de compensaciones por horas extras, trabajo nocturno, feriados y otras modalidades especiales.",
    elementos: [
      "Compensación horas extras",
      "Trabajo nocturno y feriados",
      "Bonificaciones obligatorias",
      "Aguinaldos y gratificaciones",
    ],
    complejidad: "Cálculos complejos según tipo de trabajo",
    riesgo: "Errores afectan satisfacción empleados",
  },
]

const ventajasInformacion = [
  {
    titulo: "Acceso Fácil a Información",
    descripcion:
      "Karpentter proporciona acceso sencillo a información de beneficios mediante registros digitales y hojas de contribuciones sociales.",
    caracteristicas: [
      "Portal de empleados 24/7",
      "Registros digitales seguros",
      "Hojas de contribuciones actualizadas",
      "Historial completo de pagos",
      "Documentos descargables",
      "Notificaciones automáticas",
    ],
  },
  {
    titulo: "Comunicación Multiidioma",
    descripcion:
      "Nuestro equipo responde consultas de empleadores y empleados, brindando información sobre actualizaciones de políticas en cualquier idioma.",
    caracteristicas: [
      "Soporte en múltiples idiomas",
      "Respuesta rápida a consultas",
      "Actualizaciones de políticas",
      "Comunicación proactiva",
      "Capacitación a equipos internos",
      "Documentación localizada",
    ],
  },
]

const testimoniosClientes = [
  {
    empresa: "TechStart Solutions",
    sector: "Tecnología",
    empleados: "45 empleados",
    problema: "Errores frecuentes en cálculos de nómina y falta de tiempo para enfocarse en desarrollo de productos.",
    solucion: "Implementación completa de servicios de nómina Karpentter con integración a su sistema contable.",
    resultados: [
      "100% precisión en cálculos de nómina",
      "60% reducción en tiempo administrativo",
      "Eliminación completa de errores",
      "Enfoque total en desarrollo de productos",
    ],
    testimonio:
      "Karpentter transformó nuestra gestión de RRHH. Ahora podemos enfocarnos completamente en innovar mientras ellos manejan toda la complejidad de la nómina.",
    persona: "María González",
    cargo: "CEO",
    ahorro: "$25,000 anuales",
    tiempo: "15 horas/semana liberadas",
  },
  {
    empresa: "Global Manufacturing Corp",
    sector: "Manufactura",
    empleados: "320 empleados en 5 países",
    problema: "Complejidad de gestionar nóminas en múltiples jurisdicciones con diferentes regulaciones laborales.",
    solucion: "Centralización de nómina global con Karpentter, incluyendo beneficios obligatorios en cada país.",
    resultados: [
      "Estandarización de procesos globales",
      "100% cumplimiento en todas las jurisdicciones",
      "Reportes consolidados en tiempo real",
      "Reducción 70% en costos administrativos",
    ],
    testimonio:
      "La expertise de Karpentter en regulaciones internacionales nos dio la tranquilidad de operar globalmente sin preocupaciones de cumplimiento.",
    persona: "Robert Chen",
    cargo: "Director de RRHH Global",
    ahorro: "$180,000 anuales",
    tiempo: "40 horas/semana liberadas",
  },
  {
    empresa: "Retail Express",
    sector: "Retail",
    empleados: "150 empleados",
    problema: "Alta rotación de personal de RRHH y inconsistencias en el servicio a empleados.",
    solucion: "Outsourcing completo de nómina y beneficios con portal de autoservicio para empleados.",
    resultados: [
      "95% satisfacción de empleados",
      "Servicio consistente 24/7",
      "Reducción 50% en consultas de RRHH",
      "Mejora en retención de talento",
    ],
    testimonio:
      "El portal de empleados de Karpentter mejoró dramáticamente la experiencia de nuestro personal. Ya no tenemos colas en RRHH.",
    persona: "Ana Rodríguez",
    cargo: "Gerente General",
    ahorro: "$45,000 anuales",
    tiempo: "25 horas/semana liberadas",
  },
  {
    empresa: "Consulting Partners",
    sector: "Consultoría",
    empleados: "80 empleados",
    problema: "Cálculos complejos de comisiones variables y bonificaciones por proyectos.",
    solucion: "Sistema personalizado de nómina con cálculos automáticos de comisiones y bonificaciones variables.",
    resultados: [
      "Automatización completa de comisiones",
      "Transparencia total en cálculos",
      "Eliminación de disputas salariales",
      "Motivación mejorada del equipo",
    ],
    testimonio:
      "Los cálculos complejos de comisiones ya no son un dolor de cabeza. Karpentter maneja todo automáticamente con total precisión.",
    persona: "Carlos Mendoza",
    cargo: "Socio Director",
    ahorro: "$35,000 anuales",
    tiempo: "20 horas/semana liberadas",
  },
]

const preguntasFrecuentes = [
  {
    pregunta: "¿Qué tan compleja es la gestión de nóminas?",
    respuesta:
      "La gestión de nóminas es una tarea muy compleja y delicada, ya que las decisiones afectan los salarios de los empleados. Los errores y cálculos errados pueden provocar insatisfacción de empleados e incluso sanciones empresariales. Requiere conocimiento especializado de leyes laborales y fiscales en constante cambio.",
  },
  {
    pregunta: "¿Qué incluye el procesamiento de nómina?",
    respuesta:
      "Incluye todas las actividades para pagar a empleados: cálculo de salarios, deducciones, bonificaciones, beneficios obligatorios, impuestos, contribuciones sociales, horas extras, y generación de reportes. Todo esto ocurre en fechas determinadas cada mes con precisión total.",
  },
  {
    pregunta: "¿Por qué las empresas subcontratan la nómina?",
    respuesta:
      "Porque la gestión interna requiere equipos especializados, software costoso, conocimiento legal actualizado y mucho tiempo. Es más eficiente y económico subcontratar a expertos como Karpentter que mantener estos recursos internamente.",
  },
  {
    pregunta: "¿Qué son los beneficios obligatorios?",
    respuesta:
      "Son ventajas laborales implementadas por el gobierno a través de contribuciones, deducciones y seguros obligatorios. Incluyen seguro de desempleo, lesiones laborales, seguro médico, pensión nacional y compensación por horas extras. Varían por país y se actualizan anualmente.",
  },
  {
    pregunta: "¿Cómo garantizan el cumplimiento legal?",
    respuesta:
      "Nuestros expertos se mantienen actualizados con cambios legislativos, utilizamos sistemas automatizados para aplicar nuevas regulaciones, realizamos auditorías regulares y proporcionamos actualizaciones legales proactivas para garantizar cumplimiento total.",
  },
  {
    pregunta: "¿Qué acceso tienen los empleados al sistema?",
    respuesta:
      "Los empleados tienen acceso 24/7 a un portal donde pueden verificar registros de asistencia, acceder a talones de pago, descargar documentos, consultar beneficios y hacer solicitudes. Todo en un ambiente seguro y fácil de usar.",
  },
  {
    pregunta: "¿Cuánto tiempo toma la implementación?",
    respuesta:
      "La implementación típica toma 2-4 semanas dependiendo de la complejidad. Incluye migración de datos, configuración de sistemas, capacitación del equipo y pruebas completas antes del primer procesamiento.",
  },
  {
    pregunta: "¿Qué soporte ofrecen?",
    respuesta:
      "Ofrecemos soporte multicanal: email, teléfono, chat en vivo y portal de tickets. Nuestro equipo responde consultas en múltiples idiomas y proporciona asesoría especializada sobre regulaciones y mejores prácticas.",
  },
  {
    pregunta: "¿Cómo manejan la seguridad de datos?",
    respuesta:
      "Utilizamos encriptación de grado militar, servidores seguros certificados, acceso controlado por roles, auditorías de seguridad regulares y cumplimos con estándares internacionales como GDPR para proteger información sensible.",
  },
  {
    pregunta: "¿Qué pasa si hay errores en la nómina?",
    respuesta:
      "Garantizamos 99.9% de precisión. En el raro caso de errores, los corregimos inmediatamente sin costo, procesamos pagos correctivos y asumimos responsabilidad total. Tenemos seguros profesionales que cubren cualquier eventualidad.",
  },
]

export default function NominaGlobalContent() {
  const [servicioActivo, setServicioActivo] = useState(0)
  const [testimonioActivo, setTestimonioActivo] = useState(0)
  const [preguntaAbierta, setPreguntaAbierta] = useState<number | null>(null)

  const heroRef = useRef(null)
  const problemRef = useRef(null)
  const servicesRef = useRef(null)
  const empresasRef = useRef(null)
  const razonesRef = useRef(null)
  const beneficiosRef = useRef(null)
  const testimoniosRef = useRef(null)
  const faqRef = useRef(null)

  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -50])

  const isHeroInView = useInView(heroRef, { once: true, amount: 0.3 })
  const isProblemInView = useInView(problemRef, { once: true, amount: 0.2 })
  const isServicesInView = useInView(servicesRef, { once: true, amount: 0.2 })
  const isEmpresasInView = useInView(empresasRef, { once: true, amount: 0.2 })
  const isRazonesInView = useInView(razonesRef, { once: true, amount: 0.2 })
  const isBeneficiosInView = useInView(beneficiosRef, { once: true, amount: 0.2 })
  const isTestimoniosInView = useInView(testimoniosRef, { once: true, amount: 0.2 })
  const isFaqInView = useInView(faqRef, { once: true, amount: 0.2 })

  // Auto-rotate testimonios
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonioActivo((prev) => (prev + 1) % testimoniosClientes.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="particle" style={{ animationDelay: `${i * 2}s` }} />
        ))}
      </div>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-96 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <motion.section ref={heroRef} className="pt-32 pb-20 px-4 md:px-6 relative overflow-hidden" style={{ y }}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 via-purple-950/25 to-indigo-950/30"></div>

          <div className="container mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <Badge className="mb-4 px-6 py-2 text-lg glass-morphism">
                <Shield className="w-5 h-5 mr-2" />
                Gestión Profesional de Nómina
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
                Servicios de Nómina
                <br />
                <span className="text-blue-600">Global Especializada</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
                Libere tiempo y recursos para su negocio principal mientras nosotros manejamos la complejidad de su
                nómina con precisión y cumplimiento total
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg wave-button magnetic"
                onClick={() => (window.location.href = "/contact")}
              >
                <Phone className="w-5 h-5 mr-2" />
                Contáctenos
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            >
              {[
                { numero: "99.9%", texto: "Precisión en Cálculos", icon: Target },
                { numero: "25+", texto: "Países de Cobertura", icon: Globe },
                { numero: "50%", texto: "Reducción de Costos", icon: TrendingDown },
                { numero: "24/7", texto: "Soporte Especializado", icon: Headphones },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="glass-morphism p-6 rounded-2xl hover:scale-105 transition-all duration-300 card-3d"
                  whileHover={{ y: -5 }}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.numero}</div>
                  <div className="text-gray-600 text-sm">{stat.texto}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* Problem Statement */}
        <motion.section ref={problemRef} className="py-20 bg-gradient-to-br from-red-50 to-orange-50 relative">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={isProblemInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <AlertTriangle className="w-16 h-16 text-orange-500 mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                La Complejidad de la Gestión de Nómina
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                La gestión de nóminas es una tarea muy compleja y delicada, ya que las decisiones afectan los salarios
                de los empleados. Los errores y cálculos errados pueden provocar insatisfacción de empleados e incluso
                sanciones empresariales.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  titulo: "Complejidad Regulatoria",
                  descripcion:
                    "Leyes laborales y fiscales en constante cambio que requieren conocimiento especializado",
                  icon: FileText,
                  problemas: [
                    "Regulaciones cambiantes",
                    "Múltiples jurisdicciones",
                    "Sanciones por errores",
                    "Cumplimiento complejo",
                  ],
                },
                {
                  titulo: "Cálculos Complejos",
                  descripcion:
                    "Procesamiento de impuestos, deducciones, bonificaciones y beneficios con precisión total",
                  icon: Calculator,
                  problemas: [
                    "Cálculos manuales propensos a errores",
                    "Múltiples tipos de deducciones",
                    "Horas extras variables",
                    "Comisiones complejas",
                  ],
                },
                {
                  titulo: "Recursos Limitados",
                  descripcion: "Equipos pequeños de RRHH sin tiempo ni expertise para gestión especializada",
                  icon: Users,
                  problemas: ["Personal limitado", "Falta de expertise", "Tiempo insuficiente", "Alta rotación RRHH"],
                },
              ].map((problema, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isProblemInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="h-full glass-morphism border-0 hover:shadow-xl transition-all duration-300">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <problema.icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-800">{problema.titulo}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-600 mb-4 leading-relaxed">
                        {problema.descripcion}
                      </CardDescription>
                      <div className="space-y-2">
                        {problema.problemas.map((item, pIndex) => (
                          <div key={pIndex} className="flex items-center text-sm text-red-600">
                            <AlertTriangle className="w-4 h-4 mr-2 flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Servicios de Nómina */}
        <motion.section ref={servicesRef} className="py-20 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Nuestros Servicios de Nómina</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Soluciones integrales que cubren todos los aspectos del procesamiento de nómina y beneficios
                obligatorios
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {serviciosNomina.map((servicio, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Card className="h-full glass-morphism border-0 hover:shadow-2xl transition-all duration-500 card-3d magnetic">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                          <servicio.icon className="w-8 h-8 text-white" />
                        </div>
                        <Badge variant="outline" className="text-sm">
                          {servicio.precio}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-800 mb-2">{servicio.titulo}</CardTitle>
                      <CardDescription className="text-gray-600 leading-relaxed">
                        {servicio.descripcion}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-800 mb-3">Beneficios Incluidos:</h4>
                        <div className="grid grid-cols-1 gap-2">
                          {servicio.beneficios.map((beneficio, bIndex) => (
                            <div key={bIndex} className="flex items-center text-sm text-gray-700">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                              <span>{beneficio}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-800 mb-3">Casos de Uso:</h4>
                        <div className="grid grid-cols-1 gap-2">
                          {servicio.casos.map((caso, cIndex) => (
                            <div key={cIndex} className="flex items-center text-sm text-blue-600">
                              <ArrowRight className="w-3 h-3 mr-2 flex-shrink-0" />
                              <span>{caso}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white wave-button">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Solicitar Información
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Tipos de Empresas */}
        <motion.section ref={empresasRef} className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 relative">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={isEmpresasInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">¿Qué Empresas se Benefician?</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Nuestros servicios están diseñados para diferentes tipos de organizaciones que buscan optimizar su
                gestión de nómina
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {tiposEmpresas.map((empresa, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isEmpresasInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="h-full glass-morphism border-0 hover:shadow-2xl transition-all duration-500 card-3d magnetic">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <empresa.icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-800 mb-2">{empresa.tipo}</CardTitle>
                      <Badge variant="outline" className="mb-4">
                        {empresa.casos}
                      </Badge>
                      <CardDescription className="text-gray-600 leading-relaxed">{empresa.descripcion}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-800 mb-3">Características:</h4>
                        <div className="space-y-2">
                          {empresa.caracteristicas.map((caracteristica, cIndex) => (
                            <div key={cIndex} className="flex items-center text-sm text-gray-700">
                              <AlertTriangle className="w-3 h-3 text-orange-500 mr-2 flex-shrink-0" />
                              <span>{caracteristica}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-800 mb-3">Beneficios con Karpentter:</h4>
                        <div className="space-y-2">
                          {empresa.beneficios.map((beneficio, bIndex) => (
                            <div key={bIndex} className="flex items-center text-sm text-green-700">
                              <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                              <span>{beneficio}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Razones para Subcontratar */}
        <motion.section ref={razonesRef} className="py-20 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={isRazonesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
                ¿Por qué Subcontratar con Karpentter?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Descubra las ventajas competitivas que obtiene al confiar su nómina a nuestros expertos
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {razonesSubcontratacion.map((razon, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isRazonesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Card className="h-full glass-morphism border-0 hover:shadow-2xl transition-all duration-500 card-3d magnetic">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 pulse-glow">
                        <razon.icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-800 mb-2">{razon.titulo}</CardTitle>
                      <div className="flex justify-center gap-2 mb-4">
                        <Badge className="bg-green-100 text-green-700">{razon.impacto}</Badge>
                        <Badge variant="outline">{razon.beneficio}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-600 mb-6 leading-relaxed">
                        {razon.descripcion}
                      </CardDescription>

                      <div className="space-y-2">
                        {razon.detalles.map((detalle, dIndex) => (
                          <div key={dIndex} className="flex items-center text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            <span>{detalle}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Beneficios Obligatorios */}
        <motion.section ref={beneficiosRef} className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={isBeneficiosInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
                Administración de Beneficios Obligatorios
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                Centralice el cumplimiento de beneficios administrativos para su personal a través de Karpentter.
                Manejamos la complejidad de beneficios legales implementados por el gobierno.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {beneficiosObligatorios.map((categoria, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isBeneficiosInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="h-full glass-morphism border-0 hover:shadow-xl transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-gray-800 mb-2">{categoria.categoria}</CardTitle>
                      <CardDescription className="text-gray-600 leading-relaxed">
                        {categoria.descripcion}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-800 mb-3">Elementos Incluidos:</h4>
                        <div className="space-y-2">
                          {categoria.elementos.map((elemento, eIndex) => (
                            <div key={eIndex} className="flex items-center text-sm text-gray-700">
                              <Shield className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" />
                              <span>{elemento}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                          <p className="text-sm text-yellow-800">
                            <strong>Complejidad:</strong> {categoria.complejidad}
                          </p>
                        </div>
                        <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                          <p className="text-sm text-red-800">
                            <strong>Riesgo:</strong> {categoria.riesgo}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Ventajas de Información */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ventajasInformacion.map((ventaja, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isBeneficiosInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                >
                  <Card className="glass-morphism border-0 hover:shadow-xl transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-gray-800 mb-2">{ventaja.titulo}</CardTitle>
                      <CardDescription className="text-gray-600 leading-relaxed">{ventaja.descripcion}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 gap-2">
                        {ventaja.caracteristicas.map((caracteristica, cIndex) => (
                          <div key={cIndex} className="flex items-center text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            <span>{caracteristica}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Testimonios */}
        <motion.section ref={testimoniosRef} className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={isTestimoniosInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Casos de Éxito Reales</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Descubra cómo empresas como la suya han transformado su gestión de nómina con Karpentter
              </p>
            </motion.div>

            <div className="relative">
              <motion.div
                key={testimonioActivo}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="max-w-6xl mx-auto"
              >
                <Card className="glass-morphism border-0 shadow-2xl">
                  <CardContent className="p-8 md:p-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      <div>
                        <div className="flex items-center mb-6">
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
                            <Building className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-800">
                              {testimoniosClientes[testimonioActivo].empresa}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Badge variant="outline">{testimoniosClientes[testimonioActivo].sector}</Badge>
                              <Badge variant="outline">{testimoniosClientes[testimonioActivo].empleados}</Badge>
                            </div>
                          </div>
                        </div>

                        <blockquote className="text-lg text-gray-700 italic mb-6 leading-relaxed">
                          "{testimoniosClientes[testimonioActivo].testimonio}"
                        </blockquote>

                        <div className="flex items-center">
                          <div>
                            <div className="font-semibold text-gray-800">
                              {testimoniosClientes[testimonioActivo].persona}
                            </div>
                            <div className="text-sm text-gray-600">{testimoniosClientes[testimonioActivo].cargo}</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="p-6 bg-red-50 rounded-xl border-l-4 border-red-400">
                          <h4 className="font-semibold text-red-800 mb-2">Problema Inicial:</h4>
                          <p className="text-red-700 text-sm">{testimoniosClientes[testimonioActivo].problema}</p>
                        </div>

                        <div className="p-6 bg-blue-50 rounded-xl border-l-4 border-blue-400">
                          <h4 className="font-semibold text-blue-800 mb-2">Solución Implementada:</h4>
                          <p className="text-blue-700 text-sm">{testimoniosClientes[testimonioActivo].solucion}</p>
                        </div>

                        <div className="p-6 bg-green-50 rounded-xl border-l-4 border-green-400">
                          <h4 className="font-semibold text-green-800 mb-3">Resultados Obtenidos:</h4>
                          <div className="space-y-2">
                            {testimoniosClientes[testimonioActivo].resultados.map((resultado, rIndex) => (
                              <div key={rIndex} className="flex items-center text-sm text-green-700">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                                <span>{resultado}</span>
                              </div>
                            ))}
                          </div>
                          <div className="flex gap-4 mt-4">
                            <Badge className="bg-green-100 text-green-700">
                              <DollarSign className="w-3 h-3 mr-1" />
                              {testimoniosClientes[testimonioActivo].ahorro}
                            </Badge>
                            <Badge className="bg-blue-100 text-blue-700">
                              <Clock className="w-3 h-3 mr-1" />
                              {testimoniosClientes[testimonioActivo].tiempo}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Navigation */}
              <div className="flex justify-center mt-8 gap-2">
                {testimoniosClientes.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setTestimonioActivo(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === testimonioActivo ? "bg-blue-600 scale-125" : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* FAQ */}
        <motion.section ref={faqRef} className="py-20 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Preguntas Frecuentes</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Resolvemos las dudas más comunes sobre nuestros servicios de nómina
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {preguntasFrecuentes.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="mb-4"
                >
                  <Card className="glass-morphism border-0 hover:shadow-lg transition-all duration-300">
                    <CardHeader
                      className="cursor-pointer"
                      onClick={() => setPreguntaAbierta(preguntaAbierta === index ? null : index)}
                    >
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-semibold text-gray-800 text-left">{faq.pregunta}</CardTitle>
                        <motion.div
                          animate={{ rotate: preguntaAbierta === index ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ArrowRight className="w-5 h-5 text-blue-600" />
                        </motion.div>
                      </div>
                    </CardHeader>
                    {preguntaAbierta === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <CardContent className="pt-0">
                          <p className="text-gray-600 leading-relaxed">{faq.respuesta}</p>
                        </CardContent>
                      </motion.div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CTA Final */}
        <motion.section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white relative overflow-hidden">
          {/* Floating Elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce delay-1000"></div>
          <div className="absolute bottom-10 right-10 w-16 h-16 bg-blue-400/20 rounded-full animate-bounce delay-2000"></div>
          <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-purple-400/20 rounded-full animate-pulse delay-3000"></div>

          <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Transforme su Gestión de Nómina Hoy</h2>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
                Únase a las empresas líderes que confían en Karpentter para optimizar sus procesos de nómina y liberar
                recursos para su crecimiento
              </p>

              {/* Garantías */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
                {[
                  { icon: ShieldCheck, texto: "99.9% Precisión Garantizada" },
                  { icon: Clock, texto: "Implementación en 2-4 Semanas" },
                  { icon: Headphones, texto: "Soporte 24/7 Especializado" },
                ].map((garantia, index) => (
                  <div key={index} className="flex items-center justify-center text-blue-100">
                    <garantia.icon className="w-6 h-6 mr-2" />
                    <span>{garantia.texto}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button
                  size="lg"
                  className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 text-lg wave-button magnetic"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Solicitar Consulta Gratuita
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg glass-shine magnetic"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Descargar Caso de Estudio
                </Button>
              </div>

              {/* Testimonios resumidos */}
              <div className="text-center">
                <p className="text-blue-200 mb-2">Más de 500 empresas confían en nosotros</p>
                <div className="flex justify-center items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                  <span className="text-blue-100 ml-2">4.9/5 en satisfacción del cliente</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}
