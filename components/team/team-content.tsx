"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimation, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ExternalLink, Mail, ChevronRight } from "lucide-react"
import { traducciones } from "@/utils/translations"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Variantes para animaciones mejoradas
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

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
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
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
      duration: 0.6,
    },
  },
  hover: {
    y: -10,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
}

const iconAnimation = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      delay: 0.2,
    },
  },
}

// Datos del equipo
const teamMembers = [
  {
    id: "richard",
    name: "Richard Cerdas",
    position: "CEO & Fundador",
    image: "/Img/team/richard.jpg",
    bio: "Fundador y CEO de Karpentter Cloud Solutions, con más de 15 años de experiencia en tecnología financiera y contabilidad digital. Graduado en Ingeniería Informática y con un MBA en Finanzas.",
    linkedin: "https://linkedin.com/in/richardcerdas",
    email: "richard.cerdas@karpentter.com",
    department: "directivo",
  },
  {
    id: "maria",
    name: "María Rodríguez",
    position: "Directora de Operaciones",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Especialista en optimización de procesos empresariales con enfoque en soluciones cloud. Lidera el equipo operativo asegurando la excelencia en la implementación de nuestras soluciones.",
    linkedin: "https://linkedin.com/in/mariarodriguez",
    email: "maria.rodriguez@karpentter.com",
    department: "directivo",
  },
  {
    id: "carlos",
    name: "Carlos Jiménez",
    position: "Director Tecnológico",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Ingeniero de software con especialización en arquitecturas cloud y seguridad informática. Responsable de la infraestructura tecnológica y desarrollo de nuevas soluciones.",
    linkedin: "https://linkedin.com/in/carlosjimenez",
    email: "carlos.jimenez@karpentter.com",
    department: "directivo",
  },
  {
    id: "ana",
    name: "Ana Vargas",
    position: "Directora Financiera",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Contadora Pública Autorizada con maestría en Finanzas Corporativas. Supervisa todas las operaciones financieras y asegura el cumplimiento normativo de la empresa.",
    linkedin: "https://linkedin.com/in/anavargas",
    email: "ana.vargas@karpentter.com",
    department: "directivo",
  },
  {
    id: "roberto",
    name: "Roberto Méndez",
    position: "Líder de Desarrollo",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Desarrollador full-stack con experiencia en aplicaciones financieras y sistemas de contabilidad. Dirige el equipo de desarrollo de software.",
    linkedin: "https://linkedin.com/in/robertomendez",
    email: "roberto.mendez@karpentter.com",
    department: "tecnologia",
  },
  {
    id: "laura",
    name: "Laura Campos",
    position: "Especialista en UX/UI",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Diseñadora de experiencia de usuario con enfoque en aplicaciones financieras. Responsable de crear interfaces intuitivas y accesibles para nuestros clientes.",
    linkedin: "https://linkedin.com/in/lauracampos",
    email: "laura.campos@karpentter.com",
    department: "tecnologia",
  },
  {
    id: "miguel",
    name: "Miguel Sánchez",
    position: "Contador Senior",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Contador Público Autorizado con especialización en fiscalidad empresarial. Asesora a clientes en la implementación de soluciones contables automatizadas.",
    linkedin: "https://linkedin.com/in/miguelsanchez",
    email: "miguel.sanchez@karpentter.com",
    department: "contabilidad",
  },
  {
    id: "patricia",
    name: "Patricia Solís",
    position: "Especialista en Soporte",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Experta en atención al cliente con amplio conocimiento en sistemas contables. Lidera el equipo de soporte técnico y capacitación de usuarios.",
    linkedin: "https://linkedin.com/in/patriciasolis",
    email: "patricia.solis@karpentter.com",
    department: "soporte",
  },
]

// Valores de la empresa
const companyValues = [
  {
    title: "Innovación",
    description:
      "Buscamos constantemente nuevas formas de mejorar nuestros servicios y ofrecer soluciones más eficientes y efectivas para nuestros clientes.",
    icon: "🚀",
  },
  {
    title: "Excelencia",
    description:
      "Nos esforzamos por la excelencia en todo lo que hacemos, desde el desarrollo de software hasta la atención al cliente.",
    icon: "⭐",
  },
  {
    title: "Integridad",
    description:
      "Actuamos con honestidad y transparencia en todas nuestras interacciones con clientes, socios y empleados.",
    icon: "🤝",
  },
  {
    title: "Colaboración",
    description: "Creemos en el poder del trabajo en equipo y la colaboración para lograr resultados excepcionales.",
    icon: "👥",
  },
]

