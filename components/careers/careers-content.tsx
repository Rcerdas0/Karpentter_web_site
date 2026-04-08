"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Search, MapPin, Clock, Briefcase, Filter } from "lucide-react"
import { traducciones } from "@/utils/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

// Variantes para animaciones
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
  hover: {
    y: -5,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
}

// Datos de trabajos disponibles
const availableJobs = [
  {
    id: "dev-fullstack",
    title: "Desarrollador Full Stack",
    department: "Tecnología",
    location: "San José, Costa Rica",
    type: "Tiempo completo",
    description:
      "Buscamos un desarrollador full stack con experiencia en React, Node.js y bases de datos SQL/NoSQL para unirse a nuestro equipo de desarrollo de productos.",
    requirements: [
      "3+ años de experiencia en desarrollo web",
      "Dominio de JavaScript/TypeScript, React y Node.js",
      "Experiencia con bases de datos SQL y NoSQL",
      "Conocimiento de metodologías ágiles",
      "Capacidad para trabajar en equipo y de forma autónoma",
    ],
    benefits: [
      "Horario flexible",
      "Trabajo remoto/híbrido",
      "Seguro médico privado",
      "Oportunidades de crecimiento profesional",
      "Ambiente de trabajo colaborativo",
    ],
    postedDate: "2023-11-15",
  },
  {
    id: "contador-senior",
    title: "Contador Senior",
    department: "Contabilidad",
    location: "San José, Costa Rica",
    type: "Tiempo completo",
    description:
      "Buscamos un contador senior con experiencia en contabilidad empresarial y conocimientos de sistemas contables automatizados para supervisar operaciones financieras.",
    requirements: [
      "Licenciatura en Contabilidad",
      "5+ años de experiencia en contabilidad empresarial",
      "Conocimiento de normativas fiscales costarricenses",
      "Experiencia con software contable",
      "Habilidades analíticas y atención al detalle",
    ],
    benefits: [
      "Horario flexible",
      "Trabajo remoto/híbrido",
      "Seguro médico privado",
      "Plan de desarrollo profesional",
      "Bonificaciones por desempeño",
    ],
    postedDate: "2023-11-10",
  },
  {
    id: "especialista-soporte",
    title: "Especialista en Soporte Técnico",
    department: "Soporte",
    location: "San José, Costa Rica",
    type: "Tiempo completo",
    description:
      "Buscamos un especialista en soporte técnico para asistir a nuestros clientes en la implementación y uso de nuestras soluciones contables en la nube.",
    requirements: [
      "Experiencia en soporte técnico de software",
      "Conocimientos básicos de contabilidad",
      "Excelentes habilidades de comunicación",
      "Orientación al cliente",
      "Capacidad para resolver problemas",
    ],
    benefits: [
      "Horario flexible",
      "Trabajo remoto/híbrido",
      "Seguro médico privado",
      "Capacitación continua",
      "Ambiente de trabajo colaborativo",
    ],
    postedDate: "2023-11-05",
  },
  {
    id: "marketing-digital",
    title: "Especialista en Marketing Digital",
    department: "Marketing",
    location: "San José, Costa Rica",
    type: "Tiempo completo",
    description:
      "Buscamos un especialista en marketing digital para desarrollar y ejecutar estrategias de marketing que impulsen el crecimiento de nuestra empresa.",
    requirements: [
      "3+ años de experiencia en marketing digital",
      "Conocimiento de SEO, SEM, redes sociales y email marketing",
      "Experiencia en análisis de datos y métricas de marketing",
      "Creatividad y pensamiento estratégico",
      "Excelentes habilidades de comunicación",
    ],
    benefits: [
      "Horario flexible",
      "Trabajo remoto/híbrido",
      "Seguro médico privado",
      "Presupuesto para formación",
      "Ambiente de trabajo dinámico",
    ],
    postedDate: "2023-11-01",
  },
  {
    id: "ux-designer",
    title: "Diseñador UX/UI",
    department: "Tecnología",
    location: "San José, Costa Rica",
    type: "Tiempo completo",
    description:
      "Buscamos un diseñador UX/UI para crear experiencias de usuario intuitivas y atractivas para nuestras aplicaciones financieras y contables.",
    requirements: [
      "3+ años de experiencia en diseño UX/UI",
      "Dominio de herramientas de diseño (Figma, Adobe XD)",
      "Conocimiento de principios de usabilidad y accesibilidad",
      "Experiencia en investigación de usuarios",
      "Capacidad para trabajar en equipo multidisciplinario",
    ],
    benefits: [
      "Horario flexible",
      "Trabajo remoto/híbrido",
      "Seguro médico privado",
      "Presupuesto para herramientas y formación",
      "Ambiente creativo y colaborativo",
    ],
    postedDate: "2023-10-25",
  },
  {
    id: "analista-datos",
    title: "Analista de Datos",
    department: "Tecnología",
    location: "San José, Costa Rica",
    type: "Tiempo completo",
    description:
      "Buscamos un analista de datos para extraer, analizar e interpretar datos financieros y contables que ayuden a mejorar nuestros productos y servicios.",
    requirements: [
      "Experiencia en análisis de datos y business intelligence",
      "Conocimiento de SQL, Python o R",
      "Experiencia con herramientas de visualización de datos",
      "Comprensión de conceptos financieros y contables",
      "Capacidad analítica y atención al detalle",
    ],
    benefits: [
      "Horario flexible",
      "Trabajo remoto/híbrido",
      "Seguro médico privado",
      "Oportunidades de crecimiento profesional",
      "Ambiente de trabajo innovador",
    ],
    postedDate: "2023-10-20",
  },
]

