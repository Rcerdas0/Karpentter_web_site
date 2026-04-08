"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation, useInView, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { useMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Users, Lightbulb, Award, Coffee, Target, TrendingUp, Zap, ChevronRight, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

// Optimización: Componentes lazy-loaded
const LazyParticles = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-blue-500 opacity-20"
          style={{
            width: Math.random() * 20 + 10,
            height: Math.random() * 20 + 10,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * -100 - 50],
            x: [0, Math.random() * 100 - 50],
            opacity: [0.2, 0],
            scale: [1, Math.random() * 0.5 + 0.5],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            ease: "linear",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  )
}

// Valores de la empresa
const companyValues = [
  {
    id: "innovacion",
    title: "Innovación",
    description:
      "Buscamos constantemente nuevas formas de mejorar nuestros servicios y ofrecer soluciones más eficientes y efectivas para nuestros clientes.",
    icon: <Lightbulb className="w-10 h-10" />,
    color: "bg-amber-100 text-amber-700",
    iconBg: "bg-amber-200",
  },
  {
    id: "excelencia",
    title: "Excelencia",
    description:
      "Nos esforzamos por la excelencia en todo lo que hacemos, desde el desarrollo de software hasta la atención al cliente.",
    icon: <Award className="w-10 h-10" />,
    color: "bg-blue-100 text-blue-700",
    iconBg: "bg-blue-200",
  },
  {
    id: "integridad",
    title: "Integridad",
    description:
      "Actuamos con honestidad y transparencia en todas nuestras interacciones con clientes, socios y empleados.",
    icon: <Target className="w-10 h-10" />,
    color: "bg-green-100 text-green-700",
    iconBg: "bg-green-200",
  },
  {
    id: "colaboracion",
    title: "Colaboración",
    description: "Creemos en el poder del trabajo en equipo y la colaboración para lograr resultados excepcionales.",
    icon: <Users className="w-10 h-10" />,
    color: "bg-purple-100 text-purple-700",
    iconBg: "bg-purple-200",
  },
  {
    id: "pasion",
    title: "Pasión",
    description: "Amamos lo que hacemos y nos apasiona ayudar a nuestros clientes a alcanzar sus objetivos.",
    icon: <Heart className="w-10 h-10" />,
    color: "bg-red-100 text-red-700",
    iconBg: "bg-red-200",
  },
  {
    id: "crecimiento",
    title: "Crecimiento",
    description:
      "Fomentamos el desarrollo personal y profesional de nuestro equipo, invirtiendo en su formación continua.",
    icon: <TrendingUp className="w-10 h-10" />,
    color: "bg-emerald-100 text-emerald-700",
    iconBg: "bg-emerald-200",
  },
]

// Pilares culturales
const culturalPillars = [
  {
    title: "Equilibrio vida-trabajo",
    description:
      "Promovemos un equilibrio saludable entre la vida personal y profesional, con horarios flexibles y opciones de trabajo remoto.",
    icon: <Coffee className="w-8 h-8" />,
  },
  {
    title: "Ambiente inclusivo",
    description:
      "Valoramos la diversidad y creamos un entorno donde todas las personas se sienten bienvenidas y respetadas.",
    icon: <Users className="w-8 h-8" />,
  },
  {
    title: "Aprendizaje continuo",
    description:
      "Fomentamos una cultura de aprendizaje constante, con acceso a recursos educativos y oportunidades de desarrollo.",
    icon: <Lightbulb className="w-8 h-8" />,
  },
  {
    title: "Reconocimiento",
    description:
      "Celebramos los logros individuales y colectivos, reconociendo el esfuerzo y la dedicación de nuestro equipo.",
    icon: <Award className="w-8 h-8" />,
  },
]

