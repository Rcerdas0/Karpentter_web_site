"use client"

import { useState, useEffect, useRef, useCallback, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { motion, useAnimation, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Upload, Check, ArrowRight, Sparkles, Award, Briefcase, Calendar, MapPin, Clock } from "lucide-react"
import { traducciones } from "@/utils/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import dynamic from "next/dynamic"

// Importar ReCAPTCHA de forma dinámica para evitar errores de SSR
const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), { ssr: false })

// Variantes para animaciones - definidas fuera del componente para evitar recreaciones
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

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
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

// Animación de pulso - definida como constante para evitar recreaciones
const pulseAnimation = {
  scale: [1, 1.05, 1],
  transition: {
    duration: 2,
    repeat: Number.POSITIVE_INFINITY,
    repeatType: "reverse",
  },
}

// Datos de trabajos disponibles - definidos fuera del componente para evitar recreaciones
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

// Función para verificar si el texto tiene sentido - definida fuera del componente
const isMeaningfulText = (text) => {
  const repeatedPattern = /(.)\1{3,}/ // Detecta 4 o más caracteres repetidos
  return text.length > 3 && !repeatedPattern.test(text)
}

// Función para formatear fecha - definida fuera del componente
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("es-CR", { year: "numeric", month: "long", day: "numeric" }).format(date)
}

// Componente Badge para mostrar información del trabajo - definido fuera del componente principal
const Badge = ({ icon, text }) => {
  return (
    <motion.div
      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full flex items-center text-sm"
      whileHover={{ scale: 1.05 }}
    >
      {icon}
      <span className="ml-1">{text}</span>
    </motion.div>
  )
}