// Beneficios de trabajar en la empresa
const companyBenefits = [
  {
    title: "Desarrollo Profesional",
    description: "Oportunidades de crecimiento y aprendizaje continuo con acceso a cursos y certificaciones.",
    icon: "📚",
  },
  {
    title: "Equilibrio Vida-Trabajo",
    description: "Horarios flexibles y opciones de trabajo remoto para adaptarse a tu estilo de vida.",
    icon: "⏱️",
  },
  {
    title: "Ambiente Innovador",
    description:
      "Cultura de innovación donde tus ideas son valoradas y puedes contribuir al crecimiento de la empresa.",
    icon: "💡",
  },
  {
    title: "Beneficios Competitivos",
    description: "Paquete de compensación atractivo que incluye seguro médico, bonificaciones y más.",
    icon: "🏆",
  },
]

export default function CareersContent() {
  const [idioma, setIdioma] = useState("es")
  const t = traducciones[idioma] || traducciones.es
  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("todos")

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Referencias para animaciones
  const headerControls = useAnimation()
  const benefitsControls = useAnimation()
  const jobsControls = useAnimation()
  const ctaControls = useAnimation()

  const { ref: headerRef, inView: headerInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: benefitsRef, inView: benefitsInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: jobsRef, inView: jobsInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: ctaRef, inView: ctaInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (benefitsInView) benefitsControls.start("visible")
    if (jobsInView) jobsControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [headerInView, benefitsInView, jobsInView, ctaInView, headerControls, benefitsControls, jobsControls, ctaControls])

  // Filtrar trabajos según búsqueda y departamento
  const filteredJobs = availableJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = departmentFilter === "todos" || job.department === departmentFilter
    return matchesSearch && matchesDepartment
  })

  // Obtener departamentos únicos para el filtro
  const departments = ["todos", ...new Set(availableJobs.map((job) => job.department))]

  // Formatear fecha
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("es-CR", { year: "numeric", month: "long", day: "numeric" }).format(date)
  }

  return (
    <div className="flex flex-col">
      <motion.div
        ref={headerRef}
        initial="hidden"
        animate={headerControls}
        variants={fadeIn}
        className="relative w-full"
      >
        <Image
          src="/Img/istockphoto-1479669298-612x612.jpeg"
          alt="Carreras en Karpentter Cloud Solutions"
          width={2560}
          height={400}
          quality={100}
          className="w-full h-[350px] object-cover"
          priority
        />
        <div className="absolute inset-0 bg-blue-900/70 flex items-center justify-center">
          <div className="text-center text-white">
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Oportunidades de Carrera
            </motion.h1>
            <motion.p
              className="text-xl max-w-2xl mx-auto px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Únete a nuestro equipo y sé parte de la transformación digital de la contabilidad en Costa Rica
            </motion.p>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-16">
        <motion.div
          ref={benefitsRef}
          initial="hidden"
          animate={benefitsControls}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h2 className="text-3xl font-bold text-center mb-12" variants={fadeIn}>
            ¿Por qué trabajar con nosotros?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyBenefits.map((benefit, index) => (
              <motion.div key={index} variants={cardVariants} whileHover="hover">
                <Card className="border-none shadow-lg h-full">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <motion.div
                      className="text-5xl mb-4"
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, 0, -5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "reverse",
                        delay: index * 0.5,
                      }}
                    >
                      {benefit.icon}
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div ref={jobsRef} initial="hidden" animate={jobsControls} variants={staggerContainer} className="mb-16">
          <motion.h2 className="text-3xl font-bold text-center mb-8" variants={fadeIn}>
            Posiciones Disponibles
          </motion.h2>
          <motion.p className="text-center text-gray-600 max-w-3xl mx-auto mb-12" variants={fadeIn}>
            Explora nuestras oportunidades actuales y encuentra el rol perfecto para tu próximo desafío profesional.
          </motion.p>

          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Buscar posiciones..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-full md:w-64 flex items-center gap-2">
              <Filter size={20} className="text-gray-400" />
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filtrar por departamento" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept === "todos" ? "Todos los departamentos" : dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="space-y-6">
              {filteredJobs.map((job, index) => (
                <motion.div key={job.id} variants={cardVariants} custom={index} whileHover="hover">
                  <Card className="overflow-hidden border-none shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold">{job.title}</h3>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <Badge variant="outline" className="flex items-center gap-1 bg-blue-50">
                              <Briefcase size={14} />
                              {job.department}
                            </Badge>
                            <Badge variant="outline" className="flex items-center gap-1 bg-blue-50">
                              <MapPin size={14} />
                              {job.location}
                            </Badge>
                            <Badge variant="outline" className="flex items-center gap-1 bg-blue-50">
                              <Clock size={14} />
                              {job.type}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-500 mt-2 md:mt-0">Publicado: {formatDate(job.postedDate)}</p>
                      </div>
                      <p className="text-gray-600 mb-4">{job.description}</p>
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Requisitos:</h4>
                        <ul className="list-disc pl-5 space-y-1">
                          {job.requirements.map((req, i) => (
                            <li key={i} className="text-gray-600">
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Beneficios:</h4>
                        <ul className="list-disc pl-5 space-y-1">
                          {job.benefits.map((benefit, i) => (
                            <li key={i} className="text-gray-600">
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex justify-end">
                        <Link href={`/enviar-cv?position=${job.id}`}>
                          <Button className="bg-blue-900 hover:bg-blue-800">Aplicar ahora</Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-600">No se encontraron posiciones que coincidan con tu búsqueda.</p>
              <Button
                variant="link"
                onClick={() => {
                  setSearchTerm("")
                  setDepartmentFilter("todos")
                }}
              >
                Limpiar filtros
              </Button>
            </div>
          )}
        </motion.div>

        <motion.div
          ref={ctaRef}
          initial="hidden"
          animate={ctaControls}
          variants={fadeIn}
          className="bg-blue-900 text-white rounded-lg p-8 md:p-12 overflow-hidden relative"
        >
          <motion.div
            className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -mr-32 -mt-32 opacity-50"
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
          <div className="flex flex-col md:flex-row items-center justify-between relative z-10">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">¿No encuentras el puesto adecuado?</h2>
              <p className="text-blue-100 mb-4">
                Siempre estamos interesados en conocer profesionales talentosos. Envíanos tu CV y te tendremos en cuenta
                para futuras oportunidades.
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/enviar-cv">
                <Button className="bg-white text-blue-900 hover:bg-blue-50 font-medium px-6 py-2">
                  Enviar CV espontáneo
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