// Testimonios de empleados
const testimonials = [
  {
    name: "María Rodríguez",
    position: "Directora de Operaciones",
    quote:
      "Trabajar en Karpentter me ha permitido crecer profesionalmente en un ambiente que valora mis ideas y contribuciones. La cultura de innovación y colaboración es realmente inspiradora.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Carlos Jiménez",
    position: "Desarrollador Senior",
    quote:
      "Lo que más valoro de Karpentter es el equilibrio entre la excelencia profesional y el bienestar personal. Aquí puedo desarrollar soluciones innovadoras mientras mantengo un estilo de vida saludable.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Ana Vargas",
    position: "Especialista en Finanzas",
    quote:
      "En Karpentter encontré un equipo que comparte mis valores de integridad y excelencia. Cada día es una oportunidad para aprender y crecer junto a profesionales excepcionales.",
    image: "/placeholder.svg?height=400&width=400",
  },
]

// Beneficios para empleados
const benefits = [
  {
    title: "Horario flexible",
    description: "Adaptamos los horarios a las necesidades personales de cada miembro del equipo.",
    icon: <Clock />,
  },
  {
    title: "Trabajo remoto",
    description: "Ofrecemos opciones de trabajo híbrido y remoto para mayor comodidad.",
    icon: <Home />,
  },
  {
    title: "Desarrollo profesional",
    description: "Invertimos en la formación continua y el crecimiento de nuestro equipo.",
    icon: <GraduationCap />,
  },
  {
    title: "Ambiente colaborativo",
    description: "Fomentamos un entorno de trabajo positivo y colaborativo.",
    icon: <Users />,
  },
  {
    title: "Seguro médico",
    description: "Proporcionamos cobertura médica privada para nuestros empleados.",
    icon: <Heart />,
  },
  {
    title: "Actividades de equipo",
    description: "Organizamos eventos y actividades para fortalecer los lazos entre compañeros.",
    icon: <PartyPopper />,
  },
]

// Imágenes de la cultura empresarial (optimizadas para carga rápida)
const cultureImages = [
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Equipo de Karpentter colaborando",
    width: 600,
    height: 400,
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Oficinas de Karpentter",
    width: 600,
    height: 400,
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Evento de equipo",
    width: 600,
    height: 400,
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Sesión de trabajo colaborativo",
    width: 600,
    height: 400,
  },
]

// Componente optimizado para renderizar iconos
const IconWrapper = ({ children, className }) => (
  <div className={cn("rounded-full p-3 flex items-center justify-center", className)}>{children}</div>
)

// Componente de valor con animación optimizada
const ValueCard = ({ value, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        type: "spring",
        damping: 12,
      }}
      className={cn("rounded-xl p-6 h-full flex flex-col transition-all duration-300 hover:shadow-lg", value.color)}
      whileHover={{ y: -5 }}
    >
      <div className="flex items-start mb-4">
        <IconWrapper className={value.iconBg}>{value.icon}</IconWrapper>
        <h3 className="text-xl font-bold ml-4 mt-2">{value.title}</h3>
      </div>
      <p className="text-gray-700">{value.description}</p>
    </motion.div>
  )
}

// Componente de testimonio con animación optimizada
const TestimonialCard = ({ testimonial, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        type: "spring",
        damping: 12,
      }}
      className="bg-white rounded-xl shadow-md p-6 h-full flex flex-col"
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      <div className="flex items-center mb-4">
        <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
          <Image
            src={testimonial.image || "/placeholder.svg"}
            alt={testimonial.name}
            fill
            sizes="48px"
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <h4 className="font-semibold text-lg">{testimonial.name}</h4>
          <p className="text-sm text-gray-600">{testimonial.position}</p>
        </div>
      </div>
      <div className="flex-1">
        <p className="text-gray-700 italic">"{testimonial.quote}"</p>
      </div>
    </motion.div>
  )
}

// Componente de beneficio con animación optimizada
const BenefitItem = ({ benefit, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        type: "spring",
        damping: 12,
      }}
      className="flex items-start p-4"
    >
      <div className="bg-blue-100 rounded-full p-3 mr-4 text-blue-600">{benefit.icon}</div>
      <div>
        <h4 className="font-semibold text-lg">{benefit.title}</h4>
        <p className="text-gray-600">{benefit.description}</p>
      </div>
    </motion.div>
  )
}

