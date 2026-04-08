"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Container } from "@/components/ui/container"
import { motion } from "framer-motion"
import { ArrowRight, BookOpen, Calendar, CheckCircle, Clock, Globe, Mail } from "lucide-react"
import { useInView } from "react-intersection-observer"
import "@/styles/academia-animations.css"
import DOMPurify from "isomorphic-dompurify"
import ReCAPTCHA from "react-google-recaptcha"

export default function AcademiaContent() {
  const [email, setEmail] = useState("")
  const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")
  const recaptchaRef = useRef<ReCAPTCHA>(null)

  const { ref: heroRef, inView: heroInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const { ref: featuresRef, inView: featuresInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const { ref: timelineRef, inView: timelineInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const { ref: formRef, inView: formInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Trim y purificar el email
    const trimmedEmail = email.trim()
    const purifiedEmail = DOMPurify.sanitize(trimmedEmail)

    if (!purifiedEmail) {
      setError("Por favor ingrese su correo electrónico")
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(purifiedEmail)) {
      setError("Por favor ingrese un correo electrónico válido")
      return
    }

    // Verificar reCAPTCHA
    if (!recaptchaValue) {
      setError("Por favor complete el reCAPTCHA")
      return
    }

    // Aquí iría la lógica para enviar el correo a la base de datos
    // Por ahora solo simulamos una respuesta exitosa
    setIsSubmitted(true)
    setError("")
  }

  const courseCategories = [
    {
      name: "Sistemas",
      icon: <BookOpen className="h-6 w-6 text-blue-600" />,
      description: "Domina nuestras soluciones tecnológicas y optimiza tus procesos empresariales.",
    },
    {
      name: "Legal",
      icon: <CheckCircle className="h-6 w-6 text-blue-600" />,
      description: "Conoce los aspectos jurídicos esenciales para la operación de tu empresa.",
    },
    {
      name: "Financiero",
      icon: <BookOpen className="h-6 w-6 text-blue-600" />,
      description: "Aprende estrategias para la gestión eficiente de recursos financieros.",
    },
    {
      name: "Contabilidad",
      icon: <BookOpen className="h-6 w-6 text-blue-600" />,
      description: "Desarrolla habilidades para el registro y análisis de información contable.",
    },
    {
      name: "Fiscal",
      icon: <CheckCircle className="h-6 w-6 text-blue-600" />,
      description: "Mantente actualizado sobre obligaciones tributarias y optimización fiscal.",
    },
    {
      name: "Laboral",
      icon: <BookOpen className="h-6 w-6 text-blue-600" />,
      description: "Conoce las mejores prácticas en gestión de capital humano y normativa laboral.",
    },
  ]

  const timelineItems = [
    {
      date: "Q3 2025",
      title: "Lanzamiento Oficial",
      description: "Apertura de la plataforma con los primeros cursos disponibles en todas las categorías.",
    },
    {
      date: "Q2 2025",
      title: "Programa Beta",
      description: "Invitación a clientes selectos para probar la plataforma y proporcionar retroalimentación.",
    },
    {
      date: "Q1 2025",
      title: "Desarrollo de Contenidos",
      description: "Creación de cursos especializados por expertos en cada área.",
    },
    {
      date: "Q4 2024",
      title: "Diseño de Plataforma",
      description: "Desarrollo de la infraestructura tecnológica y experiencia de usuario.",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <Container className="px-4 sm:px-6 relative z-10">
          <motion.div
            ref={heroRef}
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wide text-blue-600 uppercase bg-blue-50 rounded-full">
              Próximamente
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">Academia Karpentter</h1>
            <p className="text-xl text-gray-600 mb-8">
              Estamos desarrollando una plataforma educativa de vanguardia para potenciar tus conocimientos en sistemas,
              legal, financiero, contabilidad, fiscal y laboral.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="#notify"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:text-lg"
              >
                Notifícame del lanzamiento
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href="#timeline"
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 md:text-lg"
              >
                Ver cronograma
              </a>
            </div>
          </motion.div>
        </Container>

        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="academy-shape-1"></div>
          <div className="academy-shape-2"></div>
          <div className="academy-shape-3"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <Container className="px-4 sm:px-6">
          <motion.div
            ref={featuresRef}
            className="max-w-3xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Una plataforma educativa integral</h2>
            <p className="text-xl text-gray-600">
              Diseñada específicamente para profesionales que buscan especializarse en las áreas clave de la gestión
              empresarial moderna.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courseCategories.map((category, index) => (
              <motion.div
                key={category.name}
                className="bg-gray-50 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-center mb-4">
                  {category.icon}
                  <h3 className="text-xl font-semibold text-gray-900 ml-2">{category.name}</h3>
                </div>
                <p className="text-gray-600">{category.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="inline-flex items-center justify-center p-4 bg-blue-50 rounded-lg">
              <Globe className="h-6 w-6 text-blue-600 mr-2" />
              <p className="text-blue-800 font-medium">
                Disponible para toda la región donde Karpentter ofrece servicios
              </p>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-16 bg-gray-50">
        <Container className="px-4 sm:px-6">
          <motion.div
            ref={timelineRef}
            className="max-w-3xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Cronograma de lanzamiento</h2>
            <p className="text-xl text-gray-600">
              Estamos trabajando arduamente para ofrecerte la mejor experiencia educativa. Aquí te mostramos nuestro
              plan de desarrollo.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-blue-200"></div>

              {/* Timeline items */}
              {timelineItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="relative mb-12"
                  initial={{ opacity: 0, y: 20 }}
                  animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div
                    className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                  >
                    <div className="md:w-1/2 flex justify-center md:justify-end md:pr-8">
                      <div className={`bg-white p-5 rounded-lg shadow-md ${index % 2 === 0 ? "md:ml-8" : "md:mr-8"}`}>
                        <div className="flex items-center mb-2">
                          <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                          <span className="text-sm font-semibold text-blue-600">{item.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    <div className="md:w-1/2 flex justify-center">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center relative z-10 mt-4 md:mt-0">
                        <Clock className="h-5 w-5 text-white" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Notification Form */}
      <section id="notify" className="py-16 bg-white">
        <Container className="px-4 sm:px-6">
          <motion.div
            ref={formRef}
            className="max-w-lg mx-auto bg-gray-50 rounded-xl p-8 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={formInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Mantente informado</h2>
              <p className="text-gray-600">
                Sé el primero en conocer cuando lancemos la Academia Karpentter y recibe acceso anticipado.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <h3 className="text-lg font-medium text-green-800 mb-1">¡Gracias por registrarte!</h3>
                <p className="text-green-700">Te notificaremos cuando la Academia Karpentter esté disponible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="tu@correo.com"
                    />
                  </div>
                  {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
                </div>

                <div className="flex justify-center">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"}
                    onChange={(value) => setRecaptchaValue(value)}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Notificarme del lanzamiento
                </button>
                <p className="text-xs text-gray-500 text-center mt-2">
                  Al registrarte, aceptas recibir correos electrónicos sobre la Academia Karpentter. Puedes darte de
                  baja en cualquier momento.
                </p>
              </form>
            )}
          </motion.div>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <Container className="px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">¿Por qué elegir la Academia Karpentter?</h2>
            <p className="text-xl text-gray-600">
              Nuestra plataforma educativa está diseñada pensando en las necesidades específicas de nuestros clientes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Expertos en la industria",
                description: "Aprende de profesionales con amplia experiencia en cada área de especialización.",
              },
              {
                title: "Contenido actualizado",
                description: "Mantente al día con las últimas tendencias y cambios regulatorios en tu sector.",
              },
              {
                title: "Aprendizaje flexible",
                description: "Accede a los cursos cuando y donde quieras, adaptándose a tu horario.",
              },
              {
                title: "Certificaciones reconocidas",
                description: "Obtén certificados que validen tus conocimientos y mejoren tu perfil profesional.",
              },
              {
                title: "Comunidad de aprendizaje",
                description: "Conecta con otros profesionales y expande tu red de contactos.",
              },
              {
                title: "Soporte personalizado",
                description: "Recibe asistencia directa de nuestro equipo de expertos para resolver tus dudas.",
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="bg-white rounded-lg p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={formInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <Container className="px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Prepárate para transformar tu conocimiento</h2>
          <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
            La Academia Karpentter llegará pronto para revolucionar la forma en que aprendes y te desarrollas
            profesionalmente.
          </p>
          <a
            href="#notify"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-gray-100 md:text-lg"
          >
            Ser de los primeros en saber
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </Container>
      </section>
    </main>
  )
}
