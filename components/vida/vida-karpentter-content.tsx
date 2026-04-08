"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  Coffee,
  Users,
  Calendar,
  Smile,
  ArrowRight,
  Briefcase,
  Music,
  Utensils,
  Gamepad2,
  Leaf,
  Award,
  PartyPopper,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Categorías de actividades
const activityCategories = [
  {
    id: "eventos",
    title: "Eventos",
    icon: <Calendar className="w-6 h-6" />,
  },
  {
    id: "espacios",
    title: "Espacios",
    icon: <Coffee className="w-6 h-6" />,
  },
  {
    id: "iniciativas",
    title: "Iniciativas",
    icon: <Heart className="w-6 h-6" />,
  },
  {
    id: "celebraciones",
    title: "Celebraciones",
    icon: <PartyPopper className="w-6 h-6" />,
  },
]

// Actividades por categoría
const activities = {
  eventos: [
    {
      title: "Hackathons Internos",
      description:
        "Competencias de innovación donde los equipos desarrollan soluciones creativas a problemas reales en 24-48 horas.",
      icon: <Gamepad2 className="w-10 h-10" />,
      color: "bg-blue-100 text-blue-700",
      iconBg: "bg-blue-200",
      image: "/placeholder.svg?height=300&width=500",
      frequency: "Trimestral",
    },
    {
      title: "Team Building",
      description:
        "Actividades diseñadas para fortalecer los lazos entre compañeros, desde escape rooms hasta excursiones al aire libre.",
      icon: <Users className="w-10 h-10" />,
      color: "bg-green-100 text-green-700",
      iconBg: "bg-green-200",
      image: "/placeholder.svg?height=300&width=500",
      frequency: "Mensual",
    },
    {
      title: "Charlas y Workshops",
      description:
        "Sesiones de aprendizaje con expertos internos y externos sobre temas técnicos y de desarrollo personal.",
      icon: <Award className="w-10 h-10" />,
      color: "bg-amber-100 text-amber-700",
      iconBg: "bg-amber-200",
      image: "/placeholder.svg?height=300&width=500",
      frequency: "Semanal",
    },
  ],
  espacios: [
    {
      title: "Zonas de Descanso",
      description: "Espacios diseñados para relajarse y desconectar, con sillones cómodos, hamacas y juegos de mesa.",
      icon: <Coffee className="w-10 h-10" />,
      color: "bg-purple-100 text-purple-700",
      iconBg: "bg-purple-200",
      image: "/placeholder.svg?height=300&width=500",
      highlight: "Favorito del equipo",
    },
    {
      title: "Sala de Juegos",
      description:
        "Espacio equipado con ping-pong, futbolín, consolas de videojuegos y más para momentos de diversión.",
      icon: <Gamepad2 className="w-10 h-10" />,
      color: "bg-red-100 text-red-700",
      iconBg: "bg-red-200",
      image: "/placeholder.svg?height=300&width=500",
      highlight: "Más visitado",
    },
    {
      title: "Cafetería Gourmet",
      description:
        "Espacio con café de especialidad, snacks saludables y opciones para todos los gustos y necesidades dietéticas.",
      icon: <Utensils className="w-10 h-10" />,
      color: "bg-orange-100 text-orange-700",
      iconBg: "bg-orange-200",
      image: "/placeholder.svg?height=300&width=500",
      highlight: "Recién renovado",
    },
  ],
  iniciativas: [
    {
      title: "Voluntariado Corporativo",
      description:
        "Oportunidades para contribuir a causas sociales y ambientales, con horas de trabajo dedicadas a proyectos comunitarios.",
      icon: <Heart className="w-10 h-10" />,
      color: "bg-pink-100 text-pink-700",
      iconBg: "bg-pink-200",
      image: "/placeholder.svg?height=300&width=500",
      impact: "500+ horas donadas",
    },
    {
      title: "Programa de Sostenibilidad",
      description:
        "Iniciativas para reducir nuestra huella ambiental, desde reciclaje hasta campañas de concientización.",
      icon: <Leaf className="w-10 h-10" />,
      color: "bg-emerald-100 text-emerald-700",
      iconBg: "bg-emerald-200",
      image: "/placeholder.svg?height=300&width=500",
      impact: "30% reducción de residuos",
    },
    {
      title: "Club de Bienestar",
      description:
        "Grupo dedicado a promover hábitos saludables, con clases de yoga, meditación y consejos de nutrición.",
      icon: <Smile className="w-10 h-10" />,
      color: "bg-cyan-100 text-cyan-700",
      iconBg: "bg-cyan-200",
      image: "/placeholder.svg?height=300&width=500",
      impact: "85% participación",
    },
  ],
  celebraciones: [
    {
      title: "Aniversarios de Empresa",
      description:
        "Celebraciones anuales que conmemoran los logros y el crecimiento de Karpentter, con actividades especiales y reconocimientos.",
      icon: <Calendar className="w-10 h-10" />,
      color: "bg-indigo-100 text-indigo-700",
      iconBg: "bg-indigo-200",
      image: "/placeholder.svg?height=300&width=500",
      lastEvent: "5º Aniversario - Fiesta temática",
    },
    {
      title: "Reconocimientos Trimestrales",
      description:
        "Ceremonias donde se destacan los logros individuales y de equipo, con premios y menciones especiales.",
      icon: <Award className="w-10 h-10" />,
      color: "bg-violet-100 text-violet-700",
      iconBg: "bg-violet-200",
      image: "/placeholder.svg?height=300&width=500",
      lastEvent: "Q2 2023 - 12 reconocimientos",
    },
    {
      title: "Fiestas Temáticas",
      description: "Celebraciones con temas divertidos que fomentan la creatividad y el espíritu de equipo.",
      icon: <Music className="w-10 h-10" />,
      color: "bg-rose-100 text-rose-700",
      iconBg: "bg-rose-200",
      image: "/placeholder.svg?height=300&width=500",
      lastEvent: "Fiesta de verano - Tropical",
    },
  ],
}