// Componente de imagen de cultura con animación optimizada
const CultureImage = ({ image, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        type: "spring",
        damping: 12,
      }}
      className="relative rounded-lg overflow-hidden shadow-md h-64"
      whileHover={{ scale: 1.03 }}
    >
      <Image
        src={image.src || "/placeholder.svg"}
        alt={image.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
        className="object-cover"
        loading="lazy"
      />
    </motion.div>
  )
}

// Componente de pilar cultural con animación optimizada
const CulturalPillar = ({ pillar, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        type: "spring",
        damping: 12,
      }}
      className="bg-white rounded-xl shadow-md p-6 h-full"
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      <div className="bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-4 text-blue-600">
        {pillar.icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{pillar.title}</h3>
      <p className="text-gray-700">{pillar.description}</p>
    </motion.div>
  )
}

// Componentes adicionales para iconos
function Clock(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function GraduationCap(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
    </svg>
  )
}

function Home(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function PartyPopper(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5.8 11.3 2 22l10.7-3.79" />
      <path d="M4 3h.01" />
      <path d="M22 8h.01" />
      <path d="M15 2h.01" />
      <path d="M22 20h.01" />
      <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12v0c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" />
      <path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11v0c-.11.7-.72 1.22-1.43 1.22H17" />
      <path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98v0C9.52 4.9 9 5.52 9 6.23V7" />
      <path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z" />
    </svg>
  )
}

