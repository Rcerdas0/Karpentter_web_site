"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { motion, useAnimation, useInView } from "framer-motion"
import { Check, ChevronRight, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FacturacionContent() {
  const [currentStep, setCurrentStep] = useState(0)
  const [showBanner, setShowBanner] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Referencias para animaciones
  const featuresRef = useRef(null)
  const stepsRef = useRef(null)
  const testimonialRef = useRef(null)
  const faqRef = useRef(null)

  const featuresInView = useInView(featuresRef, { once: true, amount: 0.3 })
  const stepsInView = useInView(stepsRef, { once: true, amount: 0.3 })
  const testimonialInView = useInView(testimonialRef, { once: true, amount: 0.3 })
  const faqInView = useInView(faqRef, { once: true, amount: 0.3 })

  const featuresControls = useAnimation()
  const stepsControls = useAnimation()
  const testimonialControls = useAnimation()
  const faqControls = useAnimation()

  // Datos para los testimonios
  const testimonials = [
    {
      quote: "Pasé de 20 min por factura a < 30 s. ¡Y cero rechazos!",
      author: "Ana López",
      position: "Consultora de Marketing (CR)",
    },
    {
      quote: "La facturación recurrente me cobra renta de oficinas cada mes sin que yo toque nada.",
      author: "Esteban Rivera",
      position: "Arrendador (MX)",
    },
    {
      quote: "Ahora puedo facturar desde mi celular mientras estoy con mis clientes.",
      author: "Carlos Mendoza",
      position: "Asesor Financiero (CO)",
    },
  ]

  // Datos para las preguntas frecuentes
  const faqs = [
    {
      question: "¿Cuántas facturas puedo emitir?",
      answer:
        "Ilimitadas. Solo existe un tope anual monetario según la ley de tu país — cuando lo alcanzas te avisamos y aplicamos el recargo equivalente a una mensualidad local por cada bloque adicional. Para más información, consulta nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Puedo emitir Notas de Crédito/Débito?",
      answer:
        "Sí, Karpentter Lite soporta factura, tiquete, notas de débito/crédito y factura de exportación. Consulta nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a> para más detalles.",
    },
    {
      question: "¿Sirve para régimen simplificado?",
      answer:
        "Correcto. Solo marca &quot;Simplificado&quot; en configuración y el sistema emite conforme al Decreto local. Para más información sobre requisitos específicos, consulta nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Incluye soporte para certificados caducados?",
      answer:
        "Te alertamos con 30 días de antelación y guiamos el proceso de renovación; la gestión ante la entidad emisora corre por tu cuenta. Revisa nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a> para conocer más sobre este proceso.",
    },
    {
      question: "¿Necesito un contador?",
      answer:
        "El motor QuickTax prepara las declaraciones, pero la revisión final y presentación son responsabilidad tuya o de tu profesional. Para más información sobre responsabilidades fiscales, consulta nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a>.",
    },
  ]

  // Pasos para facturar
  const steps = [
    {
      title: "Configura tu firma digital",
      description: "Sube tu certificado o clave privada. El asistente valida con la autoridad tributaria.",
      icon: "🔐",
    },
    {
      title: "Crea tu primer documento",
      description: "Selecciona producto, cliente y forma de pago. La IA autocompleta impuestos y descripción.",
      icon: "📝",
    },
    {
      title: "Envía y olvida",
      description: "El sistema timbra, envía PDF/XML, actualiza cuentas por cobrar y archiva el respaldo legal.",
      icon: "✉️",
    },
  ]

  // Características
  const features = [
    {
      icon: "✔️",
      title: "Sin límite de documentos",
      description: "Genera todos los XML/PDF que necesites, 24/7.",
    },
    {
      icon: "⚡",
      title: "Timbrado & envío automático",
      description: "Hacienda responde ✅ y tu cliente recibe el correo en < 10 s.",
    },
    {
      icon: "🖌️",
      title: "Plantillas personalizables",
      description: "Logo, colores, banners y dominio propio.",
    },
    {
      icon: "🔄",
      title: "Facturas recurrentes",
      description: "Programa cobros mensuales, trimestrales o anuales.",
    },
    {
      icon: "🗄️",
      title: "Resguardo 5 años",
      description: "XML cifrado en la nube conforme a la norma local.",
    },
    {
      icon: "📊",
      title: "IVA & Renta al día",
      description: "La venta se registra y se refleja al instante en tus declaraciones.",
    },
  ]

  // Efecto para cambiar automáticamente los pasos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [steps.length])

  // Efecto para cambiar automáticamente los testimonios
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  // Efecto para mostrar el banner al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowBanner(window.scrollY > 400)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Efecto para controlar el video
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {
          // Manejar error si el navegador bloquea la reproducción automática
          setIsPlaying(false)
        })
      } else {
        videoRef.current.pause()
      }
    }
  }, [isPlaying])

  // Efectos para animaciones
  useEffect(() => {
    if (featuresInView) {
      featuresControls.start("visible")
    }
    if (stepsInView) {
      stepsControls.start("visible")
    }
    if (testimonialInView) {
      testimonialControls.start("visible")
    }
    if (faqInView) {
      faqControls.start("visible")
    }
  }, [
    featuresInView,
    stepsInView,
    testimonialInView,
    faqInView,
    featuresControls,
    stepsControls,
    testimonialControls,
    faqControls,
  ])

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#1a2f5a] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('/abstract-financial-pattern.png')] bg-repeat opacity-10"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Factura en segundos con Karpentter Lite
              </h1>
              <p className="text-xl md:text-2xl max-w-3xl mb-10">
                Emite, envía y resguarda facturas electrónicas ilimitadas — 100% válidas ante Hacienda — sin
                complicaciones contables.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/que-es-karpentter-lite">
                  <Button
                    size="lg"
                    className="bg-[#0eb8a9] hover:bg-[#0ca396] text-white text-lg font-medium px-8 py-6 h-auto"
                  >
                    Probar ahora gratis
                  </Button>
                </Link>
                <Link href="/condiciones-uso">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white/10 text-lg font-medium px-8 py-6 h-auto"
                  >
                    Ver requisitos legales
                  </Button>
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-[#0eb8a9] rounded-full opacity-50"></div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#0eb8a9] rounded-full opacity-30"></div>
                <div className="bg-white rounded-2xl shadow-2xl p-6 relative z-10">
                  <div className="bg-gray-100 rounded-lg p-4 mb-4">
                    <div className="h-8 bg-[#1a2f5a] rounded-md mb-3 w-3/4"></div>
                    <div className="h-4 bg-gray-300 rounded mb-2 w-full"></div>
                    <div className="h-4 bg-gray-300 rounded mb-2 w-5/6"></div>
                    <div className="h-4 bg-gray-300 rounded w-4/6"></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="h-6 bg-gray-200 rounded w-24 mb-1"></div>
                      <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </div>
                    <div className="h-10 w-24 bg-[#0eb8a9] rounded-md"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50" ref={featuresRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            animate={featuresControls}
            variants={containerVariants}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f5a] mb-4">
              Por qué nuestra facturación es diferente
            </h2>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden"
            animate={featuresControls}
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <div className="flex items-start p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-4xl mr-4">{feature.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#1a2f5a] mb-2">{feature.title}</h3>
                    <p className="text-gray-600">
                      <small>{feature.description}</small>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-10 p-6 bg-[#1a2f5a] text-white rounded-2xl shadow-md">
            <p className="font-medium">
              Compatible con POS, e-commerce y apps móviles gracias a nuestro conector API-Lite.
            </p>
          </div>
        </div>
      </section>

      {/* Cobertura Internacional */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f5a] mb-4">Cobertura Internacional</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Karpentter Lite se adapta a las normativas fiscales de cada país, permitiéndote facturar legalmente donde
              sea que operes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 border-t-4 border-[#1a2f5a]">
              <CardContent className="p-6">
                <div className="flex items-center justify-center h-12 mb-4">
                  <span className="text-2xl">🇨🇷</span>
                </div>
                <h3 className="text-xl font-semibold text-center text-[#1a2f5a] mb-2">Costa Rica</h3>
                <p className="text-gray-600 text-center text-sm">
                  Cumple con la Resolución DGT-R-48-2016 y la Ley #9635 de Fortalecimiento de las Finanzas Públicas.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 border-t-4 border-[#0eb8a9]">
              <CardContent className="p-6">
                <div className="flex items-center justify-center h-12 mb-4">
                  <span className="text-2xl">🇲🇽</span>
                </div>
                <h3 className="text-xl font-semibold text-center text-[#1a2f5a] mb-2">México</h3>
                <p className="text-gray-600 text-center text-sm">
                  Compatible con CFDI 4.0 y la Resolución Miscelánea Fiscal vigente del SAT.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 border-t-4 border-[#1a2f5a]">
              <CardContent className="p-6">
                <div className="flex items-center justify-center h-12 mb-4">
                  <span className="text-2xl">🇨🇴</span>
                </div>
                <h3 className="text-xl font-semibold text-center text-[#1a2f5a] mb-2">Colombia</h3>
                <p className="text-gray-600 text-center text-sm">
                  Alineado con las normativas de la DIAN y el Documento 1988/2023 para facturación electrónica.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 border-t-4 border-[#0eb8a9]">
              <CardContent className="p-6">
                <div className="flex items-center justify-center h-12 mb-4">
                  <span className="text-2xl">🇺🇸</span>
                </div>
                <h3 className="text-xl font-semibold text-center text-[#1a2f5a] mb-2">Estados Unidos</h3>
                <p className="text-gray-600 text-center text-sm">
                  Cumple con IRC § 6011/6012 y Rev. Proc. 2024-17 para facturación digital y reportes fiscales.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-8 text-gray-600">
            <p>También disponible para Panamá, Guatemala, El Salvador, Honduras, Nicaragua y República Dominicana.</p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50" ref={stepsRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            animate={stepsControls}
            variants={containerVariants}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f5a] mb-4">Cómo facturar en 3 pasos</h2>
          </motion.div>
          <div className="relative">
            {/* Línea de progreso */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0"></div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10"
              initial="hidden"
              animate={stepsControls}
              variants={containerVariants}
            >
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`relative ${currentStep === index ? "scale-105" : "scale-100"} transition-all duration-300`}
                >
                  <Card
                    className={`h-full rounded-2xl shadow-md ${currentStep === index ? "border-[#0eb8a9] border-2" : "border-gray-200"}`}
                  >
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 rounded-full bg-[#1a2f5a] text-white flex items-center justify-center text-2xl mx-auto mb-4">
                        {step.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-[#1a2f5a] mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </CardContent>
                  </Card>
                  <div className="hidden md:flex absolute bottom-0 left-0 right-0 justify-center -mb-3">
                    <div
                      className={`w-6 h-6 rounded-full ${currentStep === index ? "bg-[#0eb8a9]" : "bg-gray-300"} flex items-center justify-center text-white`}
                    >
                      {currentStep === index ? <Check size={16} /> : index + 1}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className="flex justify-center mt-8">
            {steps.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full mx-1 ${currentStep === index ? "bg-[#0eb8a9]" : "bg-gray-300"}`}
                onClick={() => setCurrentStep(index)}
                aria-label={`Ir al paso ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mini-Demo Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f5a] mb-4">Mira cómo funciona</h2>
            <p className="text-xl text-gray-600">Facturación rápida, sencilla y 100% legal</p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            {/* Placeholder para el video */}
            <div className="aspect-w-16 aspect-h-9 bg-gray-100">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                muted
                loop
                playsInline
                poster="/electronic-invoicing-software-interface.png"
              >
                <source src="#" type="video/mp4" />
                Tu navegador no soporta videos HTML5.
              </video>
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-white/80 hover:bg-white text-[#1a2f5a] rounded-full p-4 transition-all duration-300"
                  aria-label={isPlaying ? "Pausar video" : "Reproducir video"}
                >
                  {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white p-4">
              <p className="text-sm md:text-base">
                Emisión instantánea, confirmación de Hacienda y envío automático al cliente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50" ref={testimonialRef}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            animate={testimonialControls}
            variants={containerVariants}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f5a] mb-4">Lo que nuestros usuarios dicen</h2>
          </motion.div>
          <motion.div className="relative" initial="hidden" animate={testimonialControls} variants={containerVariants}>
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <Card className="rounded-2xl shadow-md overflow-hidden">
                      <CardContent className="p-8">
                        <div className="flex flex-col items-center text-center">
                          <div className="w-16 h-16 rounded-full bg-[#1a2f5a] mb-6"></div>
                          <p className="text-xl md:text-2xl font-medium text-gray-800 mb-6">"{testimonial.quote}"</p>
                          <div>
                            <p className="font-semibold text-[#1a2f5a]">{testimonial.author}</p>
                            <p className="text-gray-600">{testimonial.position}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full mx-1 ${
                    currentTestimonial === index ? "bg-[#0eb8a9]" : "bg-gray-300"
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                  aria-label={`Ver testimonio ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white" ref={faqRef}>
        <div className="max-w-4xl mx-auto">
          <motion.div className="text-center mb-12" initial="hidden" animate={faqControls} variants={containerVariants}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f5a] mb-4">Preguntas frecuentes</h2>
          </motion.div>
          <motion.div initial="hidden" animate={faqControls} variants={containerVariants}>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <AccordionItem value={`item-${index}`} className="border-b border-gray-200 py-2">
                    <AccordionTrigger className="text-lg font-medium text-[#1a2f5a] hover:text-[#0eb8a9]">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700 pb-4">
                      <div dangerouslySetInnerHTML={{ __html: faq.answer }} />
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Sticky Banner */}
      <div
        className={`fixed bottom-0 left-0 right-0 bg-[#1a2f5a] text-white py-4 px-4 transition-transform duration-300 z-50 ${
          showBanner ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between">
          <div className="mb-4 sm:mb-0 text-center sm:text-left">
            <p className="text-lg font-medium">¿Listo para empezar a facturar?</p>
            <p className="text-sm text-gray-300">Prueba gratis por 14 días, sin tarjeta de crédito</p>
          </div>
          <Link href="/que-es-karpentter-lite">
            <Button size="lg" className="bg-[#0eb8a9] hover:bg-[#0ca396] text-white px-6">
              Empieza gratis <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* CTA Final */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1a2f5a] to-[#0eb8a9] text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Comienza a facturar hoy mismo</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Únete a miles de empresas en Latinoamérica y Estados Unidos que ya optimizaron su facturación con Karpentter
            Lite.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/que-es-karpentter-lite">
              <Button
                size="lg"
                className="bg-white text-[#1a2f5a] hover:bg-white/90 text-lg font-medium px-8 py-6 h-auto"
              >
                Probar gratis 14 días
              </Button>
            </Link>
            <Link href="/precios">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10 text-lg font-medium px-8 py-6 h-auto"
              >
                Ver planes y precios
              </Button>
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/80">
            © 2024 Karpentter Cloud Solutions S.R.L. Todos los derechos reservados.
          </p>
        </div>
      </section>
    </div>
  )
}