// Testimonios de empleados
const testimonials = [
  {
    name: "Roberto Méndez",
    position: "Líder de Desarrollo",
    quote:
      "Los hackathons internos son mi actividad favorita. Me han permitido explorar ideas innovadoras y colaborar con compañeros de otros departamentos.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Laura Campos",
    position: "Diseñadora UX/UI",
    quote:
      "Las zonas de descanso son perfectas para recargar energías. A veces, mis mejores ideas surgen después de un breve descanso en las hamacas.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Carlos Jiménez",
    position: "Director Tecnológico",
    quote:
      "El programa de voluntariado me ha permitido contribuir a causas que me importan mientras represento a la empresa. Es una experiencia muy gratificante.",
    image: "/placeholder.svg?height=400&width=400",
  },
]

// Galería de imágenes
const galleryImages = [
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Hackathon interno",
    category: "eventos",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Zona de descanso",
    category: "espacios",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Voluntariado corporativo",
    category: "iniciativas",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Celebración de aniversario",
    category: "celebraciones",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Team building",
    category: "eventos",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Sala de juegos",
    category: "espacios",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Programa de sostenibilidad",
    category: "iniciativas",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Fiesta temática",
    category: "celebraciones",
  },
]

// Componente optimizado para renderizar iconos
const IconWrapper = ({ children, className }) => (
  <div className={cn("rounded-full p-3 flex items-center justify-center", className)}>{children}</div>
)

