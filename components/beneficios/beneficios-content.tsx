"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  Clock,
  Home,
  GraduationCap,
  Users,
  Coffee,
  Plane,
  Smile,
  ArrowRight,
  Briefcase,
  Sparkles,
  Leaf,
  Zap,
  Laptop,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Categorías de beneficios
const benefitCategories = [
  {
    id: "bienestar",
    title: "Bienestar y Salud",
    icon: <Heart className="w-6 h-6" />,
  },
  {
    id: "flexibilidad",
    title: "Flexibilidad Laboral",
    icon: <Clock className="w-6 h-6" />,
  },
  {
    id: "desarrollo",
    title: "Desarrollo Profesional",
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    id: "ambiente",
    title: "Ambiente de Trabajo",
    icon: <Coffee className="w-6 h-6" />,
  },
]

// Beneficios por categoría
const benefits = {
  bienestar: [
    {
      title: "Seguro Médico Privado",
      description: "Cobertura médica completa para ti y tu familia, incluyendo servicios dentales y oftalmológicos.",
      icon: <Heart className="w-10 h-10" />,
      color: "bg-red-100 text-red-700",
      iconBg: "bg-red-200",
      image: "/placeholder.svg?height=300&width=500",
    },
    {
      title: "Programa de Bienestar",
      description:
        "Acceso a gimnasio, clases de yoga y mindfulness, y asesoramiento nutricional para mantener un estilo de vida saludable.",
      icon: <Smile className="w-10 h-10" />,
      color: "bg-orange-100 text-orange-700",
      iconBg: "bg-orange-200",
      image: "/placeholder.svg?height=300&width=500",
    },
    {
      title: "Apoyo Psicológico",
      description:
        "Servicio confidencial de asesoramiento psicológico para ayudarte a manejar el estrés y mantener un equilibrio emocional.",
      icon: <Sparkles className="w-10 h-10" />,
      color: "bg-purple-100 text-purple-700",
      iconBg: "bg-purple-200",
      image: "/placeholder.svg?height=300&width=500",
    },
  ],
  flexibilidad: [
    {
      title: "Horario Flexible",
      description:
        "Adapta tu horario a tus necesidades personales, con la posibilidad de ajustar tus horas de entrada y salida.",
      icon: <Clock className="w-10 h-10" />,
      color: "bg-blue-100 text-blue-700",
      iconBg: "bg-blue-200",
      image: "/placeholder.svg?height=300&width=500",
    },
    {
      title: "Trabajo Remoto",
      description:
        "Opción de trabajar desde casa varios días a la semana, con todas las herramientas necesarias para ser productivo.",
      icon: <Home className="w-10 h-10" />,
      color: "bg-green-100 text-green-700",
      iconBg: "bg-green-200",
      image: "/placeholder.svg?height=300&width=500",
    },
    {
      title: "Días Personales",
      description: "Días adicionales de permiso para asuntos personales, además de tus vacaciones regulares.",
      icon: <Plane className="w-10 h-10" />,
      color: "bg-amber-100 text-amber-700",
      iconBg: "bg-amber-200",
      image: "/placeholder.svg?height=300&width=500",
    },
  ],
  desarrollo: [
    {
      title: "Presupuesto de Formación",
      description:
        "Presupuesto anual para cursos, certificaciones y conferencias que impulsen tu desarrollo profesional.",
      icon: <GraduationCap className="w-10 h-10" />,
      color: "bg-indigo-100 text-indigo-700",
      iconBg: "bg-indigo-200",
      image: "/placeholder.svg?height=300&width=500",
    },
    {
      title: "Mentoría Interna",
      description:
        "Programa de mentoría con profesionales experimentados para guiar tu crecimiento dentro de la empresa.",
      icon: <Users className="w-10 h-10" />,
      color: "bg-pink-100 text-pink-700",
      iconBg: "bg-pink-200",
      image: "/placeholder.svg?height=300&width=500",
    },
    {
      title: "Biblioteca Corporativa",
      description:
        "Acceso a una amplia biblioteca de libros técnicos y de desarrollo personal, tanto física como digital.",
      icon: <Laptop className="w-10 h-10" />,
      color: "bg-cyan-100 text-cyan-700",
      iconBg: "bg-cyan-200",
      image: "/placeholder.svg?height=300&width=500",
    },
  ],
  ambiente: [
    {
      title: "Espacios Colaborativos",
      description:
        "Oficinas modernas con espacios diseñados para fomentar la colaboración, la creatividad y el bienestar.",
      icon: <Coffee className="w-10 h-10" />,
      color: "bg-teal-100 text-teal-700",
      iconBg: "bg-teal-200",
      image: "/placeholder.svg?height=300&width=500",
    },
    {
      title: "Eventos de Equipo",
      description:
        "Actividades regulares para fortalecer los lazos entre compañeros, desde almuerzos hasta retiros de equipo.",
      icon: <Users className="w-10 h-10" />,
      color: "bg-violet-100 text-violet-700",
      iconBg: "bg-violet-200",
      image: "/placeholder.svg?height=300&width=500",
    },
    {
      title: "Cultura de Reconocimiento",
      description: "Programas de reconocimiento que celebran los logros y contribuciones de los miembros del equipo.",
      icon: <Zap className="w-10 h-10" />,
      color: "bg-rose-100 text-rose-700",
      iconBg: "bg-rose-200",
      image: "/placeholder.svg?height=300&width=500",
    },
    {
      title: "Oficina Sostenible",
      description:
        "Compromiso con prácticas sostenibles en nuestras instalaciones, desde reciclaje hasta uso eficiente de energía.",
      icon: <Leaf className="w-10 h-10" />,
      color: "bg-emerald-100 text-emerald-700",
      iconBg: "bg-emerald-200",
      image: "/placeholder.svg?height=300&width=500",
    },
  ],
}