export default function TeamContent() {
  const [idioma, setIdioma] = useState("es")
  const t = traducciones[idioma] || traducciones.es
  const [activeTab, setActiveTab] = useState("todos")
  const [isLoaded, setIsLoaded] = useState(false)

  // Referencias para animaciones
  const headerControls = useAnimation()
  const valuesControls = useAnimation()
  const teamControls = useAnimation()
  const ctaControls = useAnimation()

  const { ref: headerRef, inView: headerInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: valuesRef, inView: valuesInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: teamRef, inView: teamInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: ctaRef, inView: ctaInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (valuesInView) valuesControls.start("visible")
    if (teamInView) teamControls.start("visible")
    if (ctaInView) ctaControls.start("visible")
  }, [headerInView, valuesInView, teamInView, ctaInView, headerControls, valuesControls, teamControls, ctaControls])

  // Efecto para simular carga de página
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Filtrar miembros del equipo según la pestaña activa
  const filteredTeamMembers =
    activeTab === "todos" ? teamMembers : teamMembers.filter((member) => member.department === activeTab)

  return (
    <div className="flex flex-col">
      <motion.div ref={headerRef} initial="hidden" animate={headerControls} variants={fadeIn}>
        <div className="bg-blue-900 py-16 flex items-center justify-center">
          <div className="text-center text-white">
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Nuestro Equipo
            </motion.h1>
            <motion.p
              className="text-xl max-w-2xl mx-auto px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Conoce a los profesionales que hacen posible la transformación digital de la contabilidad en Costa Rica
            </motion.p>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-16">
        <motion.div
          ref={valuesRef}
          initial="hidden"
          animate={valuesControls}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h2 className="text-3xl font-bold text-center mb-12" variants={fadeIn}>
            Nuestra Cultura y Valores
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <motion.div key={index} variants={cardVariants} whileHover="hover">
                <Card className="border-none shadow-lg h-full">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <motion.div className="text-5xl mb-4" variants={iconAnimation}>
                      {value.icon}
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div ref={teamRef} initial="hidden" animate={teamControls} variants={staggerContainer} className="mb-16">
          <motion.h2 className="text-3xl font-bold text-center mb-8" variants={fadeIn}>
            Conoce a Nuestros Profesionales
          </motion.h2>
          <motion.p className="text-center text-gray-600 max-w-3xl mx-auto mb-12" variants={fadeIn}>
            Nuestro equipo está formado por expertos en contabilidad, finanzas, tecnología y atención al cliente,
            comprometidos con ofrecer las mejores soluciones para tu negocio.
          </motion.p>

          <Tabs defaultValue="todos" value={activeTab} onValueChange={setActiveTab} className="w-full mb-8">
            <div className="flex justify-center">
              <TabsList>
                <TabsTrigger value="todos">Todos</TabsTrigger>
                <TabsTrigger value="directivo">Equipo Directivo</TabsTrigger>
                <TabsTrigger value="tecnologia">Tecnología</TabsTrigger>
                <TabsTrigger value="contabilidad">Contabilidad</TabsTrigger>
                <TabsTrigger value="soporte">Soporte</TabsTrigger>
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
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredTeamMembers.map((member, index) => (
                      <motion.div
                        key={member.id}
                        variants={cardVariants}
                        whileHover="hover"
                        custom={index}
                        transition={{
                          delay: index * 0.1,
                          duration: 0.5,
                        }}
                      >
                        <Card className="overflow-hidden border-none shadow-lg h-full">
                          <div className="relative h-64 w-full overflow-hidden">
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                              className="h-full w-full"
                            >
                              <Image
                                src={member.image || "/placeholder.svg"}
                                alt={member.name}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                              />
                            </motion.div>
                          </div>
                          <CardContent className="p-6">
                            <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                            <p className="text-blue-700 mb-3">{member.position}</p>
                            <p className="text-gray-600 mb-4 text-sm">{member.bio}</p>
                            <div className="flex space-x-2">
                              <motion.a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
                                aria-label={`LinkedIn de ${member.name}`}
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <ExternalLink size={18} />
                              </motion.a>
                              <motion.a
                                href={`mailto:${member.email}`}
                                className="p-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
                                aria-label={`Correo de ${member.name}`}
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Mail size={18} />
                              </motion.a>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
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
          <motion.div
            className="absolute bottom-0 left-0 w-48 h-48 bg-blue-700 rounded-full -ml-24 -mb-24 opacity-40"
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
          <div className="flex flex-col md:flex-row items-center justify-between relative z-10">
            <motion.div className="mb-6 md:mb-0 md:mr-8" variants={fadeInLeft}>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Quieres unirte a nuestro equipo?</h2>
              <p className="text-blue-100 mb-4">
                Estamos siempre en búsqueda de talento que comparta nuestra pasión por la innovación y excelencia en el
                servicio al cliente.
              </p>
              <Link href="/carreras" className="inline-flex items-center text-white hover:underline group">
                Ver oportunidades de carrera
                <motion.div
                  className="ml-1"
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                >
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </motion.div>
              </Link>
            </motion.div>
            <motion.div variants={fadeInRight} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/enviar-cv">
                <Button className="bg-white text-blue-900 hover:bg-blue-50 font-medium px-6 py-2">Enviar CV</Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
