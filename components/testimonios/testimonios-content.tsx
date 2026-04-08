"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Star,
  Quote,
  Building,
  User,
  ArrowRight,
  Search,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  X,
} from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

// Categorías de testimonios
const testimonialCategories = [
  {
    id: "todos",
    title: "Todos",
    icon: <User className="w-5 h-5" />,
  },
  {
    id: "finanzas",
    title: "Finanzas",
    icon: <Building className="w-5 h-5" />,
  },
  {
    id: "retail",
    title: "Retail",
    icon: <Building className="w-5 h-5" />,
  },
  {
    id: "servicios",
    title: "Servicios",
    icon: <Building className="w-5 h-5" />,
  },
]

// Testimonios
const testimonials = [
  {
    id: "testimonio-1",
    name: "María González",
    position: "Directora Financiera",
    company: "Banco Nacional",
    category: "finanzas",
    quote:
      "La solución de Karpentter transformó completamente nuestros procesos financieros, permitiéndonos dedicar más tiempo al análisis estratégico y menos a tareas operativas. La reducción del 70% en los tiempos de cierre mensual ha sido un cambio revolucionario para nuestro departamento.",
    rating: 5,
    image: "/placeholder.svg?height=400&width=400",
    logo: "/placeholder.svg?height=100&width=100",
    videoUrl: "",
    featured: true,
  },
  {
    id: "testimonio-2",
    name: "Carlos Ramírez",
    position: "Director de Operaciones",
    company: "MegaRetail",
    category: "retail",
    quote:
      "El sistema no solo nos ayudó a cumplir con las regulaciones fiscales, sino que también mejoró significativamente la experiencia de nuestros clientes al agilizar el proceso de facturación. La integración con nuestros puntos de venta fue sorprendentemente sencilla y el soporte técnico ha sido excepcional.",
    rating: 5,
    image: "/placeholder.svg?height=400&width=400",
    logo: "/placeholder.svg?height=100&width=100",
    videoUrl: "",
    featured: true,
  },
  {
    id: "testimonio-3",
    name: "Laura Méndez",
    position: "Directora de RRHH",
    company: "ServiPlus",
    category: "servicios",
    quote:
      "La solución de Karpentter ha sido transformadora para nuestra gestión de recursos humanos. Los empleados ahora tienen total transparencia sobre sus pagos y beneficios, y nuestro equipo de RH puede enfocarse en tareas estratégicas en lugar de resolver problemas de nómina constantemente.",
    rating: 4,
    image: "/placeholder.svg?height=400&width=400",
    logo: "/placeholder.svg?height=100&width=100",
    videoUrl: "",
    featured: false,
  },
  {
    id: "testimonio-4",
    name: "Roberto Sánchez",
    position: "CFO",
    company: "Grupo Empresarial Internacional",
    category: "finanzas",
    quote:
      "La plataforma nos ha permitido tener una visión clara y precisa de nuestras finanzas a nivel global, facilitando la toma de decisiones estratégicas basadas en datos confiables y actualizados. La consolidación financiera que antes nos tomaba semanas ahora se realiza en cuestión de horas.",
    rating: 5,
    image: "/placeholder.svg?height=400&width=400",
    logo: "/placeholder.svg?height=100&width=100",
    videoUrl: "",
    featured: true,
  },
  {
    id: "testimonio-5",
    name: "Ana Jiménez",
    position: "Gerente de Contabilidad",
    company: "Distribuidora Nacional",
    category: "retail",
    quote:
      "Después de implementar la solución de Karpentter, nuestros procesos de cierre mensual son 60% más rápidos y hemos reducido los errores contables en un 90%. El dashboard personalizado nos permite monitorear nuestros KPIs financieros en tiempo real, algo que antes era imposible.",
    rating: 4,
    image: "/placeholder.svg?height=400&width=400",
    logo: "/placeholder.svg?height=100&width=100",
    videoUrl: "",
    featured: false,
  },
  {
    id: "testimonio-6",
    name: "Miguel Torres",
    position: "Director de Tecnología",
    company: "Servicios Integrados",
    category: "servicios",
    quote:
      "La integración con nuestros sistemas existentes fue mucho más sencilla de lo que esperábamos. El equipo de Karpentter demostró un conocimiento profundo no solo de su producto, sino también de nuestras necesidades específicas y de cómo adaptar la solución a nuestro flujo de trabajo.",
    rating: 5,
    image: "/placeholder.svg?height=400&width=400",
    logo: "/placeholder.svg?height=100&width=100",
    videoUrl: "",
    featured: false,
  },
]