// Testimonios de empleados
const testimonials = [
  {
    name: "Laura Campos",
    position: "Diseñadora UX/UI",
    quote:
      "El programa de bienestar y la flexibilidad horaria me han permitido mantener un equilibrio perfecto entre mi vida personal y profesional.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Miguel Sánchez",
    position: "Desarrollador Senior",
    quote:
      "Gracias al presupuesto de formación, he podido certificarme en tecnologías que han impulsado mi carrera dentro de la empresa.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Patricia Solís",
    position: "Gerente de Proyectos",
    quote:
      "Los espacios colaborativos y la cultura de reconocimiento crean un ambiente donde realmente disfruto venir a trabajar cada día.",
    image: "/placeholder.svg?height=400&width=400",
  },
]

// Componente optimizado para renderizar iconos
const IconWrapper = ({ children, className }) => (
  <div className={cn("rounded-full p-3 flex items-center justify-center", className)}>{children}</div>
)

// Componente de beneficio con animación optimizada
const BenefitCard = ({ benefit, index }) => {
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
      className="bg-white rounded-xl shadow-md overflow-hidden h-full"
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      <div className="relative h-48 w-full">
        <Image
          src={benefit.image || "/placeholder.svg"}
          alt={benefit.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center mb-4">
          <IconWrapper className={benefit.iconBg}>{benefit.icon}</IconWrapper>
          <h3 className="text-xl font-bold ml-4">{benefit.title}</h3>
        </div>
        <p className="text-gray-700">{benefit.description}</p>
      </div>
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
        <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
          <Image
            src={testimonial.image || "/placeholder.svg"}
            alt={testimonial.name}
            fill
            sizes="64px"
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <h4 className="font-semibold text-lg">{testimonial.name}</h4>
          <p className="text-sm text-blue-600">{testimonial.position}</p>
        </div>
      </div>
      <div className="flex-1">
        <p className="text-gray-700 italic">"{testimonial.quote}"</p>
      </div>
    </motion.div>
  )
}

