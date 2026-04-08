"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView, useAnimation } from "framer-motion"
import { ChevronRight, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

// Componente de animación para secciones
const AnimatedSection = ({ children, className = "" }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [isInView, controls])

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export default function KarpentterFeMainContent() {
  const [currentStep, setCurrentStep] = useState(0)
  const [showCta, setShowCta] = useState(false)
  const steps = [
    {
      title: "Conecta tu certificado electrónico",
      description: "Arrastra tu llave criptográfica o e-Firm y empezamos a facturar en minutos.",
      image: "/digital-certificate-connection.png",
    },
    {
      title: "Personaliza tus facturas",
      description: "Diseña facturas con tu logo, colores corporativos y campos personalizados.",
      image: "/ai-accounting-automation.png",
    },
    {
      title: "Automatiza y envía",
      description: "Programa envíos automáticos y mantén el control total de tus documentos.",
      image: "/tax-filing-automation.png",
    },
  ]

  const testimonials = [
    {
      quote: "Karpentter Fe me permite facturar profesionalmente sin complicaciones técnicas.",
      author: "Ana García",
      position: "Consultora Independiente (CR)",
    },
    {
      quote: "La personalización total de facturas me ayuda a mantener mi imagen corporativa.",
      author: "Carlos Mendoza",
      position: "Diseñador Freelance (MX)",
    },
    {
      quote: "Perfecto para mi negocio pequeño. Simple, efectivo y económico.",
      author: "María Rodríguez",
      position: "Contadora Independiente (CO)",
    },
  ]

  const pricingData = [
    {
      country: "🇨🇷 Costa Rica",
      price: "₡ 15 500 (~US $28)",
      limit: "Facturación ilimitada*",
    },
    {
      country: "🇲🇽 México",
      price: "MX$ 240 (~US $14)",
      limit: "Documentos ilimitados",
    },
    {
      country: "🇨🇴 Colombia",
      price: "$ 35 000 COP (~US $9)",
      limit: "Facturas sin restricción",
    },
    {
      country: "🇺🇸 EE. UU.",
      price: "US $21",
      limit: "Documentos ilimitados",
    },
  ]

  const faqItems = [
    {
      question: "¿Qué diferencia hay entre Karpentter Fe y Karpentter Lite?",
      answer:
        "Karpentter Fe está especializado únicamente en facturación electrónica, mientras que Karpentter Lite incluye contabilidad completa. Fe es perfecto para quienes solo necesitan facturar. Para más información, consulta nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Puedo personalizar completamente mis facturas?",
      answer:
        "Sí, Karpentter Fe permite personalización total: logos, colores corporativos, campos adicionales y diseño. Mantén tu imagen profesional en cada documento. Revisa los detalles en nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Funciona en todos los países de América?",
      answer:
        "Sí, Karpentter Fe cumple con las normativas de facturación electrónica de todos los países americanos, con certificaciones oficiales y actualizaciones automáticas. Consulta la cobertura específica en nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Incluye soporte técnico?",
      answer:
        "Sí, incluye soporte técnico especializado para configuración, personalización y resolución de dudas sobre facturación electrónica. Para más detalles, revisa nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Cómo funciona la prueba gratuita?",
      answer:
        "Tendrás acceso completo a Karpentter Fe durante 14 días sin compromiso. Configura, personaliza y factura sin restricciones. No necesitas tarjeta de crédito para comenzar. Revisa los términos en nuestras <a href='/condiciones-uso' class='text-blue-600 hover:underline'>condiciones de uso</a>.",
    },
  ]

  // Efecto para mostrar el CTA flotante al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight

      // Mostrar el CTA cuando el usuario haya scrolleado más del 30% de la página
      if (scrollPosition > windowHeight * 0.3) {
        setShowCta(true)
      } else {
        setShowCta(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Efecto para hacer scroll al inicio cuando se carga la página
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2C56] to-[#2FB8EC] opacity-90 z-0"></div>
        <Image
          src="/abstract-financial-pattern.png"
          alt="Background Pattern"
          fill
          className="object-cover mix-blend-overlay opacity-20 z-0"
          priority
        />
        <div className="container mx-auto relative z-10 max-w-6xl">
          <div className="text-center py-12 md:py-20">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-shadow"
            >
              Karpentter Fe – Facturación electrónica especializada para profesionales independientes
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-white/90 mb-10 max-w-4xl mx-auto"
            >
              La solución más simple y económica para emitir facturas electrónicas certificadas en toda América. Solo
              facturación, máxima personalización.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                className="bg-white text-[#0A2C56] hover:bg-white/90 text-lg font-medium px-8 py-6 h-auto"
              >
                Prueba gratis 14 días
              </Button>
              <Link href="/precios">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white/10 text-lg font-medium px-8 py-6 h-auto"
                >
                  Ver precios por país
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0A2C56] mb-12">¿Por qué Karpentter Fe?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "📄",
                title: "Solo facturación electrónica",
                description: "Especializado únicamente en emisión de documentos electrónicos certificados.",
              },
              {
                icon: "👤",
                title: "1 usuario incluido",
                description: "Perfecto para profesionales independientes que trabajan solos.",
              },
              {
                icon: "🌎",
                title: "Cobertura América completa",
                description: "Cumple normativas de todos los países americanos con certificaciones oficiales.",
              },
              {
                icon: "🎨",
                title: "Personalización total",
                description: "Diseña facturas con tu logo, colores corporativos y campos personalizados.",
              },
              {
                icon: "⚡",
                title: "Automatización inteligente",
                description: "Programa envíos automáticos y recordatorios de pago.",
              },
              {
                icon: "💰",
                title: "Económico y simple",
                description: "La solución más económica del mercado sin sacrificar funcionalidad.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-[#0A2C56] mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* How it Works Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0A2C56] mb-12">Así funciona en 3 pasos</h2>

          <div className="relative">
            {/* Steps Navigation */}
            <div className="flex justify-center mb-12">
              <div className="flex items-center">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-center">
                    <button
                      onClick={() => setCurrentStep(index)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-colors duration-300 ${
                        currentStep >= index ? "bg-[#0A2C56] text-white" : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {index + 1}
                    </button>
                    {index < steps.length - 1 && (
                      <div className="w-16 h-1 bg-gray-200 mx-2">
                        <div
                          className="h-full bg-[#0A2C56] transition-all duration-500"
                          style={{ width: currentStep > index ? "100%" : "0%" }}
                        ></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 rounded-2xl p-8 shadow-md"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-[#0A2C56] mb-4">{steps[currentStep].title}</h3>
                  <p className="text-gray-700 mb-6">{steps[currentStep].description}</p>
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentStep((prev) => (prev > 0 ? prev - 1 : prev))}
                      disabled={currentStep === 0}
                      className="flex items-center gap-1"
                    >
                      <ChevronLeft className="h-4 w-4" /> Anterior
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev))}
                      disabled={currentStep === steps.length - 1}
                      className="flex items-center gap-1 bg-[#0A2C56] hover:bg-[#2FB8EC]"
                    >
                      Siguiente <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src={steps[currentStep].image || "/placeholder.svg"}
                      alt={steps[currentStep].title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0A2C56] mb-12">
            Lo que dicen nuestros usuarios
          </h2>

          <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="p-4">
                    <Card className="rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                      <CardContent className="p-8">
                        <div className="text-4xl text-[#0A2C56] mb-6">"</div>
                        <p className="text-xl text-gray-700 mb-6 italic">{testimonial.quote}</p>
                        <div className="flex flex-col">
                          <span className="font-bold text-[#0A2C56]">{testimonial.author}</span>
                          <span className="text-gray-500">{testimonial.position}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-4">
              <CarouselPrevious className="relative static transform-none translate-x-0 translate-y-0 data-[state=disabled]:opacity-50" />
              <CarouselNext className="relative static transform-none translate-x-0 translate-y-0 data-[state=disabled]:opacity-50" />
            </div>
          </Carousel>
        </div>
      </AnimatedSection>

      {/* Pricing Table Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0A2C56] mb-4">Precios por País</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Precios transparentes y económicos para profesionales independientes en toda América.
          </p>

          <div className="overflow-x-auto rounded-2xl shadow-md">
            <Table>
              <TableHeader className="bg-[#0A2C56]">
                <TableRow>
                  <TableHead className="text-white font-medium">País</TableHead>
                  <TableHead className="text-white font-medium">Precio mensual</TableHead>
                  <TableHead className="text-white font-medium">Documentos</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pricingData.map((row, index) => (
                  <TableRow key={index} className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer">
                    <TableCell className="font-medium">{row.country}</TableCell>
                    <TableCell>{row.price}</TableCell>
                    <TableCell>{row.limit}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-6 text-sm text-gray-500 text-center">
            <p>* Sin límites en cantidad de documentos emitidos</p>
            <p className="mt-2">
              Para más detalles sobre precios y condiciones, consulta nuestras{" "}
              <Link href="/condiciones-uso" className="text-blue-600 hover:underline">
                condiciones de uso
              </Link>
              .
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link href="/precios">
              <Button className="bg-[#0A2C56] hover:bg-[#2FB8EC]">Ver todos los planes detallados</Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0A2C56] mb-12">Preguntas Frecuentes</h2>

          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                <AccordionTrigger className="text-lg font-medium text-[#0A2C56] hover:no-underline py-4">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pb-4">
                  <div dangerouslySetInnerHTML={{ __html: item.answer }} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </AnimatedSection>

      {/* Sticky CTA */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: showCta ? 0 : 100, opacity: showCta ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-4 z-50"
      >
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#0A2C56]">¿Listo para simplificar tu facturación?</h3>
            <p className="text-gray-600">Prueba Karpentter Fe gratis durante 14 días</p>
          </div>
          <Button size="lg" className="bg-[#0A2C56] hover:bg-[#2FB8EC] text-white px-8">
            Comenzar ahora
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
