"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Award,
  Rocket,
  Users,
  Target,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Briefcase,
  BarChart,
  LineChart,
  PieChart,
  TrendingUp,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Programas de desarrollo profesional
const developmentPrograms = [
  {
    id: "mentoria",
    title: "Programa de Mentoría",
    description:
      "Conectamos a profesionales experimentados con nuevos talentos para fomentar el crecimiento y desarrollo de habilidades.",
    icon: <Users className="w-10 h-10" />,
    color: "bg-blue-100 text-blue-700",
    iconBg: "bg-blue-200",
    details: {
      duration: "6 meses",
      format: "Reuniones semanales",
      benefits: [
        "Orientación personalizada",
        "Desarrollo de habilidades específicas",
        "Networking interno",
        "Feedback continuo",
      ],
      image: "/placeholder.svg?height=300&width=500",
    },
  },
  {
    id: "certificaciones",
    title: "Certificaciones Técnicas",
    description:
      "Financiamos certificaciones en tecnologías clave para potenciar el crecimiento profesional de nuestro equipo.",
    icon: <Award className="w-10 h-10" />,
    color: "bg-purple-100 text-purple-700",
    iconBg: "bg-purple-200",
    details: {
      duration: "Variable según certificación",
      format: "Cursos online y presenciales",
      benefits: [
        "Financiamiento completo",
        "Tiempo dedicado durante horario laboral",
        "Bonificación por aprobación",
        "Aplicación inmediata de conocimientos",
      ],
      image: "/placeholder.svg?height=300&width=500",
    },
  },
  {
    id: "liderazgo",
    title: "Academia de Liderazgo",
    description:
      "Formamos a los futuros líderes de la organización con habilidades técnicas y blandas para gestionar equipos exitosos.",
    icon: <Rocket className="w-10 h-10" />,
    color: "bg-amber-100 text-amber-700",
    iconBg: "bg-amber-200",
    details: {
      duration: "12 meses",
      format: "Talleres mensuales + proyectos",
      benefits: [
        "Desarrollo de habilidades de liderazgo",
        "Gestión de equipos",
        "Comunicación efectiva",
        "Resolución de conflictos",
      ],
      image: "/placeholder.svg?height=300&width=500",
    },
  },
  {
    id: "rotacion",
    title: "Rotación de Roles",
    description:
      "Ofrecemos la oportunidad de explorar diferentes áreas y roles dentro de la empresa para ampliar conocimientos y perspectivas.",
    icon: <Target className="w-10 h-10" />,
    color: "bg-green-100 text-green-700",
    iconBg: "bg-green-200",
    details: {
      duration: "3-6 meses por rotación",
      format: "Inmersión en diferentes departamentos",
      benefits: [
        "Visión integral del negocio",
        "Desarrollo de nuevas habilidades",
        "Descubrimiento de fortalezas",
        "Versatilidad profesional",
      ],
      image: "/placeholder.svg?height=300&width=500",
    },
  },
]

// Cursos y talleres disponibles
const courses = [
  {
    title: "Fundamentos de Cloud Computing",
    category: "Tecnología",
    duration: "40 horas",
    level: "Principiante",
    icon: <LineChart className="w-6 h-6" />,
  },
  {
    title: "Desarrollo Ágil y Scrum",
    category: "Metodologías",
    duration: "24 horas",
    level: "Intermedio",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    title: "Liderazgo y Gestión de Equipos",
    category: "Habilidades Blandas",
    duration: "32 horas",
    level: "Avanzado",
    icon: <Users className="w-6 h-6" />,
  },
  {
    title: "Análisis de Datos para Negocios",
    category: "Análisis",
    duration: "48 horas",
    level: "Intermedio",
    icon: <BarChart className="w-6 h-6" />,
  },
  {
    title: "Inteligencia Emocional en el Trabajo",
    category: "Habilidades Blandas",
    duration: "16 horas",
    level: "Todos los niveles",
    icon: <PieChart className="w-6 h-6" />,
  },
  {
    title: "Seguridad Informática Avanzada",
    category: "Tecnología",
    duration: "56 horas",
    level: "Avanzado",
    icon: <BookOpen className="w-6 h-6" />,
  },
]