// Componente principal optimizado
export default function BeneficiosContent() {
  const [activeTab, setActiveTab] = useState("bienestar")
  const [isLoaded, setIsLoaded] = useState(false)

  // Referencias para animaciones
  const headerRef = useRef(null)
  const benefitsRef = useRef(null)
  const testimonialsRef = useRef(null)
  const ctaRef = useRef(null)

  // Controles de animación
  const headerControls = useAnimation()
  const benefitsControls = useAnimation()
  const testimonialsControls = useAnimation()
  const ctaControls = useAnimation()

  // Detectar cuando los elementos están en vista
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const benefitsInView = useInView(benefitsRef, { once: true, amount: 0.3 })
  const testimonialsInView = useInView(testimonialsRef, { once: true, amount: 0.3 })
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (benefitsInView) benefitsControls.start("visible")
    if (testimonialsInView) testimonialsControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [
    headerInView,
    benefitsInView,
    testimonialsInView,
    ctaInView,
    headerControls,
    benefitsControls,
    testimonialsControls,
    ctaControls,
  ])

  // Efecto para simular carga de página
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.div
        ref={headerRef}
        className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-r from-purple-900 to-purple-700 text-white overflow-hidden"
        initial="hidden"
        animate={headerControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        {/* Elementos decorativos */}
        <motion.div
          className="absolute top-0 right-0 w-64 h-64 bg-purple-800 rounded-full -mr-32 -mt-32 opacity-30"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-48 h-48 bg-purple-700 rounded-full -ml-24 -mb-24 opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />

        {/* Contenido del hero */}
        <div className="container mx-auto px-4 z-10 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Beneficios para Empleados</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
              Descubre por qué Karpentter es un excelente lugar para trabajar y crecer profesionalmente.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className="bg-white text-purple-900 hover:bg-purple-50 text-lg px-8 py-6 rounded-full"
                onClick={() => {
                  const element = document.getElementById("benefits-section")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Explorar beneficios
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                  className="ml-2"
                >
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Beneficios */}
      <motion.section
        id="benefits-section"
        ref={benefitsRef}
        className="py-20 bg-white"
        initial="hidden"
        animate={benefitsControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={benefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-purple-900">Nuestros Beneficios</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              En Karpentter, nos preocupamos por el bienestar integral de nuestros colaboradores. Ofrecemos una amplia
              gama de beneficios diseñados para mejorar tu calidad de vida y desarrollo profesional.
            </p>
          </motion.div>

          <Tabs defaultValue="bienestar" value={activeTab} onValueChange={setActiveTab} className="w-full mb-12">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-2xl grid-cols-2 md:grid-cols-4">
                {benefitCategories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id} className="text-sm md:text-base flex items-center">
                    <span className="mr-2">{category.icon}</span>
                    <span className="hidden md:inline">{category.title}</span>
                  </TabsTrigger>
                ))}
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
                <TabsContent value={activeTab} className="mt-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {benefits[activeTab].map((benefit, index) => (
                      <BenefitCard key={index} benefit={benefit} index={index} />
                    ))}
                  </div>
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </div>
      </motion.section>

      {/* Testimonios */}
      <motion.section
        ref={testimonialsRef}
        className="py-20 bg-gray-50"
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-purple-900">Lo que dicen nuestros colaboradores</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Conoce las experiencias de quienes disfrutan de estos beneficios cada día.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        ref={ctaRef}
        className="py-20 bg-purple-900 text-white"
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Quieres disfrutar de estos beneficios?</h2>
              <p className="text-xl mb-8">
                Únete a nuestro equipo y forma parte de una empresa que valora y cuida a sus colaboradores.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/carreras">
                    <Button className="bg-white text-purple-900 hover:bg-purple-50 text-lg px-6 py-3">
                      Ver oportunidades
                      <Briefcase className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/vida-karpentter">
                    <Button variant="outline" className="border-white text-white hover:bg-purple-800 text-lg px-6 py-3">
                      Conoce nuestra cultura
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