const SendCVContent = () => {
  const searchParams = useSearchParams()
  const [idioma] = useState("es")
  const t = useMemo(() => traducciones[idioma] || traducciones.es, [idioma])
  const [formStep, setFormStep] = useState(1)
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    correo: "",
    telefono: "",
    posicion: searchParams.get("position") || "",
    experiencia: "",
    educacion: "",
    habilidades: "",
    mensaje: "",
    cv: null,
    disponibilidad: "",
    salarioEsperado: "",
    fuente: "",
    aceptaTerminos: false,
  })
  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [recaptchaValue, setRecaptchaValue] = useState(null)
  const [aiValidationError, setAiValidationError] = useState(null)
  const [showTooltip, setShowTooltip] = useState(false)
  const [animateBackground, setAnimateBackground] = useState(false)
  const [confetti, setConfetti] = useState(false)

  // Referencias para animaciones
  const formControls = useAnimation()
  const headerControls = useAnimation()
  const successControls = useAnimation()
  const backgroundRef = useRef(null)
  const fileInputRef = useRef(null)

  const { ref: formRef, inView: formInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: headerRef, inView: headerInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  // Encontrar el trabajo seleccionado - memoizado para evitar cálculos innecesarios
  const selectedJob = useMemo(() => {
    return formData.posicion ? availableJobs.find((job) => job.id === formData.posicion) : null
  }, [formData.posicion])

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (formInView) formControls.start("visible")
    if (headerInView) headerControls.start("visible")
  }, [formInView, headerInView, formControls, headerControls])

  // Actualizar posición seleccionada desde parámetros de URL - solo se ejecuta una vez
  useEffect(() => {
    const position = searchParams.get("position")
    if (position) {
      setFormData((prev) => ({
        ...prev,
        posicion: position,
      }))
    }
  }, [searchParams])

  // Efecto para animar el fondo cuando se envía el formulario
  useEffect(() => {
    if (isSubmitted) {
      setAnimateBackground(true)
      setConfetti(true)
      successControls.start("visible")
    }
  }, [isSubmitted, successControls])

  // Función para validar texto con IA - memoizada para evitar recreaciones
  const validateWithAI = useCallback(async (text, field) => {
    try {
      const response = await fetch("/api/validate-text", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: `Por favor, revisa si el siguiente texto es coherente y tiene sentido. Este es un ${field}: "${text}". Responde solo con "true" o "false".`,
        }),
      })

      if (!response.ok) {
        throw new Error("AI validation failed")
      }

      const data = await response.json()
      return data.isValid
    } catch (error) {
      console.error("Error en la validación con IA:", error)
      return false // Si falla la IA, no permitir la solicitud
    }
  }, [])

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Limpiar error cuando el usuario escribe
    setFormErrors((prev) => ({
      ...prev,
      [name]: null,
    }))

    // Limpiar error de validación de IA
    setAiValidationError(null)
  }, [])

  const handleCheckboxChange = useCallback((e) => {
    const { name, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }))

    // Limpiar error cuando el usuario marca el checkbox
    setFormErrors((prev) => ({
      ...prev,
      [name]: null,
    }))
  }, [])

  const handleSelectChange = useCallback((name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Limpiar error cuando el usuario selecciona una opción
    setFormErrors((prev) => ({
      ...prev,
      [name]: null,
    }))
  }, [])

  const handleFileChange = useCallback((e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        // 5MB limit
        setFormErrors((prev) => ({
          ...prev,
          cv: "El archivo no debe superar los 5MB",
        }))
        return
      }

      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ]
      if (!allowedTypes.includes(file.type)) {
        setFormErrors((prev) => ({
          ...prev,
          cv: "Solo se permiten archivos PDF o Word",
        }))
        return
      }

      setFormData((prev) => ({
        ...prev,
        cv: file,
      }))

      // Limpiar error cuando el usuario sube un archivo válido
      setFormErrors((prev) => ({
        ...prev,
        cv: null,
      }))
    }
  }, [])

  const handleCaptchaChange = useCallback((value) => {
    setRecaptchaValue(value)
  }, [])

  const validateStep = useCallback(
    (step) => {
      const errors = {}

      if (step === 1) {
        if (!formData.nombre.trim()) errors.nombre = "El nombre es requerido"
        else if (formData.nombre.trim().length < 2) errors.nombre = "El nombre debe tener al menos 2 caracteres"

        if (!formData.apellidos.trim()) errors.apellidos = "Los apellidos son requeridos"
        else if (formData.apellidos.trim().length < 2)
          errors.apellidos = "Los apellidos deben tener al menos 2 caracteres"

        if (!formData.correo.trim()) errors.correo = "El correo es requerido"
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) errors.correo = "Correo inválido"

        if (!formData.telefono.trim()) errors.telefono = "El teléfono es requerido"
        else if (!/^\d{8,}$/.test(formData.telefono.replace(/\D/g, "")))
          errors.telefono = "El teléfono debe tener al menos 8 dígitos"

        if (!formData.posicion) errors.posicion = "Selecciona una posición"
      }

      if (step === 2) {
        if (!formData.experiencia.trim()) errors.experiencia = "La experiencia es requerida"
        else if (formData.experiencia.trim().length < 50)
          errors.experiencia = "Por favor, proporciona más detalles sobre tu experiencia (mínimo 50 caracteres)"

        if (!formData.educacion.trim()) errors.educacion = "La educación es requerida"
        else if (formData.educacion.trim().length < 30)
          errors.educacion = "Por favor, proporciona más detalles sobre tu educación (mínimo 30 caracteres)"

        if (!formData.habilidades.trim()) errors.habilidades = "Las habilidades son requeridas"
        else if (formData.habilidades.trim().length < 30)
          errors.habilidades = "Por favor, enumera más habilidades (mínimo 30 caracteres)"

        if (!formData.cv) errors.cv = "El CV es requerido"
      }

      if (step === 3) {
        if (!formData.disponibilidad) errors.disponibilidad = "La disponibilidad es requerida"
        if (!formData.aceptaTerminos) errors.aceptaTerminos = "Debes aceptar los términos y condiciones"
        if (!recaptchaValue) errors.recaptcha = "Por favor, completa el reCAPTCHA"
      }

      setFormErrors(errors)
      return Object.keys(errors).length === 0
    },
    [formData, recaptchaValue],
  )

  const nextStep = useCallback(async () => {
    if (validateStep(formStep)) {
      // Validación adicional con IA para el paso 2
      if (formStep === 2) {
        const experienciaIsValid = await validateWithAI(formData.experiencia, "experiencia laboral")
        const educacionIsValid = await validateWithAI(formData.educacion, "educación")
        const habilidadesIsValid = await validateWithAI(formData.habilidades, "lista de habilidades")

        if (!experienciaIsValid || !educacionIsValid || !habilidadesIsValid) {
          setAiValidationError(
            "Por favor, asegúrate de que la información proporcionada sea coherente y significativa. Revisa los campos de experiencia, educación y habilidades.",
          )
          return
        }
      }

      // Animación al cambiar de paso
      formControls
        .start({
          opacity: 0,
          x: -20,
          transition: { duration: 0.3 },
        })
        .then(() => {
          setFormStep((prev) => prev + 1)
          window.scrollTo({ top: 0, behavior: "smooth" })
          formControls.start({
            opacity: 1,
            x: 0,
            transition: { duration: 0.5, delay: 0.2 },
          })
        })
    }
  }, [
    formStep,
    validateStep,
    formData.experiencia,
    formData.educacion,
    formData.habilidades,
    validateWithAI,
    formControls,
  ])

  const prevStep = useCallback(() => {
    formControls
      .start({
        opacity: 0,
        x: 20,
        transition: { duration: 0.3 },
      })
      .then(() => {
        setFormStep((prev) => prev - 1)
        window.scrollTo({ top: 0, behavior: "smooth" })
        formControls.start({
          opacity: 1,
          x: 0,
          transition: { duration: 0.5, delay: 0.2 },
        })
      })
  }, [formControls])

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault()

      if (!validateStep(formStep)) return

      // Validación final con IA para el mensaje (si existe)
      if (formData.mensaje && formData.mensaje.trim().length > 0) {
        const messageIsValid = await validateWithAI(formData.mensaje, "mensaje")
        if (!messageIsValid) {
          setAiValidationError("Por favor, asegúrate de que el mensaje proporcionado sea coherente y significativo.")
          return
        }
      }

      // Verificar reCAPTCHA
      if (!recaptchaValue) {
        setFormErrors((prev) => ({
          ...prev,
          recaptcha: "Por favor, completa el reCAPTCHA",
        }))
        return
      }

      setIsSubmitting(true)

      // Simulación de envío de formulario
      try {
        // Aquí iría la lógica real de envío del formulario con verificación de reCAPTCHA
        await new Promise((resolve) => setTimeout(resolve, 2000))

        // Animación de éxito
        setIsSubmitted(true)
      } catch (error) {
        console.error("Error al enviar el formulario:", error)
        alert("Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo.")
      } finally {
        setIsSubmitting(false)
      }
    },
    [formStep, validateStep, formData.mensaje, recaptchaValue, validateWithAI],
  )

  // Generar estrellas para el fondo de éxito - memoizado para evitar recreaciones
  const generateStars = useCallback(() => {
    const stars = []
    for (let i = 0; i < 50; i++) {
      const size = Math.random() * 10 + 5
      stars.push(
        <motion.div
          key={i}
          className="absolute bg-yellow-300 rounded-full"
          style={{
            width: size,
            height: size,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.7 + 0.3,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
            delay: Math.random() * 2,
          }}
        />,
      )
    }
    return stars
  }, [])

  return (
    <div className="flex flex-col">
      <motion.div
        ref={headerRef}
        initial="hidden"
        animate={headerControls}
        variants={fadeIn}
        className="relative w-full bg-blue-900 py-16"
      >
        {/* Elementos decorativos animados en el fondo */}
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

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {isSubmitted ? "¡Gracias por tu aplicación!" : "Enviar CV"}
            </motion.h1>
            <motion.p
              className="text-xl max-w-2xl mx-auto px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {isSubmitted
                ? "Hemos recibido tu información y nos pondremos en contacto contigo pronto."
                : selectedJob
                  ? `Estás aplicando para: ${selectedJob.title}`
                  : "Comparte tu información profesional con nosotros"}
            </motion.p>

            {selectedJob && !isSubmitted && (
              <motion.div
                className="mt-6 max-w-2xl mx-auto bg-blue-800/50 p-4 rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                <div className="flex flex-wrap gap-3 justify-center">
                  <Badge icon={<Briefcase size={14} />} text={selectedJob.department} />
                  <Badge icon={<MapPin size={14} />} text={selectedJob.location} />
                  <Badge icon={<Clock size={14} />} text={selectedJob.type} />
                  <Badge icon={<Calendar size={14} />} text={`Publicado: ${formatDate(selectedJob.postedDate)}`} />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-16">
        <motion.div
          ref={formRef}
          initial="hidden"
          animate={formControls}
          variants={staggerContainer}
          className="max-w-3xl mx-auto"
        >
          {isSubmitted ? (
            <motion.div className="text-center relative" initial="hidden" animate={successControls} variants={fadeIn}>
              {/* Fondo animado para la pantalla de éxito */}
              {animateBackground && (
                <div className="absolute inset-0 overflow-hidden" ref={backgroundRef}>
                  {generateStars()}
                </div>
              )}

              <div className="relative z-10">
                <motion.div
                  className="mb-8"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: [0, 10, 0, -10, 0] }}
                  transition={{ duration: 0.8, type: "spring", stiffness: 200, damping: 10 }}
                >
                  <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "reverse",
                      }}
                    >
                      <Check className="w-12 h-12 text-green-600" />
                    </motion.div>
                  </div>
                </motion.div>

                <motion.h2
                  className="text-3xl font-bold mb-4"
                  variants={fadeInUp}
                  custom={1}
                  initial="hidden"
                  animate="visible"
                >
                  ¡Aplicación enviada con éxito!
                </motion.h2>

                <motion.p
                  className="text-gray-600 mb-8 text-lg"
                  variants={fadeInUp}
                  custom={2}
                  initial="hidden"
                  animate="visible"
                >
                  Gracias por tu interés en formar parte de nuestro equipo. Hemos recibido tu CV y nos pondremos en
                  contacto contigo pronto para discutir los siguientes pasos.
                </motion.p>

                <motion.div
                  className="bg-blue-50 p-6 rounded-lg mb-8 max-w-md mx-auto"
                  variants={fadeInUp}
                  custom={3}
                  initial="hidden"
                  animate="visible"
                >
                  <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Próximos pasos
                  </h3>
                  <ol className="list-decimal pl-5 space-y-2 text-left">
                    <li>Revisaremos tu aplicación en los próximos 3-5 días hábiles.</li>
                    <li>Si tu perfil coincide con nuestras necesidades, te contactaremos para una entrevista.</li>
                    <li>Mientras tanto, puedes explorar más sobre nuestra empresa y cultura en nuestra página web.</li>
                  </ol>
                </motion.div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    variants={fadeInLeft}
                    custom={4}
                    initial="hidden"
                    animate="visible"
                  >
                    <Button className="bg-blue-900 hover:bg-blue-800" onClick={() => (window.location.href = "/")}>
                      Volver al inicio
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    variants={fadeInRight}
                    custom={4}
                    initial="hidden"
                    animate="visible"
                  >
                    <Button variant="outline" onClick={() => (window.location.href = "/carreras")}>
                      Ver más oportunidades
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="flex flex-col items-center">
                      <motion.div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${formStep >= step ? "bg-blue-900" : "bg-gray-300"}`}
                        animate={formStep >= step ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 0.5 }}
                      >
                        {step}
                      </motion.div>
                      <span className="text-sm mt-1 text-gray-600">
                        {step === 1 ? "Información personal" : step === 2 ? "Experiencia y CV" : "Detalles adicionales"}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <motion.div
                    className="bg-blue-900 h-2 rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: `${(formStep / 3) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              <Card className="border-none shadow-lg overflow-hidden">
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit}>
                    <AnimatePresence mode="wait">
                      {formStep === 1 && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.5 }}
                        >
                          <motion.h2
                            className="text-2xl font-bold mb-6"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            Información personal
                          </motion.h2>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <motion.div
                              className="space-y-2"
                              variants={fadeInUp}
                              custom={1}
                              initial="hidden"
                              animate="visible"
                            >
                              <Label htmlFor="nombre">Nombre *</Label>
                              <Input
                                id="nombre"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleInputChange}
                                className={formErrors.nombre ? "border-red-500" : ""}
                              />
                              {formErrors.nombre && <p className="text-red-500 text-sm">{formErrors.nombre}</p>}
                            </motion.div>

                            <motion.div
                              className="space-y-2"
                              variants={fadeInUp}
                              custom={2}
                              initial="hidden"
                              animate="visible"
                            >
                              <Label htmlFor="apellidos">Apellidos *</Label>
                              <Input
                                id="apellidos"
                                name="apellidos"
                                value={formData.apellidos}
                                onChange={handleInputChange}
                                className={formErrors.apellidos ? "border-red-500" : ""}
                              />
                              {formErrors.apellidos && <p className="text-red-500 text-sm">{formErrors.apellidos}</p>}
                            </motion.div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <motion.div
                              className="space-y-2"
                              variants={fadeInUp}
                              custom={3}
                              initial="hidden"
                              animate="visible"
                            >
                              <Label htmlFor="correo">Correo electrónico *</Label>
                              <Input
                                id="correo"
                                name="correo"
                                type="email"
                                value={formData.correo}
                                onChange={handleInputChange}
                                className={formErrors.correo ? "border-red-500" : ""}
                              />
                              {formErrors.correo && <p className="text-red-500 text-sm">{formErrors.correo}</p>}
                            </motion.div>

                            <motion.div
                              className="space-y-2"
                              variants={fadeInUp}
                              custom={4}
                              initial="hidden"
                              animate="visible"
                            >
                              <Label htmlFor="telefono">Teléfono *</Label>
                              <Input
                                id="telefono"
                                name="telefono"
                                type="tel"
                                value={formData.telefono}
                                onChange={handleInputChange}
                                className={formErrors.telefono ? "border-red-500" : ""}
                              />
                              {formErrors.telefono && <p className="text-red-500 text-sm">{formErrors.telefono}</p>}
                            </motion.div>
                          </div>

                          <motion.div
                            className="space-y-2 mb-6"
                            variants={fadeInUp}
                            custom={5}
                            initial="hidden"
                            animate="visible"
                          >
                            <Label htmlFor="posicion">Posición a la que aplicas *</Label>
                            <Select
                              value={formData.posicion}
                              onValueChange={(value) => handleSelectChange("posicion", value)}
                            >
                              <SelectTrigger className={formErrors.posicion ? "border-red-500" : ""}>
                                <SelectValue placeholder="Selecciona una posición" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="espontaneo">Aplicación espontánea</SelectItem>
                                {availableJobs.map((job) => (
                                  <SelectItem key={job.id} value={job.id}>
                                    {job.title}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            {formErrors.posicion && <p className="text-red-500 text-sm">{formErrors.posicion}</p>}
                          </motion.div>

                          <motion.div
                            className="flex justify-end"
                            variants={fadeInUp}
                            custom={6}
                            initial="hidden"
                            animate="visible"
                          >
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                type="button"
                                onClick={nextStep}
                                className="bg-blue-900 hover:bg-blue-800"
                                animate={pulseAnimation}
                              >
                                Siguiente
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                            </motion.div>
                          </motion.div>
                        </motion.div>
                      )}

                      {formStep === 2 && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.5 }}
                        >
                          <motion.h2
                            className="text-2xl font-bold mb-6"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            Experiencia y CV
                          </motion.h2>

                          {aiValidationError && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5 }}
                              className="mb-4"
                            >
                              <Alert variant="destructive" className="bg-red-50 border-red-200">
                                <AlertDescription>{aiValidationError}</AlertDescription>
                              </Alert>
                            </motion.div>
                          )}

                          <motion.div
                            className="space-y-2 mb-4"
                            variants={fadeInUp}
                            custom={1}
                            initial="hidden"
                            animate="visible"
                          >
                            <Label htmlFor="experiencia">Experiencia laboral *</Label>
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="relative">
                                    <Textarea
                                      id="experiencia"
                                      name="experiencia"
                                      value={formData.experiencia}
                                      onChange={handleInputChange}
                                      placeholder="Describe tu experiencia laboral relevante"
                                      className={`min-h-[100px] ${formErrors.experiencia ? "border-red-500" : ""}`}
                                      onFocus={() => setShowTooltip(true)}
                                      onBlur={() => setShowTooltip(false)}
                                    />
                                    <motion.div
                                      className="absolute top-2 right-2 text-blue-500"
                                      animate={{ rotate: [0, 15, -15, 0] }}
                                      transition={{ duration: 2, repeat: 2, repeatType: "reverse", delay: 1 }}
                                    >
                                      <Sparkles size={16} />
                                    </motion.div>
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent side="top" className="bg-blue-900 text-white">
                                  <p>Incluye detalles sobre tus roles anteriores y logros</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                            {formErrors.experiencia && <p className="text-red-500 text-sm">{formErrors.experiencia}</p>}
                          </motion.div>

                          <motion.div
                            className="space-y-2 mb-4"
                            variants={fadeInUp}
                            custom={2}
                            initial="hidden"
                            animate="visible"
                          >
                            <Label htmlFor="educacion">Educación *</Label>
                            <Textarea
                              id="educacion"
                              name="educacion"
                              value={formData.educacion}
                              onChange={handleInputChange}
                              placeholder="Describe tu formación académica"
                              className={`min-h-[100px] ${formErrors.educacion ? "border-red-500" : ""}`}
                            />
                            {formErrors.educacion && <p className="text-red-500 text-sm">{formErrors.educacion}</p>}
                          </motion.div>

                          <motion.div
                            className="space-y-2 mb-4"
                            variants={fadeInUp}
                            custom={3}
                            initial="hidden"
                            animate="visible"
                          >
                            <Label htmlFor="habilidades">Habilidades *</Label>
                            <Textarea
                              id="habilidades"
                              name="habilidades"
                              value={formData.habilidades}
                              onChange={handleInputChange}
                              placeholder="Enumera tus habilidades técnicas y blandas"
                              className={`min-h-[100px] ${formErrors.habilidades ? "border-red-500" : ""}`}
                            />
                            {formErrors.habilidades && <p className="text-red-500 text-sm">{formErrors.habilidades}</p>}
                          </motion.div>

                          <motion.div
                            className="space-y-2 mb-6"
                            variants={fadeInUp}
                            custom={4}
                            initial="hidden"
                            animate="visible"
                          >
                            <Label htmlFor="cv">Adjuntar CV (PDF o Word, máx. 5MB) *</Label>
                            <motion.div
                              className={`border-2 border-dashed rounded-md p-6 text-center ${formErrors.cv ? "border-red-500" : "border-gray-300"}`}
                              whileHover={{ boxShadow: "0 0 0 2px rgba(59, 130, 246, 0.5)" }}
                              animate={formData.cv ? {} : { borderColor: ["#e5e7eb", "#3b82f6", "#e5e7eb"] }}
                              transition={
                                formData.cv ? {} : { duration: 2, repeat: 2, repeatType: "reverse", delay: 1 }
                              }
                            >
                              <input
                                type="file"
                                id="cv"
                                name="cv"
                                ref={fileInputRef}
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileChange}
                                className="hidden"
                              />
                              {formData.cv ? (
                                <motion.div
                                  className="flex items-center justify-center"
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                >
                                  <Check className="h-6 w-6 text-green-500 mr-2" />
                                  <span>{formData.cv.name}</span>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setFormData((prev) => ({ ...prev, cv: null }))}
                                    className="ml-2 text-red-500"
                                  >
                                    Eliminar
                                  </Button>
                                </motion.div>
                              ) : (
                                <motion.div
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => fileInputRef.current?.click()}
                                >
                                  <label htmlFor="cv" className="cursor-pointer">
                                    <div className="flex flex-col items-center">
                                      <motion.div
                                        animate={{
                                          y: [0, -5, 0],
                                        }}
                                        transition={{
                                          duration: 1.5,
                                          repeat: Number.POSITIVE_INFINITY,
                                          repeatType: "reverse",
                                        }}
                                      >
                                        <Upload className="h-10 w-10 text-blue-500 mb-2" />
                                      </motion.div>
                                      <p className="text-sm text-gray-500">Haz clic para seleccionar tu CV</p>
                                      <p className="text-xs text-gray-400 mt-1">o arrastra y suelta aquí</p>
                                    </div>
                                  </label>
                                </motion.div>
                              )}
                            </motion.div>
                            {formErrors.cv && <p className="text-red-500 text-sm">{formErrors.cv}</p>}
                          </motion.div>

                          <motion.div
                            className="flex justify-between"
                            variants={fadeInUp}
                            custom={5}
                            initial="hidden"
                            animate="visible"
                          >
                            <Button type="button" variant="outline" onClick={prevStep}>
                              Atrás
                            </Button>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                type="button"
                                onClick={nextStep}
                                className="bg-blue-900 hover:bg-blue-800"
                                animate={pulseAnimation}
                              >
                                Siguiente
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                            </motion.div>
                          </motion.div>
                        </motion.div>
                      )}

                      {formStep === 3 && (
                        <motion.div
                          key="step3"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.5 }}
                        >
                          <motion.h2
                            className="text-2xl font-bold mb-6"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            Detalles adicionales
                          </motion.h2>

                          {aiValidationError && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5 }}
                              className="mb-4"
                            >
                              <Alert variant="destructive" className="bg-red-50 border-red-200">
                                <AlertDescription>{aiValidationError}</AlertDescription>
                              </Alert>
                            </motion.div>
                          )}

                          <motion.div
                            className="space-y-2 mb-4"
                            variants={fadeInUp}
                            custom={1}
                            initial="hidden"
                            animate="visible"
                          >
                            <Label htmlFor="disponibilidad">Disponibilidad *</Label>
                            <RadioGroup
                              value={formData.disponibilidad}
                              onValueChange={(value) => handleSelectChange("disponibilidad", value)}
                              className={`space-y-2 ${formErrors.disponibilidad ? "border-red-500 border p-2 rounded-md" : ""}`}
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="inmediata" id="inmediata" />
                                <Label htmlFor="inmediata">Inmediata</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="2-semanas" id="2-semanas" />
                                <Label htmlFor="2-semanas">2 semanas</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="1-mes" id="1-mes" />
                                <Label htmlFor="1-mes">1 mes</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="mas-1-mes" id="mas-1-mes" />
                                <Label htmlFor="mas-1-mes">Más de 1 mes</Label>
                              </div>
                            </RadioGroup>
                            {formErrors.disponibilidad && (
                              <p className="text-red-500 text-sm">{formErrors.disponibilidad}</p>
                            )}
                          </motion.div>

                          <motion.div
                            className="space-y-2 mb-4"
                            variants={fadeInUp}
                            custom={2}
                            initial="hidden"
                            animate="visible"
                          >
                            <Label htmlFor="salarioEsperado">Expectativa salarial (opcional)</Label>
                            <Input
                              id="salarioEsperado"
                              name="salarioEsperado"
                              value={formData.salarioEsperado}
                              onChange={handleInputChange}
                              placeholder="Ej: $1,000 - $1,500 mensuales"
                            />
                          </motion.div>

                          <motion.div
                            className="space-y-2 mb-4"
                            variants={fadeInUp}
                            custom={3}
                            initial="hidden"
                            animate="visible"
                          >
                            <Label htmlFor="fuente">¿Cómo nos conociste? (opcional)</Label>
                            <Select
                              value={formData.fuente}
                              onValueChange={(value) => handleSelectChange("fuente", value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Selecciona una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="linkedin">LinkedIn</SelectItem>
                                <SelectItem value="web">Página web</SelectItem>
                                <SelectItem value="referencia">Referencia</SelectItem>
                                <SelectItem value="bolsa-empleo">Bolsa de empleo</SelectItem>
                                <SelectItem value="otro">Otro</SelectItem>
                              </SelectContent>
                            </Select>
                          </motion.div>

                          <motion.div
                            className="space-y-2 mb-4"
                            variants={fadeInUp}
                            custom={4}
                            initial="hidden"
                            animate="visible"
                          >
                            <Label htmlFor="mensaje">Mensaje adicional (opcional)</Label>
                            <Textarea
                              id="mensaje"
                              name="mensaje"
                              value={formData.mensaje}
                              onChange={handleInputChange}
                              placeholder="¿Algo más que quieras compartir con nosotros?"
                              className="min-h-[100px]"
                            />
                          </motion.div>

                          <motion.div
                            className="space-y-2 mb-6"
                            variants={fadeInUp}
                            custom={5}
                            initial="hidden"
                            animate="visible"
                          >
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="aceptaTerminos"
                                name="aceptaTerminos"
                                checked={formData.aceptaTerminos}
                                onCheckedChange={(checked) => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    aceptaTerminos: checked,
                                  }))
                                  if (formErrors.aceptaTerminos) {
                                    setFormErrors((prev) => ({
                                      ...prev,
                                      aceptaTerminos: null,
                                    }))
                                  }
                                }}
                                className={formErrors.aceptaTerminos ? "border-red-500" : ""}
                              />
                              <Label
                                htmlFor="aceptaTerminos"
                                className={`text-sm ${formErrors.aceptaTerminos ? "text-red-500" : ""}`}
                              >
                                Acepto los términos y condiciones y la política de privacidad *
                              </Label>
                            </div>
                            {formErrors.aceptaTerminos && (
                              <p className="text-red-500 text-sm">{formErrors.aceptaTerminos}</p>
                            )}
                          </motion.div>

                          <motion.div
                            className="mb-6"
                            variants={fadeInUp}
                            custom={6}
                            initial="hidden"
                            animate="visible"
                          >
                            <div className="flex justify-center">
                              <ReCAPTCHA
                                sitekey={
                                  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
                                  "6LeoMV0qAAAAAA9rZS1dQFVLgmjbAGYkEDoCVHgo"
                                }
                                onChange={handleCaptchaChange}
                              />
                            </div>
                            {formErrors.recaptcha && (
                              <p className="text-red-500 text-sm text-center mt-2">{formErrors.recaptcha}</p>
                            )}
                          </motion.div>

                          <motion.div
                            className="flex justify-between"
                            variants={fadeInUp}
                            custom={7}
                            initial="hidden"
                            animate="visible"
                          >
                            <Button type="button" variant="outline" onClick={prevStep}>
                              Atrás
                            </Button>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button type="submit" className="bg-blue-900 hover:bg-blue-800" disabled={isSubmitting}>
                                {isSubmitting ? (
                                  <>
                                    <motion.div
                                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                                      animate={{ rotate: 360 }}
                                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                                    />
                                    Enviando...
                                  </>
                                ) : (
                                  <>
                                    <span>Enviar aplicación</span>
                                    <Award className="ml-2 h-4 w-4" />
                                  </>
                                )}
                              </Button>
                            </motion.div>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                </CardContent>
              </Card>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default SendCVContent