// Historias de éxito
const successStories = [
  {
    name: "Carlos Jiménez",
    position: "Director Tecnológico",
    journey: "De Desarrollador Junior a Director Tecnológico en 5 años",
    quote:
      "Los programas de desarrollo profesional de Karpentter me permitieron adquirir las habilidades técnicas y de liderazgo necesarias para crecer dentro de la empresa.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Ana Vargas",
    position: "Gerente de Proyectos",
    journey: "Cambió de carrera de Contabilidad a Tecnología",
    quote:
      "Gracias al programa de rotación de roles y las certificaciones financiadas por la empresa, pude reinventarme profesionalmente sin tener que cambiar de compañía.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Roberto Méndez",
    position: "Líder de Desarrollo",
    journey: "Crecimiento horizontal y vertical",
    quote:
      "La academia de liderazgo me dio las herramientas para pasar de ser un excelente técnico a liderar equipos de alto rendimiento, manteniendo mi pasión por el código.",
    image: "/placeholder.svg?height=400&width=400",
  },
]

// Componente optimizado para renderizar iconos
const IconWrapper = ({ children, className }) => (
  <div className={cn("rounded-full p-3 flex items-center justify-center", className)}>{children}</div>
)

// Componente de programa con animación optimizada
const ProgramCard = ({ program, index, onClick }) => {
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
      className={cn(
        "rounded-xl p-6 h-full flex flex-col transition-all duration-300 hover:shadow-lg cursor-pointer",
        program.color,
      )}
      whileHover={{ y: -5 }}
      onClick={() => onClick(program.id)}
    >
      <div className="flex items-start mb-4">
        <IconWrapper className={program.iconBg}>{program.icon}</IconWrapper>
        <h3 className="text-xl font-bold ml-4 mt-2">{program.title}</h3>
      </div>
      <p className="text-gray-700">{program.description}</p>
    </motion.div>
  )
}