// Componente de partículas animadas
const AnimatedParticles = ({ count = 20, isMobile = false }) => {
  // Reducir la cantidad de partículas en móvil para mejor rendimiento
  const particleCount = isMobile ? Math.floor(count / 2) : count

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(particleCount)].map((_, i) => {
        const size = Math.random() * 10 + 5
        const initialX = Math.random() * 100
        const initialY = Math.random() * 100
        const duration = Math.random() * 20 + 10
        const delay = Math.random() * 5

        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white opacity-20"
            style={{
              width: size,
              height: size,
              left: `${initialX}%`,
              top: `${initialY}%`,
            }}
            animate={{
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
              opacity: [0.2, 0.5, 0],
              scale: [1, Math.random() + 0.5, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
            }}
          />
        )
      })}
    </div>
  )
}

// Componente de tarjeta de testimonio con animaciones avanzadas
const TestimonialCard = ({ testimonial, index, isMobile, onClick }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [isHovered, setIsHovered] = useState(false)

  // Variantes para animaciones
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: isMobile ? 0.1 : index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    hover: {
      y: -10,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  }

  const quoteVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: isMobile ? 0.2 : 0.2 + index * 0.1,
        duration: 0.4,
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: isMobile ? 0.3 : 0.3 + index * 0.1,
        type: "spring",
        stiffness: 200,
        damping: 20,
      },
    },
    hover: {
      scale: 1.1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  }

  const starsVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: isMobile ? 0.4 : 0.4 + index * 0.1,
        duration: 0.3,
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={isMobile ? {} : "hover"}
      onHoverStart={() => !isMobile && setIsHovered(true)}
      onHoverEnd={() => !isMobile && setIsHovered(false)}
      className={cn(
        "bg-white rounded-xl shadow-md overflow-hidden h-full",
        testimonial.featured ? "border-2 border-yellow-400" : "",
      )}
      onClick={() => onClick && onClick(testimonial.id)}
    >
      <div className="p-6">
        <div className="flex items-center mb-4">
          <motion.div variants={imageVariants} className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
            <Image
              src={testimonial.image || "/placeholder.svg"}
              alt={testimonial.name}
              fill
              sizes="64px"
              className="object-cover"
              loading="lazy"
            />
          </motion.div>
          <div>
            <h3 className="font-bold text-lg">{testimonial.name}</h3>
            <p className="text-sm text-gray-600">{testimonial.position}</p>
            <p className="text-sm text-gray-600">{testimonial.company}</p>
          </div>
        </div>

        <div className="mb-4">
          <motion.div variants={starsVariants} className="flex mb-2">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  transition: {
                    delay: 0.5 + i * 0.1,
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  },
                }}
              >
                <Star
                  className={cn(
                    "w-4 h-4",
                    i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300",
                  )}
                />
              </motion.div>
            ))}
            {testimonial.featured && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  transition: {
                    delay: 0.8,
                    duration: 0.3,
                  },
                }}
              >
                <Badge className="ml-2 bg-yellow-400 text-yellow-900">Destacado</Badge>
              </motion.div>
            )}
          </motion.div>
          <motion.div variants={quoteVariants} className="relative">
            <Quote className="absolute top-0 left-0 w-6 h-6 text-gray-200 -translate-x-2 -translate-y-2" />
            <p className="text-gray-700 italic pl-4 line-clamp-4">{testimonial.quote}</p>
          </motion.div>
        </div>

        <div className="flex items-center justify-between">
          <motion.div
            className="relative w-12 h-12"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: {
                delay: isMobile ? 0.5 : 0.5 + index * 0.1,
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            }}
          >
            <Image
              src={testimonial.logo || "/placeholder.svg"}
              alt={`${testimonial.company} logo`}
              fill
              sizes="48px"
              className="object-contain"
              loading="lazy"
            />
          </motion.div>
          {testimonial.videoUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: {
                  delay: isMobile ? 0.6 : 0.6 + index * 0.1,
                  duration: 0.3,
                },
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="outline" size="sm" className="text-purple-600 border-purple-600">
                <Play className="w-4 h-4 mr-1" /> Ver video
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// Componente de carrusel de testimonios destacados con animaciones avanzadas
const FeaturedTestimonialCarousel = ({ testimonials, isMobile }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const featuredTestimonials = testimonials.filter((t) => t.featured)
  const carouselRef = useRef(null)
  const isInView = useInView(carouselRef, { once: true, amount: 0.3 })

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredTestimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [featuredTestimonials.length, isPlaying])

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? featuredTestimonials.length - 1 : prevIndex - 1))
    setIsPlaying(false)
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredTestimonials.length)
    setIsPlaying(false)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  // Variantes para animaciones
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.2,
      },
    },
  }

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  return (
    <motion.div
      ref={carouselRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="relative bg-gradient-to-r from-purple-900 to-purple-700 rounded-xl p-6 md:p-10 text-white mb-12 overflow-hidden"
    >
      {/* Elementos decorativos animados */}
      {!isMobile && <AnimatedParticles count={15} />}

      <motion.h3
        variants={titleVariants}
        className="text-xl md:text-2xl font-bold mb-6 flex items-center relative z-10"
      >
        <Star className="w-6 h-6 mr-2 text-yellow-400 fill-yellow-400" />
        Testimonios Destacados
      </motion.h3>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-8"
          >
            <div className="flex items-start mb-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  transition: {
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    delay: 0.2,
                  },
                }}
              >
                <Quote className="w-12 h-12 text-purple-300 mr-4 flex-shrink-0" />
              </motion.div>
              <motion.p
                className="text-lg md:text-xl italic"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: {
                    duration: 0.5,
                    delay: 0.3,
                  },
                }}
              >
                {featuredTestimonials[currentIndex].quote}
              </motion.p>
            </div>

            <div className="flex items-center">
              <motion.div
                className="relative w-16 h-16 rounded-full overflow-hidden mr-4"
                initial={{ opacity: 0, scale: 0.5, x: -20 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  transition: {
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    delay: 0.4,
                  },
                }}
              >
                <Image
                  src={featuredTestimonials[currentIndex].image || "/placeholder.svg"}
                  alt={featuredTestimonials[currentIndex].name}
                  fill
                  sizes="64px"
                  className="object-cover"
                  loading="lazy"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  transition: {
                    duration: 0.5,
                    delay: 0.5,
                  },
                }}
              >
                <h4 className="font-bold text-lg">{featuredTestimonials[currentIndex].name}</h4>
                <p className="text-purple-200">{featuredTestimonials[currentIndex].position}</p>
                <p className="text-purple-200">{featuredTestimonials[currentIndex].company}</p>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            {featuredTestimonials.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-white" : "bg-purple-300"}`}
                onClick={() => {
                  setCurrentIndex(index)
                  setIsPlaying(false)
                }}
                aria-label={`Go to slide ${index + 1}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  transition: {
                    duration: 0.3,
                    delay: 0.6 + index * 0.1,
                  },
                }}
                whileHover={{ scale: 1.5 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          <motion.div
            className="flex space-x-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.5,
                delay: 0.7,
              },
            }}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrev}
              className="text-white hover:bg-purple-800"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={togglePlayPause}
              className="text-white hover:bg-purple-800"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleNext}
              className="text-white hover:bg-purple-800"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

// Componente de búsqueda con animación
const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <motion.div
      className="relative max-w-md mx-auto mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.5,
          delay: 0.2,
        },
      }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Buscar testimonios..."
        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
      />
    </motion.div>
  )
}

// Componente principal con todas las animaciones
export default function TestimoniosContent() {
  const [activeCategory, setActiveCategory] = useState("todos")
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)
  const isMobile = useMobile()
  const [selectedTestimonial, setSelectedTestimonial] = useState(null)

  // Referencias para animaciones
  const headerRef = useRef(null)
  const testimonialsRef = useRef(null)
  const ctaRef = useRef(null)

  // Controles de animación
  const headerControls = useAnimation()
  const testimonialsControls = useAnimation()
  const ctaControls = useAnimation()

  // Detectar cuando los elementos están en vista
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const testimonialsInView = useInView(testimonialsRef, { once: true, amount: 0.1 })
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (testimonialsInView) testimonialsControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [headerInView, testimonialsInView, ctaInView, headerControls, testimonialsControls, ctaControls])

  // Efecto para simular carga de página
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Filtrar testimonios por categoría y término de búsqueda
  const filteredTestimonials = useMemo(() => {
    let filtered = testimonials

    // Filtrar por categoría
    if (activeCategory !== "todos") {
      filtered = filtered.filter((testimonial) => testimonial.category === activeCategory)
    }

    // Filtrar por término de búsqueda
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (testimonial) =>
          testimonial.name.toLowerCase().includes(term) ||
          testimonial.company.toLowerCase().includes(term) ||
          testimonial.quote.toLowerCase().includes(term) ||
          testimonial.position.toLowerCase().includes(term),
      )
    }

    return filtered
  }, [activeCategory, searchTerm])

  // Variantes para animaciones
  const heroVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  }

  const heroContentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const staggerContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  // Función para abrir modal de testimonio
  const openTestimonialModal = (id) => {
    const testimonial = testimonials.find((t) => t.id === id)
    setSelectedTestimonial(testimonial)
  }

  // Función para cerrar modal de testimonio
  const closeTestimonialModal = () => {
    setSelectedTestimonial(null)
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section con animaciones avanzadas */}
      <motion.div
        ref={headerRef}
        className="relative min-h-[50vh] md:min-h-[70vh] flex items-center justify-center bg-gradient-to-r from-purple-900 to-purple-700 text-white overflow-hidden"
        variants={heroVariants}
        initial="hidden"
        animate={headerControls}
      >
        {/* Partículas animadas */}
        {!isMobile && <AnimatedParticles count={30} />}

        {/* Elementos decorativos animados */}
        {!isMobile && (
          <>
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
            <motion.div
              className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-600 rounded-full opacity-10"
              animate={{
                y: [0, 30, 0],
                x: [0, 20, 0],
              }}
              transition={{
                duration: 18,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />
          </>
        )}

        {/* Contenido del hero */}
        <div className="container mx-auto px-4 z-10 text-center py-12 md:py-20">
          <motion.div variants={heroContentVariants}>
            <motion.h1
              className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6"
              initial={{ opacity: 0, y: -30 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
            >
              Testimonios
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-6 md:mb-8"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: {
                  duration: 0.8,
                  delay: 0.3,
                },
              }}
            >
              Descubre lo que nuestros clientes dicen sobre nuestras soluciones y servicios.
            </motion.p>
            <motion.div
              whileHover={isMobile ? {} : { scale: 1.05 }}
              whileTap={isMobile ? {} : { scale: 0.95 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.6,
                  delay: 0.5,
                  type: "spring",
                  stiffness: 200,
                  damping: 20,
                },
              }}
            >
              <Button
                className="bg-white text-purple-900 hover:bg-purple-50 text-base md:text-lg px-6 py-2 md:px-8 md:py-6 rounded-full"
                onClick={() => {
                  const element = document.getElementById("testimonials-section")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Ver testimonios
                <motion.div
                  animate={isMobile ? {} : { x: [0, 5, 0] }}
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

      {/* Testimonios con animaciones avanzadas */}
      <motion.section
        id="testimonials-section"
        ref={testimonialsRef}
        className="py-12 md:py-20 bg-white"
        variants={staggerContainerVariants}
        initial="hidden"
        animate={testimonialsControls}
      >
        <div className="container mx-auto px-4">
          <motion.div variants={heroContentVariants} className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 text-purple-900">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
              Nuestros clientes son nuestra mejor referencia. Conoce sus experiencias con nuestras soluciones y
              servicios.
            </p>
          </motion.div>

          {/* Carrusel de testimonios destacados */}
          <FeaturedTestimonialCarousel testimonials={testimonials} isMobile={isMobile} />

          {/* Barra de búsqueda */}
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          {/* Tabs de categorías con animaciones */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.5,
                delay: 0.3,
              },
            }}
          >
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="grid w-full max-w-md grid-cols-4">
                {testimonialCategories.map((category, index) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.3,
                        delay: 0.4 + index * 0.1,
                      },
                    }}
                  >
                    <TabsTrigger value={category.id} className="text-sm md:text-base flex items-center justify-center">
                      <span className="mr-2">{category.icon}</span>
                      <span className="hidden md:inline">{category.title}</span>
                    </TabsTrigger>
                  </motion.div>
                ))}
              </TabsList>
            </Tabs>
          </motion.div>

          {/* Grid de testimonios con animaciones */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + searchTerm}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {filteredTestimonials.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTestimonials.map((testimonial, index) => (
                    <TestimonialCard
                      key={testimonial.id}
                      testimonial={testimonial}
                      index={index}
                      isMobile={isMobile}
                      onClick={openTestimonialModal}
                    />
                  ))}
                </div>
              ) : (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: {
                      duration: 0.5,
                    },
                  }}
                >
                  <p className="text-lg text-gray-600">No se encontraron testimonios que coincidan con tu búsqueda.</p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => {
                        setSearchTerm("")
                        setActiveCategory("todos")
                      }}
                    >
                      Limpiar filtros
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>

      {/* CTA con animaciones avanzadas */}
      <motion.section
        ref={ctaRef}
        className="py-12 md:py-20 bg-purple-900 text-white overflow-hidden relative"
        initial="hidden"
        animate={ctaControls}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              duration: 0.6,
              staggerChildren: 0.2,
            },
          },
        }}
      >
        {/* Partículas animadas en el CTA */}
        {!isMobile && <AnimatedParticles count={15} />}

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div variants={heroContentVariants}>
              <motion.h2
                className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    delay: 0.2,
                  },
                }}
              >
                ¿Listo para transformar tu negocio?
              </motion.h2>
              <motion.p
                className="text-lg md:text-xl mb-6 md:mb-8"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: {
                    duration: 0.6,
                    delay: 0.4,
                  },
                }}
              >
                Únete a nuestros clientes satisfechos y descubre cómo nuestras soluciones pueden ayudarte a optimizar
                tus procesos.
              </motion.p>
              <motion.div
                whileHover={isMobile ? {} : { scale: 1.05 }}
                whileTap={isMobile ? {} : { scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    delay: 0.6,
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                  },
                }}
              >
                <Link href="/contact">
                  <Button className="bg-white text-purple-900 hover:bg-purple-50 text-base md:text-lg px-5 py-2 md:px-6 md:py-3">
                    Solicitar una demostración
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Modal de testimonio detallado */}
      <AnimatePresence>
        {selectedTestimonial && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeTestimonialModal}
          >
            <motion.div
              className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                },
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 20,
                transition: {
                  duration: 0.2,
                },
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
                      <Image
                        src={selectedTestimonial.image || "/placeholder.svg"}
                        alt={selectedTestimonial.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl">{selectedTestimonial.name}</h3>
                      <p className="text-gray-600">{selectedTestimonial.position}</p>
                      <p className="text-gray-600">{selectedTestimonial.company}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={closeTestimonialModal}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                <div className="mb-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-5 h-5",
                          i < selectedTestimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300",
                        )}
                      />
                    ))}
                    {selectedTestimonial.featured && (
                      <Badge className="ml-2 bg-yellow-400 text-yellow-900">Destacado</Badge>
                    )}
                  </div>
                  <div className="relative">
                    <Quote className="absolute top-0 left-0 w-8 h-8 text-gray-200 -translate-x-2 -translate-y-2" />
                    <p className="text-gray-700 italic pl-6 text-lg">{selectedTestimonial.quote}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="relative w-16 h-16">
                    <Image
                      src={selectedTestimonial.logo || "/placeholder.svg"}
                      alt={`${selectedTestimonial.company} logo`}
                      fill
                      sizes="64px"
                      className="object-contain"
                    />
                  </div>
                  {selectedTestimonial.videoUrl && (
                    <Button variant="outline" className="text-purple-600 border-purple-600">
                      <Play className="w-4 h-4 mr-2" /> Ver video completo
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