// Componente de actividad con animación optimizada
const ActivityCard = ({ activity, index }) => {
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
          src={activity.image || "/placeholder.svg"}
          alt={activity.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          loading="lazy"
        />
        {(activity.frequency || activity.highlight || activity.impact || activity.lastEvent) && (
          <div className="absolute top-2 right-2">
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
              {activity.frequency || activity.highlight || activity.impact || activity.lastEvent}
            </span>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center mb-4">
          <IconWrapper className={activity.iconBg}>{activity.icon}</IconWrapper>
          <h3 className="text-xl font-bold ml-4">{activity.title}</h3>
        </div>
        <p className="text-gray-700">{activity.description}</p>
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
          <p className="text-sm text-indigo-600">{testimonial.position}</p>
        </div>
      </div>
      <div className="flex-1">
        <p className="text-gray-700 italic">"{testimonial.quote}"</p>
      </div>
    </motion.div>
  )
}

// Componente de imagen de galería con animación optimizada
const GalleryImage = ({ image, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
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
      <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <p className="text-white font-medium">{image.alt}</p>
      </div>
    </motion.div>
  )
}

// Componente principal optimizado
export default function VidaKarpentterContent() {
  const [activeTab, setActiveTab] = useState("eventos")
  const [galleryFilter, setGalleryFilter] = useState("todos")
  const [isLoaded, setIsLoaded] = useState(false)

  // Referencias para animaciones
  const headerRef = useRef(null)
  const activitiesRef = useRef(null)
  const testimonialsRef = useRef(null)
  const galleryRef = useRef(null)
  const ctaRef = useRef(null)

  // Controles de animación
  const headerControls = useAnimation()
  const activitiesControls = useAnimation()
  const testimonialsControls = useAnimation()
  const galleryControls = useAnimation()
  const ctaControls = useAnimation()

  // Detectar cuando los elementos están en vista
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const activitiesInView = useInView(activitiesRef, { once: true, amount: 0.3 })
  const testimonialsInView = useInView(testimonialsRef, { once: true, amount: 0.3 })
  const galleryInView = useInView(galleryRef, { once: true, amount: 0.3 })
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (activitiesInView) activitiesControls.start("visible")
    if (testimonialsInView) testimonialsControls.start("visible")
    if (galleryInView) galleryControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [
    headerInView,
    activitiesInView,
    testimonialsInView,
    galleryInView,
    ctaInView,
    headerControls,
    activitiesControls,
    testimonialsControls,
    galleryControls,
    ctaControls,
  ])

  // Efecto para simular carga de página
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Filtrar imágenes de galería
  const filteredGalleryImages =
    galleryFilter === "todos" ? galleryImages : galleryImages.filter((image) => image.category === galleryFilter)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.div
        ref={headerRef}
        className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-r from-indigo-900 to-indigo-700 text-white overflow-hidden"
        initial="hidden"
        animate={headerControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        {/* Elementos decorativos */}
        <motion.div
          className="absolute top-0 right-0 w-64 h-64 bg-indigo-800 rounded-full -mr-32 -mt-32 opacity-30"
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
          className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-700 rounded-full -ml-24 -mb-24 opacity-20"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Vida en Karpentter</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
              Descubre cómo es trabajar en un ambiente dinámico, colaborativo y centrado en las personas.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className="bg-white text-indigo-900 hover:bg-indigo-50 text-lg px-8 py-6 rounded-full"
                onClick={() => {
                  const element = document.getElementById("activities-section")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Explorar actividades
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

      {/* Actividades */}
      <motion.section
        id="activities-section"
        ref={activitiesRef}
        className="py-20 bg-white"
        initial="hidden"
        animate={activitiesControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={activitiesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-indigo-900">Actividades y Espacios</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              En Karpentter, creemos que un ambiente de trabajo positivo y dinámico es fundamental para el bienestar y
              la productividad. Descubre las actividades y espacios que hacen de nuestra empresa un lugar especial.
            </p>
          </motion.div>

          <Tabs defaultValue="eventos" value={activeTab} onValueChange={setActiveTab} className="w-full mb-12">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-2xl grid-cols-2 md:grid-cols-4">
                {activityCategories.map((category) => (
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
                    {activities[activeTab].map((activity, index) => (
                      <ActivityCard key={index} activity={activity} index={index} />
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-indigo-900">Voces de Nuestro Equipo</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Conoce las experiencias de quienes viven la cultura Karpentter cada día.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Galería */}
      <motion.section
        ref={galleryRef}
        className="py-20 bg-white"
        initial="hidden"
        animate={galleryControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={galleryInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-indigo-900">Galería</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Imágenes que capturan momentos especiales y la esencia de nuestra cultura.
            </p>
          </motion.div>

          <div className="flex justify-center mb-8">
            <Tabs
              defaultValue="todos"
              value={galleryFilter}
              onValueChange={setGalleryFilter}
              className="w-full max-w-2xl"
            >
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                <TabsTrigger value="todos" className="text-sm md:text-base">
                  Todos
                </TabsTrigger>
                {activityCategories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id} className="text-sm md:text-base flex items-center">
                    <span className="mr-2">{category.icon}</span>
                    <span className="hidden md:inline">{category.title}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={galleryFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
            >
              {filteredGalleryImages.map((image, index) => (
                <GalleryImage key={index} image={image} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        ref={ctaRef}
        className="py-20 bg-indigo-900 text-white"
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Quieres ser parte de nuestra cultura?</h2>
              <p className="text-xl mb-8">Únete a nuestro equipo y vive la experiencia Karpentter.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/carreras">
                    <Button className="bg-white text-indigo-900 hover:bg-indigo-50 text-lg px-6 py-3">
                      Ver oportunidades
                      <Briefcase className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/beneficios">
                    <Button variant="outline" className="border-white text-white hover:bg-indigo-800 text-lg px-6 py-3">
                      Conoce nuestros beneficios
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