// Componente de detalle de programa con animación optimizada
const ProgramDetail = ({ program }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.5,
        type: "spring",
        damping: 12,
      }}
      className="bg-white rounded-xl shadow-md overflow-hidden"
    >
      <div className="md:flex">
        <div className="md:w-1/2">
          <div className="relative h-64 md:h-full w-full">
            <Image
              src={program.details.image || "/placeholder.svg"}
              alt={program.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div className="md:w-1/2 p-6">
          <div className="flex items-center mb-4">
            <IconWrapper className={program.iconBg}>{program.icon}</IconWrapper>
            <h3 className="text-2xl font-bold ml-4">{program.title}</h3>
          </div>
          <p className="text-gray-700 mb-6">{program.description}</p>

          <div className="space-y-4">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-gray-700">
                <strong>Duración:</strong> {program.details.duration}
              </span>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-gray-700">
                <strong>Formato:</strong> {program.details.format}
              </span>
            </div>
            <div>
              <h4 className="font-semibold mb-2 flex items-center">
                <Award className="w-5 h-5 text-blue-600 mr-2" />
                Beneficios:
              </h4>
              <ul className="list-disc pl-10 space-y-1">
                {program.details.benefits.map((benefit, index) => (
                  <li key={index} className="text-gray-700">
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Componente de curso con animación optimizada
const CourseCard = ({ course, index }) => {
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
      <div className="flex items-center mb-4">
        <div className="bg-blue-100 rounded-full p-2 text-blue-600 mr-3">{course.icon}</div>
        <h3 className="text-lg font-bold">{course.title}</h3>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between">
          <Badge variant="outline" className="bg-gray-100">
            {course.category}
          </Badge>
          <Badge variant="outline" className="bg-blue-50">
            {course.level}
          </Badge>
        </div>
        <div className="flex items-center text-gray-600">
          <Clock className="w-4 h-4 mr-1" />
          <span className="text-sm">{course.duration}</span>
        </div>
      </div>
    </motion.div>
  )
}

// Componente de historia de éxito con animación optimizada
const SuccessStoryCard = ({ story, index }) => {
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
            src={story.image || "/placeholder.svg"}
            alt={story.name}
            fill
            sizes="64px"
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <h4 className="font-semibold text-lg">{story.name}</h4>
          <p className="text-sm text-blue-600">{story.position}</p>
          <p className="text-xs text-gray-600">{story.journey}</p>
        </div>
      </div>
      <div className="flex-1">
        <p className="text-gray-700 italic">"{story.quote}"</p>
      </div>
    </motion.div>
  )
}

// Componente principal optimizado
export default function DesarrolloProfesionalContent() {
  const [selectedProgram, setSelectedProgram] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Referencias para animaciones
  const headerRef = useRef(null)
  const programsRef = useRef(null)
  const detailRef = useRef(null)
  const coursesRef = useRef(null)
  const storiesRef = useRef(null)
  const ctaRef = useRef(null)

  // Controles de animación
  const headerControls = useAnimation()
  const programsControls = useAnimation()
  const detailControls = useAnimation()
  const coursesControls = useAnimation()
  const storiesControls = useAnimation()
  const ctaControls = useAnimation()

  // Detectar cuando los elementos están en vista
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const programsInView = useInView(programsRef, { once: true, amount: 0.3 })
  const detailInView = useInView(detailRef, { once: true, amount: 0.3 })
  const coursesInView = useInView(coursesRef, { once: true, amount: 0.3 })
  const storiesInView = useInView(storiesRef, { once: true, amount: 0.3 })
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (programsInView) programsControls.start("visible")
    if (detailInView) detailControls.start("visible")
    if (coursesInView) coursesControls.start("visible")
    if (storiesInView) storiesControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [
    headerInView,
    programsInView,
    detailInView,
    coursesInView,
    storiesInView,
    ctaInView,
    headerControls,
    programsControls,
    detailControls,
    coursesControls,
    storiesControls,
    ctaControls,
  ])

  // Efecto para simular carga de página
  useEffect(() => {
    setIsLoaded(true)
    // Seleccionar el primer programa por defecto
    setSelectedProgram(developmentPrograms[0].id)
  }, [])

  // Encontrar el programa seleccionado
  const programDetail = developmentPrograms.find((program) => program.id === selectedProgram)

  // Memoizar componentes pesados para evitar re-renders innecesarios
  const memoizedCourses = useMemo(
    () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <CourseCard key={index} course={course} index={index} />
        ))}
      </div>
    ),
    [],
  )

  const memoizedStories = useMemo(
    () => (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {successStories.map((story, index) => (
          <SuccessStoryCard key={index} story={story} index={index} />
        ))}
      </div>
    ),
    [],
  )

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.div
        ref={headerRef}
        className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-r from-blue-900 to-blue-700 text-white overflow-hidden"
        initial="hidden"
        animate={headerControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        {/* Elementos decorativos */}
        <motion.div
          className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -mr-32 -mt-32 opacity-30"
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
          className="absolute bottom-0 left-0 w-48 h-48 bg-blue-700 rounded-full -ml-24 -mb-24 opacity-20"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Desarrollo Profesional</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
              Invierte en tu futuro con nuestros programas de crecimiento y desarrollo de carrera.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-6 rounded-full"
                onClick={() => {
                  const element = document.getElementById("programs-section")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Explorar programas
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

      {/* Programas de Desarrollo */}
      <motion.section
        id="programs-section"
        ref={programsRef}
        className="py-20 bg-white"
        initial="hidden"
        animate={programsControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={programsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">Nuestros Programas</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              En Karpentter, ofrecemos diversos programas diseñados para potenciar tu crecimiento profesional y
              personal. Selecciona uno para conocer más detalles.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {developmentPrograms.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} onClick={(id) => setSelectedProgram(id)} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Detalle del Programa */}
      {programDetail && (
        <motion.section
          ref={detailRef}
          className="py-12 bg-gray-50"
          initial="hidden"
          animate={detailControls}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.8 } },
          }}
        >
          <div className="container mx-auto px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProgram}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <ProgramDetail program={programDetail} />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>
      )}

      {/* Cursos y Talleres */}
      <motion.section
        ref={coursesRef}
        className="py-20 bg-white"
        initial="hidden"
        animate={coursesControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={coursesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">Cursos y Talleres</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Complementa tu desarrollo con nuestra amplia oferta de cursos y talleres especializados, diseñados para
              potenciar habilidades específicas.
            </p>
          </motion.div>

          {memoizedCourses}
        </div>
      </motion.section>

      {/* Historias de Éxito */}
      <motion.section
        ref={storiesRef}
        className="py-20 bg-gray-50"
        initial="hidden"
        animate={storiesControls}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.8 } },
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={storiesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">Historias de Éxito</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Conoce cómo nuestros programas de desarrollo profesional han transformado las carreras de nuestros
              colaboradores.
            </p>
          </motion.div>

          {memoizedStories}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para crecer con nosotros?</h2>
              <p className="text-xl mb-8">
                Únete a nuestro equipo y aprovecha todas las oportunidades de desarrollo profesional que ofrecemos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/carreras">
                    <Button className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-6 py-3">
                      Ver oportunidades
                      <Briefcase className="ml-2 h-5 w-5" />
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
