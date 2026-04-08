"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Shield,
  Mail,
  Lock,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Users,
  Building,
  Globe,
  Server,
  Zap,
  Clock,
  DollarSign,
  ArrowRight,
  ChevronRight,
  Star,
  CheckCircle,
  FileText,
} from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"
import "../../styles/spambrella-animations.css"

export default function SpambrellaContent() {
  const isMobile = useMobile()
  const [activeTab, setActiveTab] = useState("features")

  // Referencias para las secciones
  const heroRef = useRef(null)
  const partnershipRef = useRef(null)
  const featuresRef = useRef(null)
  const benefitsRef = useRef(null)
  const testimonialsRef = useRef(null)
  const pricingRef = useRef(null)
  const faqRef = useRef(null)
  const ctaRef = useRef(null)

  // Controles de animación
  const heroControls = useAnimation()
  const partnershipControls = useAnimation()
  const featuresControls = useAnimation()
  const benefitsControls = useAnimation()
  const testimonialsControls = useAnimation()
  const pricingControls = useAnimation()
  const faqControls = useAnimation()
  const ctaControls = useAnimation()

  // Detectar cuando las secciones están en vista
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 })
  const partnershipInView = useInView(partnershipRef, { once: true, amount: 0.3 })
  const featuresInView = useInView(featuresRef, { once: true, amount: 0.3 })
  const benefitsInView = useInView(benefitsRef, { once: true, amount: 0.3 })
  const testimonialsInView = useInView(testimonialsRef, { once: true, amount: 0.3 })
  const pricingInView = useInView(pricingRef, { once: true, amount: 0.3 })
  const faqInView = useInView(faqRef, { once: true, amount: 0.3 })
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 })

  // Iniciar animaciones cuando las secciones están en vista
  useEffect(() => {
    if (heroInView) heroControls.start("visible")
    if (partnershipInView) partnershipControls.start("visible")
    if (featuresInView) featuresControls.start("visible")
    if (benefitsInView) benefitsControls.start("visible")
    if (testimonialsInView) testimonialsControls.start("visible")
    if (pricingInView) pricingControls.start("visible")
    if (faqInView) faqControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [
    heroInView,
    partnershipInView,
    featuresInView,
    benefitsInView,
    testimonialsInView,
    pricingInView,
    faqInView,
    ctaInView,
    heroControls,
    partnershipControls,
    featuresControls,
    benefitsControls,
    testimonialsControls,
    pricingControls,
    faqControls,
    ctaControls,
  ])

  // Datos de características
  const features = [
    {
      title: "Protección Anti-Spam Avanzada",
      description:
        "Filtrado multicapa que bloquea más del 99.9% del spam antes de que llegue a su bandeja de entrada, reduciendo el ruido y aumentando la productividad.",
      icon: <Shield className="h-10 w-10 text-blue-500" />,
      stats: "99.9% de efectividad",
    },
    {
      title: "Defensa Anti-Phishing",
      description:
        "Tecnología de detección de phishing que identifica y bloquea intentos de suplantación de identidad y ataques dirigidos en tiempo real.",
      icon: <AlertTriangle className="h-10 w-10 text-amber-500" />,
      stats: "Protección contra el 100% de dominios conocidos de phishing",
    },
    {
      title: "Escaneo de Malware",
      description:
        "Análisis profundo de archivos adjuntos y enlaces para detectar y neutralizar malware, ransomware y otras amenazas antes de que puedan causar daño.",
      icon: <Lock className="h-10 w-10 text-green-500" />,
      stats: "Detección de amenazas en menos de 100ms",
    },
    {
      title: "Continuidad del Correo",
      description:
        "Garantiza el acceso ininterrumpido al correo electrónico incluso durante interrupciones del servidor, con almacenamiento en cola de hasta 14 días.",
      icon: <Clock className="h-10 w-10 text-purple-500" />,
      stats: "99.999% de tiempo de actividad",
    },
    {
      title: "Cifrado de Correo",
      description:
        "Cifrado de extremo a extremo para proteger la información confidencial en tránsito, cumpliendo con regulaciones como GDPR, HIPAA y PCI DSS.",
      icon: <Mail className="h-10 w-10 text-indigo-500" />,
      stats: "Cifrado AES-256 de grado militar",
    },
    {
      title: "Análisis y Reportes",
      description:
        "Panel de control intuitivo con informes detallados sobre amenazas, patrones de tráfico y cumplimiento normativo para una visibilidad completa.",
      icon: <BarChart3 className="h-10 w-10 text-teal-500" />,
      stats: "Más de 50 tipos de informes personalizables",
    },
  ]

  // Datos de beneficios
  const benefits = [
    {
      title: "Protección Empresarial Completa",
      description:
        "Spambrella ofrece una solución integral que protege a su organización contra todas las amenazas basadas en correo electrónico, desde spam básico hasta ataques sofisticados de phishing y malware.",
      icon: <Building className="h-8 w-8 text-blue-600" />,
    },
    {
      title: "Implementación Rápida y Sin Complicaciones",
      description:
        "La configuración toma menos de 10 minutos sin necesidad de hardware o software adicional. La integración perfecta con Microsoft 365, Google Workspace y otros servicios de correo electrónico.",
      icon: <Zap className="h-8 w-8 text-amber-600" />,
    },
    {
      title: "Reducción de Costos Operativos",
      description:
        "Minimice el tiempo y los recursos dedicados a gestionar problemas relacionados con el correo electrónico. Reduzca la carga de trabajo del equipo de TI y los costos asociados con la recuperación de brechas de seguridad.",
      icon: <DollarSign className="h-8 w-8 text-green-600" />,
    },
    {
      title: "Cumplimiento Normativo Garantizado",
      description:
        "Cumpla con regulaciones como GDPR, HIPAA, PCI DSS y otras normativas de protección de datos con herramientas de cifrado, archivo y auditoría integradas.",
      icon: <FileText className="h-8 w-8 text-purple-600" />,
    },
    {
      title: "Soporte Técnico 24/7",
      description:
        "Acceso a un equipo de expertos en seguridad disponible las 24 horas, los 7 días de la semana, para resolver cualquier problema o consulta relacionada con la seguridad del correo electrónico.",
      icon: <Users className="h-8 w-8 text-indigo-600" />,
    },
    {
      title: "Escalabilidad para Cualquier Tamaño de Empresa",
      description:
        "Soluciones flexibles que se adaptan a organizaciones desde 5 hasta 500,000+ usuarios, con la capacidad de crecer junto con su empresa sin comprometer el rendimiento.",
      icon: <Globe className="h-8 w-8 text-teal-600" />,
    },
  ]

  // Datos de testimonios
  const testimonials = [
    {
      name: "Carlos Rodríguez",
      position: "Director de TI, Grupo Financiero Centroamericano",
      company: "FinGroup CA",
      quote:
        "Desde que implementamos Spambrella a través de Karpentter, los incidentes de seguridad relacionados con el correo electrónico se han reducido en un 98%. La facilidad de implementación y la robustez de la protección superaron nuestras expectativas.",
      image: "/placeholder.svg?height=80&width=80&query=professional man",
      rating: 5,
    },
    {
      name: "María González",
      position: "CISO, Hospital Metropolitano",
      company: "Hospital Metropolitano",
      quote:
        "En el sector de salud, la seguridad de los datos es crítica. Spambrella nos ha permitido cumplir con HIPAA y proteger la información sensible de nuestros pacientes. El soporte técnico de Karpentter ha sido excepcional durante todo el proceso.",
      image: "/placeholder.svg?height=80&width=80&query=professional woman",
      rating: 5,
    },
    {
      name: "Alejandro Méndez",
      position: "Gerente de Operaciones, Distribuidora Nacional",
      company: "DistriNacional",
      quote:
        "Nuestra empresa recibía cientos de correos fraudulentos diariamente. Con Spambrella, nuestras bandejas de entrada están limpias y nuestros empleados pueden concentrarse en lo importante. La implementación con Karpentter fue rápida y sin interrupciones.",
      image: "/placeholder.svg?height=80&width=80&query=business man",
      rating: 4,
    },
  ]

  // Datos de precios
  const pricingPlans = [
    {
      name: "Essentials",
      description: "Protección básica para pequeñas empresas",
      price: "$3.50",
      period: "usuario/mes",
      features: [
        "Filtrado anti-spam y anti-malware",
        "Protección anti-phishing básica",
        "Continuidad de correo por 7 días",
        "Soporte por correo electrónico",
        "Panel de control básico",
      ],
      recommended: false,
      cta: "Comenzar Prueba Gratuita",
    },
    {
      name: "Professional",
      description: "Seguridad completa para empresas en crecimiento",
      price: "$5.75",
      period: "usuario/mes",
      features: [
        "Todo lo de Essentials",
        "Protección anti-phishing avanzada",
        "Cifrado de correo electrónico",
        "Continuidad de correo por 14 días",
        "Soporte 24/7 por teléfono y correo",
        "Informes avanzados y análisis",
      ],
      recommended: true,
      cta: "Solución Recomendada",
    },
    {
      name: "Enterprise",
      description: "Máxima seguridad para grandes organizaciones",
      price: "Personalizado",
      period: "",
      features: [
        "Todo lo de Professional",
        "Protección contra amenazas dirigidas",
        "Archivo de correo ilimitado",
        "DLP (Prevención de pérdida de datos)",
        "Integración con SIEM",
        "Gerente de cuenta dedicado",
        "Implementación asistida",
      ],
      recommended: false,
      cta: "Contactar para Cotización",
    },
  ]

  // Datos de preguntas frecuentes
  const faqs = [
    {
      question: "¿Cómo funciona la integración de Spambrella con nuestro sistema de correo actual?",
      answer:
        "Spambrella se integra fácilmente con cualquier proveedor de correo electrónico mediante un simple cambio en los registros MX. No requiere instalación de hardware o software adicional. La configuración toma menos de 10 minutos y es compatible con Microsoft 365, Google Workspace, Exchange y prácticamente cualquier servicio de correo electrónico.",
    },
    {
      question: "¿Spambrella causa retrasos en la entrega de correos electrónicos?",
      answer:
        "No. Spambrella procesa los correos electrónicos en tiempo real con un retraso promedio de menos de 100 milisegundos. La arquitectura de alta disponibilidad garantiza que el procesamiento sea rápido y eficiente, sin impacto perceptible en la entrega de correos legítimos.",
    },
    {
      question: "¿Qué sucede si nuestro servidor de correo se cae?",
      answer:
        "La función de continuidad del correo de Spambrella almacena temporalmente todos los mensajes entrantes y salientes cuando su servidor principal no está disponible. Los usuarios pueden seguir enviando y recibiendo correos a través del portal web de emergencia. Una vez que su servidor vuelve a estar en línea, todos los mensajes se entregan automáticamente.",
    },
    {
      question: "¿Cómo maneja Spambrella los falsos positivos?",
      answer:
        "Spambrella utiliza múltiples capas de filtrado y aprendizaje automático para minimizar los falsos positivos. Los usuarios tienen acceso a cuarentenas personales donde pueden revisar los mensajes bloqueados. Los administradores pueden ajustar las políticas de filtrado según las necesidades específicas de la organización para optimizar la precisión.",
    },
    {
      question: "¿Qué tipo de soporte ofrece Karpentter como socio de Spambrella?",
      answer:
        "Como socio oficial de Spambrella, Karpentter ofrece soporte técnico completo que incluye implementación, configuración, capacitación, resolución de problemas y optimización continua. Nuestro equipo está certificado en Spambrella y proporciona asistencia en español e inglés, con tiempos de respuesta garantizados según el plan de servicio contratado.",
    },
    {
      question: "¿Spambrella cumple con las regulaciones de protección de datos?",
      answer:
        "Sí, Spambrella cumple con GDPR, HIPAA, PCI DSS, CCPA y otras regulaciones de protección de datos. La plataforma ofrece cifrado de correo electrónico, políticas de retención personalizables, controles de acceso basados en roles y registros de auditoría completos para garantizar el cumplimiento normativo.",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="pt-32 pb-20 px-4 md:px-6 relative overflow-hidden bg-gray-900"
        initial="hidden"
        animate={heroControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-purple-950/40 to-green-950/40"></div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/30 rounded-full shield-float"></div>
          <div
            className="absolute top-40 right-32 w-24 h-24 bg-green-500/30 rounded-full shield-float"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute bottom-20 left-1/3 w-40 h-40 bg-purple-500/30 rounded-full shield-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute top-1/4 right-1/4 w-16 h-16 bg-teal-500/30 rounded-full shield-float"
            style={{ animationDelay: "1.5s" }}
          ></div>
        </div>

        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <Badge className="mb-4 px-3 py-1 bg-blue-600 text-white border-none text-sm">
              Socio Oficial de Spambrella
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Protección de Correo Electrónico de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
                Nivel Empresarial
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Seguridad avanzada contra spam, phishing, malware y otras amenazas para mantener su correo electrónico
              protegido y su negocio seguro.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg" asChild>
                <Link href="/contact">
                  <Shield className="w-5 h-5 mr-2" />
                  Solicitar Demostración
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <Shield className="w-6 h-6 text-blue-400 mr-2" />
                  <h3 className="text-xl font-semibold text-white">99.9%</h3>
                </div>
                <p className="text-gray-300">Bloqueo de spam y amenazas</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="w-6 h-6 text-green-400 mr-2" />
                  <h3 className="text-xl font-semibold text-white">10 minutos</h3>
                </div>
                <p className="text-gray-300">Implementación rápida</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <Users className="w-6 h-6 text-purple-400 mr-2" />
                  <h3 className="text-xl font-semibold text-white">+10,000</h3>
                </div>
                <p className="text-gray-300">Empresas protegidas</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Partnership Section */}
      <motion.section
        ref={partnershipRef}
        className="py-16 md:py-24 px-4 md:px-6 bg-white"
        initial="hidden"
        animate={partnershipControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={partnershipInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-4 px-3 py-1 bg-blue-100 text-blue-800 border-none">Alianza Estratégica</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Karpentter: Socio Oficial de <span className="text-blue-600">Spambrella</span> en Latinoamérica
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Como socio oficial de Spambrella, Karpentter ofrece soluciones avanzadas de seguridad de correo
                electrónico respaldadas por una de las plataformas más reconocidas a nivel mundial.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">
                    <span className="font-semibold">Implementación y configuración especializada</span> adaptada a las
                    necesidades específicas de su empresa.
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">
                    <span className="font-semibold">Soporte técnico local</span> en español con tiempos de respuesta
                    garantizados.
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">
                    <span className="font-semibold">Capacitación personalizada</span> para administradores y usuarios
                    finales.
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">
                    <span className="font-semibold">Facturación local</span> en moneda nacional y cumplimiento con
                    regulaciones fiscales locales.
                  </p>
                </div>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                <Link href="/contact">
                  Conocer más sobre nuestra alianza
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={partnershipInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-xl overflow-hidden shadow-xl border border-gray-200">
                <div className="aspect-video relative">
                  <Image
                    src="/placeholder.svg?height=600&width=800&query=email security dashboard"
                    alt="Plataforma Spambrella"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                    <div className="p-6">
                      <div className="flex items-center mb-3">
                        <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                        <span className="text-white text-sm">Protección Activa</span>
                      </div>
                      <h3 className="text-white text-xl font-bold">Panel de Control Spambrella</h3>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Shield className="w-5 h-5 text-green-500 mr-2" />
                      <span className="font-medium">Estado: Protegido</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Activo</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-gray-500 text-sm">Spam Bloqueado</p>
                      <p className="font-bold text-lg">1,432</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Phishing</p>
                      <p className="font-bold text-lg">28</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Malware</p>
                      <p className="font-bold text-lg">7</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-blue-600 rounded-lg p-4 shadow-lg hidden md:block">
                <div className="flex items-center">
                  <div className="p-2 bg-white rounded-full mr-3">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Certificación Oficial</p>
                    <p className="text-blue-200 text-sm">Partner Premium</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        ref={featuresRef}
        className="py-16 md:py-24 px-4 md:px-6 bg-gray-50"
        initial="hidden"
        animate={featuresControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 px-3 py-1 bg-blue-100 text-blue-800 border-none">Características</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Protección Completa para su Correo Electrónico</h2>
            <p className="text-lg text-gray-700">
              Spambrella ofrece una suite completa de herramientas de seguridad diseñadas para proteger su
              infraestructura de correo electrónico contra todas las amenazas conocidas y emergentes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 feature-card"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-blue-50 rounded-lg">{feature.icon}</div>
                    <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100">{feature.stats}</Badge>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <div className="pt-4 border-t border-gray-100">
                    <Link href="#" className="text-blue-600 hover:text-blue-800 font-medium flex items-center text-sm">
                      Más información
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" size="lg" asChild>
              <Link href="/contact">
                Ver todas las características
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* Benefits Section */}
      <motion.section
        ref={benefitsRef}
        className="py-16 md:py-24 px-4 md:px-6 bg-white"
        initial="hidden"
        animate={benefitsControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 px-3 py-1 bg-green-100 text-green-800 border-none">Beneficios</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Por qué elegir Spambrella para su empresa?</h2>
            <p className="text-lg text-gray-700">
              Descubra cómo Spambrella puede transformar la seguridad de su correo electrónico, proteger su información
              sensible y aumentar la productividad de su equipo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={benefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-start">
                  <div className="p-2 bg-gray-100 rounded-lg mr-4 flex-shrink-0">{benefit.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-blue-50 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Compatibilidad Universal</h3>
                <p className="text-gray-700 mb-6">
                  Spambrella se integra perfectamente con todos los principales proveedores de correo electrónico y
                  plataformas empresariales, garantizando una protección completa sin importar su infraestructura
                  actual.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span>Microsoft 365</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span>Google Workspace</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span>Exchange Server</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span>Zimbra</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span>Amazon WorkMail</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span>Cualquier servidor SMTP</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex justify-center items-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="relative w-full h-12">
                    <Image
                      src="/placeholder.svg?height=100&width=200&query=microsoft 365 logo"
                      alt="Microsoft 365"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="flex justify-center items-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="relative w-full h-12">
                    <Image
                      src="/placeholder.svg?height=100&width=200&query=google workspace logo"
                      alt="Google Workspace"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="flex justify-center items-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="relative w-full h-12">
                    <Image
                      src="/placeholder.svg?height=100&width=200&query=exchange server logo"
                      alt="Exchange Server"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="flex justify-center items-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="relative w-full h-12">
                    <Image
                      src="/placeholder.svg?height=100&width=200&query=zimbra logo"
                      alt="Zimbra"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="flex justify-center items-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="relative w-full h-12">
                    <Image
                      src="/placeholder.svg?height=100&width=200&query=amazon workmail logo"
                      alt="Amazon WorkMail"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="flex justify-center items-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="relative w-full h-12">
                    <Server className="w-12 h-12 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        ref={testimonialsRef}
        className="py-16 md:py-24 px-4 md:px-6 bg-gray-50"
        initial="hidden"
        animate={testimonialsControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 px-3 py-1 bg-purple-100 text-purple-800 border-none">Testimonios</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Lo que dicen nuestros clientes</h2>
            <p className="text-lg text-gray-700">
              Empresas de todos los tamaños y sectores confían en Spambrella y Karpentter para proteger su correo
              electrónico y mantener sus datos seguros.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md p-6 testimonial-card"
              >
                <div className="flex items-center mb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{testimonial.name}</h3>
                    <p className="text-gray-600 text-sm">{testimonial.position}</p>
                    <p className="text-gray-500 text-xs">{testimonial.company}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50" asChild>
              <Link href="/casos-estudio">
                Ver casos de estudio
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section
        ref={faqRef}
        className="py-16 md:py-24 px-4 md:px-6 bg-white"
        initial="hidden"
        animate={faqControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 px-3 py-1 bg-amber-100 text-amber-800 border-none">Preguntas Frecuentes</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Respuestas a sus dudas</h2>
            <p className="text-lg text-gray-700">
              Encuentre respuestas a las preguntas más comunes sobre Spambrella y cómo puede beneficiar a su
              organización.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                  <AccordionTrigger className="text-lg font-medium">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-gray-700">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-700 mb-4">¿No encuentra la respuesta que busca?</p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
              <Link href="/contact">Contáctenos para más información</Link>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        ref={ctaRef}
        className="py-16 md:py-24 px-4 md:px-6 bg-blue-900 relative overflow-hidden"
        initial="hidden"
        animate={ctaControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-800 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-800 rounded-full translate-x-1/3 translate-y-1/3 opacity-50"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 px-3 py-1 bg-white text-blue-800 border-none">Comience Hoy</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white">
              Proteja su correo electrónico con Spambrella y Karpentter
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Implemente una solución de seguridad de correo electrónico de nivel empresarial en minutos y mantenga su
              organización protegida contra las amenazas más avanzadas.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-6 text-lg" asChild>
                <Link href="/contact">
                  <Shield className="w-5 h-5 mr-2" />
                  Solicitar Demostración
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-blue-800 px-8 py-6 text-lg"
                asChild
              >
                <Link href="/contact">
                  <Mail className="w-5 h-5 mr-2" />
                  Contactar a un Especialista
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