// Componente principal optimizado
export default function CulturaContent() {
  const isMobile = useMobile()
  const [activeTab, setActiveTab] = useState("valores")
  const [isLoaded, setIsLoaded] = useState(false)

  // Referencias para animaciones
  const headerRef = useRef(null)
  const missionRef = useRef(null)
  const valuesRef = useRef(null)
  const testimonialsRef = useRef(null)
  const ctaRef = useRef(null)

  // Animaciones de scroll
  const { scrollYProgress } = useScroll()
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.3])
  const headerScale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95])

  // Controles de animación
  const headerControls = useAnimation()
  const missionControls = useAnimation()
  const valuesControls = useAnimation()
  const testimonialsControls = useAnimation()
  const ctaControls = useAnimation()

  // Detectar cuando los elementos están en vista
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const missionInView = useInView(missionRef, { once: true, amount: 0.3 })
  const valuesInView = useInView(valuesRef, { once: true, amount: 0.3 })
  const testimonialsInView = useInView(testimonialsRef, { once: true, amount: 0.3 })
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (missionInView) missionControls.start("visible")
    if (valuesInView) valuesControls.start("visible")
    if (testimonialsInView) testimonialsControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [
    headerInView,
    missionInView,
    valuesInView,
    testimonialsInView,
    ctaInView,
    headerControls,
    missionControls,
    valuesControls,
    testimonialsControls,
    ctaControls,
  ])

  // Efecto para simular carga de página
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Memoizar componentes pesados para evitar re-renders innecesarios
  const memoizedValues = useMemo(
    () => (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companyValues.map((value, index) => (
          <ValueCard key={value.id} value={value} index={index} />
        ))}
      </div>
    ),
    [],
  )

  const memoizedPillars = useMemo(
    () => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {culturalPillars.map((pillar, index) => (
          <CulturalPillar key={index} pillar={pillar} index={index} />
        ))}
      </div>
    ),
    [],
  )

  const memoizedTestimonials = useMemo(
    () => (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index} testimonial={testimonial} index={index} />
        ))}
      </div>
    ),
    [],
  )

  const memoizedGallery = useMemo(
    () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cultureImages.map((image, index) => (
          <CultureImage key={index} image={image} index={index} />
        ))}
      </div>
    ),
    [],
  )

  return (
    <div className="flex flex-col">
      {/* Hero Section con parallax y partículas */}
      <motion.div
        ref={headerRef}
        className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-r from-blue-900 to-blue-700 text-white overflow-hidden"
        style={{
          opacity: headerOpacity,
          scale: headerScale,
        }}
        initial="hidden"
        animate={headerControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        {/* Partículas animadas (carga diferida) */}
        {isLoaded && <LazyParticles />}

        {/* Contenido del hero */}
        <div className="container mx-auto px-4 z-10 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Nuestra Cultura y Valores</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
              Descubre lo que nos hace únicos y cómo construimos un entorno donde la innovación y el bienestar van de la
              mano.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-6 rounded-full"
                onClick={() => {
                  const element = document.getElementById("valores-section")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Descubrir más
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                  className="ml-2"
                >
                  <ChevronRight className="h-5 w-5" />
                </motion.div>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Misión y Visión */}
      <motion.section
        ref={missionRef}
        className="py-20 bg-white"
        initial="hidden"
        animate={missionControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={missionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-900">Nuestra Misión y Visión</h2>
              <div className="bg-blue-50 p-8 rounded-2xl shadow-sm">
                <div className="mb-8">
                  <h3 className="text-2xl font-semibold mb-4 text-blue-800 flex items-center justify-center">
                    <Target className="mr-2 h-6 w-6" />
                    Misión
                  </h3>
                  <p className="text-lg text-gray-700">
                    Proporcionar soluciones tecnológicas innovadoras que transformen la contabilidad y gestión
                    empresarial, permitiendo a nuestros clientes optimizar sus procesos y enfocarse en hacer crecer sus
                    negocios.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-blue-800 flex items-center justify-center">
                    <Zap className="mr-2 h-6 w-6" />
                    Visión
                  </h3>
                  <p className="text-lg text-gray-700">
                    Ser reconocidos como el proveedor líder de soluciones contables y financieras en la nube en toda
                    América Latina, destacando por nuestra innovación, calidad y compromiso con el éxito de nuestros
                    clientes.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Valores y Cultura - Sección con tabs */}
      <motion.section
        id="valores-section"
        ref={valuesRef}
        className="py-20 bg-gray-50"
        initial="hidden"
        animate={valuesControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">Nuestros Valores y Cultura</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Estos principios fundamentales guían nuestras decisiones y definen quiénes somos como organización.
            </p>
          </motion.div>

          <Tabs defaultValue="valores" value={activeTab} onValueChange={setActiveTab} className="w-full mb-12">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="valores" className="text-sm md:text-base">
                  Valores
                </TabsTrigger>
                <TabsTrigger value="cultura" className="text-sm md:text-base">
                  Cultura
                </TabsTrigger>
                <TabsTrigger value="galeria" className="text-sm md:text-base">
                  Galería
                </TabsTrigger>
              </TabsList>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <TabsContent value="valores" className="mt-8">
                  {memoizedValues}
                </TabsContent>

                <TabsContent value="cultura" className="mt-8">
                  {memoizedPillars}
                </TabsContent>

                <TabsContent value="galeria" className="mt-8">
                  {memoizedGallery}
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </div>
      </motion.section>

      {/* Testimonios */}
      <motion.section
        ref={testimonialsRef}
        className="py-20 bg-white"
        initial="hidden"
        animate={testimonialsControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">Voces de Nuestro Equipo</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Conoce las experiencias de quienes hacen posible nuestra cultura cada día.
            </p>
          </motion.div>

          {memoizedTestimonials}
        </div>
      </motion.section>

      {/* Beneficios */}
      <motion.section
        className="py-20 bg-blue-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">Beneficios para Nuestro Equipo</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Valoramos a nuestros colaboradores y les ofrecemos un entorno donde pueden prosperar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <BenefitItem key={index} benefit={benefit} index={index} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        ref={ctaRef}
        className="py-20 bg-blue-900 text-white"
        initial="hidden"
        animate={ctaControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Quieres ser parte de nuestro equipo?</h2>
              <p className="text-xl mb-8">
                Estamos siempre en búsqueda de talento que comparta nuestra pasión por la innovación y excelencia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/carreras">
                    <Button className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-6 py-3">
                      Ver oportunidades
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/enviar-cv">
                    <Button variant="outline" className="border-white text-white hover:bg-blue-800 text-lg px-6 py-3">
                      Enviar CV
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
