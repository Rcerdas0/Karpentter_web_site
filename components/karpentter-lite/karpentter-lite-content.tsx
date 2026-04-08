"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView, useAnimation } from "framer-motion"
import { ChevronRight, ChevronLeft, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

// Floating particles component
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-[#2FB8EC]/20 rounded-full"
          initial={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
            y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
          }}
          animate={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
            y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  )
}

// Glass morphism card component
const GlassCard = ({ children, className = "", ...props }) => {
  return (
    <motion.div
      className={`backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-2xl ${className}`}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Holographic text component
const HolographicText = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#2FB8EC] via-[#0A2C56] to-[#2FB8EC] bg-clip-text text-transparent blur-sm"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        {children}
      </motion.div>
      <div className="relative bg-gradient-to-r from-[#0A2C56] via-[#2FB8EC] to-[#0A2C56] bg-clip-text text-transparent">
        {children}
      </div>
    </motion.div>
  )
}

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

export default function KarpentterLiteContent() {
  const [currentStep, setCurrentStep] = useState(0)
  const [showCta, setShowCta] = useState(false)
  const steps = [
    {
      title: "Conecta tu certificado electrónico",
      description: "Arrastra tu llave criptográfica o e-Firm y empezamos a timbrar en minutos.",
      image: "/digital-certificate-connection.png",
    },
    {
      title: "Deja que la IA trabaje",
      description: "Importación automática desde bancos y GTI/DIAN/SAT – clasificamos todo por ti.",
      image: "/ai-accounting-automation.png",
    },
    {
      title: "Presenta y olvídate",
      description: "Cada mes generamos los borradores de IVA, Renta y libros contables; aprueba y envía.",
      image: "/tax-filing-automation.png",
    },
  ]

  const testimonials = [
    {
      quote: "Emitir facturas y recibir las de mis proveedores ya no me quita ni 10 minutos a la semana.",
      author: "María Soto",
      position: "Diseñadora Freelance (CR)",
    },
    {
      quote: "Con la prórroga automática de IVA y los asientos pre-clasificados pago cero multas.",
      author: "Raúl Pérez",
      position: "Consultor TIC (MX)",
    },
    {
      quote: "Ahora puedo concentrarme en mi negocio en lugar de preocuparme por la contabilidad.",
      author: "Carlos Mendoza",
      position: "Fotógrafo Independiente (CO)",
    },
  ]

  const pricingData = [
    {
      country: "🇨🇷 Costa Rica",
      price: "₡ 20 700 (~US $38)",
      limit: "₡ 25 000 000",
    },
    {
      country: "🇲🇽 México",
      price: "MX$ 320 (~US $19)",
      limit: "MXN equivalente al tramo exento ISR P.F.",
    },
    {
      country: "🇨🇴 Colombia",
      price: "$ 49 000 COP (~US $12)",
      limit: "3 800 UVT",
    },
    {
      country: "🇺🇸 Estados Unidos",
      price: "US $28.5",
      limit: '80 000 USD (Schedule C "Single-Member")',
    },
    {
      country: "🇬🇹 Guatemala",
      price: "Q 148 (~US $19)",
      limit: "Q 150 000",
    },
    {
      country: "🇸🇻 El Salvador",
      price: "US $19",
      limit: "US $60 000",
    },
    {
      country: "🇭🇳 Honduras",
      price: "L 470 (~US $19)",
      limit: "L 1 000 000",
    },
    {
      country: "🇳🇮 Nicaragua",
      price: "C$ 695 (~US $19)",
      limit: "C$ 500 000",
    },
    {
      country: "🇵🇦 Panamá",
      price: "US $19",
      limit: "US $36 000",
    },
    {
      country: "🇧🇷 Brasil",
      price: "R$ 97 (~US $19)",
      limit: "R$ 81 000 (MEI)",
    },
    {
      country: "🇨🇱 Chile",
      price: "$ 18 050 (~US $19)",
      limit: "UF 2 400",
    },
    {
      country: "🇵🇪 Perú",
      price: "S/ 70 (~US $19)",
      limit: "S/ 96 000 (RUS)",
    },
    {
      country: "🇺🇾 Uruguay",
      price: "$ 741 (~US $19)",
      limit: "UI 305 000",
    },
    {
      country: "🇩🇴 República Dominicana",
      price: "RD$ 1 111 (~US $19)",
      limit: "RD$ 7 000 000",
    },
    {
      country: "🇨🇦 Canadá",
      price: "CAD $25.65 (~US $19)",
      limit: "CAD $30 000",
    },
  ]

  const faqItems = [
    {
      question: "¿Puedo emitir facturas a más de un país?",
      answer:
        "Sí, Karpentter Lite admite múltiple moneda y sello; recuerda que sumarás montos al límite anual. Para más información, consulta nuestras <a href='/condiciones-uso' class='text-[#2FB8EC] hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Qué sucede si supero el tope?",
      answer:
        "El sistema te notifica; se añadirá el recargo automático según la tabla anterior o podrás migrar a Karpentter Pro. Consulta los detalles completos en nuestras <a href='/condiciones-uso' class='text-[#2FB8EC] hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Incluye asesoría fiscal?",
      answer:
        "No. QuickTax genera formularios; la revisión final es responsabilidad del usuario o de su contador colegiado. Tarifas de consultoría desde 50 USD/h. Para más información, revisa nuestras <a href='/condiciones-uso' class='text-[#2FB8EC] hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Puedo migrar mis datos a Karpentter Pro más adelante?",
      answer:
        "Sí, ofrecemos una migración completa y sin interrupciones si tu negocio crece y necesitas funcionalidades avanzadas. Consulta los términos en nuestras <a href='/condiciones-uso' class='text-[#2FB8EC] hover:underline'>condiciones de uso</a>.",
    },
    {
      question: "¿Cómo funciona la prueba gratuita de 14 días?",
      answer:
        "Tendrás acceso completo a todas las funcionalidades durante 14 días sin compromiso. No necesitas tarjeta de crédito para comenzar. Revisa los detalles en nuestras <a href='/condiciones-uso' class='text-[#2FB8EC] hover:underline'>condiciones de uso</a>.",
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-[#0A2C56] to-slate-900 relative overflow-hidden">
      <FloatingParticles />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="container mx-auto relative z-10 max-w-6xl">
          <div className="text-center py-12 md:py-20">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <div className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] text-white border-0 rounded-full text-lg">
                ✔️ Solución Completa Automatizada
              </div>
            </motion.div>

            <HolographicText className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Karpentter Lite – La contabilidad inteligente para trabajadores independientes
            </HolographicText>

            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-blue-100 mb-10 max-w-4xl mx-auto"
            >
              Factura sin límites de documentos, automatiza tu mini-contabilidad y genera tus declaraciones de impuestos
              en segundos.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] hover:from-[#0A2C56] hover:to-[#2FB8EC] text-white text-lg font-medium px-8 py-6 h-auto shadow-2xl"
              >
                Empieza gratis 14 días
              </Button>
              <Link href="/precios">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-[#2FB8EC] text-[#2FB8EC] hover:bg-[#2FB8EC] hover:text-white text-lg font-medium px-8 py-6 h-auto backdrop-blur-sm bg-white/10 shadow-2xl"
                >
                  Ver planes y límites anuales
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <HolographicText className="text-3xl md:text-4xl font-bold text-center mb-12">
            ¿Por qué Karpentter Lite?
          </HolographicText>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "✔️",
                title: "Emisión ilimitada de factura electrónica",
                description: "Número de XML/PDF sin restricción*",
              },
              {
                icon: "🤖",
                title: "Clasificación IA Lite",
                description: "Reconoce proveedor, gasto, impuestos y lo contabiliza al vuelo.",
              },
              {
                icon: "📤",
                title: "Envío automático",
                description: "El cliente recibe el PDF + XML + acuse de Hacienda en segundos.",
              },
              {
                icon: "📊",
                title: "Estados financieros 1-click",
                description: "PyG, Balance, Flujo de Caja y Patrimonio listos para tu banco.",
              },
              {
                icon: "🧾",
                title: "Declaraciones autogeneradas",
                description: "D-104, D-101 y sus equivalentes locales – presentación en línea.",
              },
              {
                icon: "⚖️",
                title: "Límites sanos y transparentes",
                description:
                  "Hasta el tramo exento 2025 de cada país (ej. ₡ 25 M CRC). Si creces, el sistema te avisa y solo pagas la diferencia mensual.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <GlassCard className="h-full">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-blue-200 text-sm">{feature.description}</p>
                  </CardContent>
                </GlassCard>
              </motion.div>
            ))}
          </div>
          <p className="text-sm text-blue-300 mt-8 max-w-4xl mx-auto text-center">
            * Aplican topes anuales por monto facturado: cada país hereda el "tramo exento" actualizado por su ley de
            renta. Superado el umbral, se añade una cuota equivalente a una mensualidad local por cada nuevo bloque de
            facturación.
          </p>
        </div>
      </AnimatedSection>

      {/* How it Works Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <HolographicText className="text-3xl md:text-4xl font-bold text-center mb-12">
            Así funciona en 3 pasos
          </HolographicText>

          <div className="relative">
            {/* Steps Navigation */}
            <div className="flex justify-center mb-12">
              <div className="flex items-center">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-center">
                    <button
                      onClick={() => setCurrentStep(index)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-colors duration-300 ${
                        currentStep >= index ? "bg-[#2FB8EC] text-white" : "bg-white/20 text-blue-300"
                      }`}
                    >
                      {index + 1}
                    </button>
                    {index < steps.length - 1 && (
                      <div className="w-16 h-1 bg-white/20 mx-2">
                        <div
                          className="h-full bg-[#2FB8EC] transition-all duration-500"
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
            >
              <GlassCard className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">{steps[currentStep].title}</h3>
                    <p className="text-blue-200 mb-6">{steps[currentStep].description}</p>
                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentStep((prev) => (prev > 0 ? prev - 1 : prev))}
                        disabled={currentStep === 0}
                        className="flex items-center gap-1 border-[#2FB8EC] text-[#2FB8EC] hover:bg-[#2FB8EC] hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" /> Anterior
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev))}
                        disabled={currentStep === steps.length - 1}
                        className="flex items-center gap-1 bg-[#2FB8EC] hover:bg-[#0A2C56]"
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
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <HolographicText className="text-3xl md:text-4xl font-bold text-center mb-12">
            Lo que dicen nuestros usuarios
          </HolographicText>

          <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="p-4">
                    <GlassCard className="overflow-hidden">
                      <CardContent className="p-8">
                        <div className="text-4xl text-[#2FB8EC] mb-6">"</div>
                        <p className="text-xl text-blue-100 mb-6 italic">{testimonial.quote}</p>
                        <div className="flex flex-col">
                          <span className="font-bold text-white">{testimonial.author}</span>
                          <span className="text-blue-300">{testimonial.position}</span>
                        </div>
                      </CardContent>
                    </GlassCard>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-4">
              <CarouselPrevious className="relative static transform-none translate-x-0 translate-y-0 data-[state=disabled]:opacity-50 border-[#2FB8EC] text-[#2FB8EC] hover:bg-[#2FB8EC] hover:text-white" />
              <CarouselNext className="relative static transform-none translate-x-0 translate-y-0 data-[state=disabled]:opacity-50 border-[#2FB8EC] text-[#2FB8EC] hover:bg-[#2FB8EC] hover:text-white" />
            </div>
          </Carousel>
        </div>
      </AnimatedSection>

      {/* Pricing Table Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <HolographicText className="text-3xl md:text-4xl font-bold text-center mb-4">
            Tabla de Precios
          </HolographicText>
          <p className="text-center text-blue-200 mb-12 max-w-3xl mx-auto">
            Precios transparentes adaptados a cada país, con límites anuales de facturación basados en los tramos
            exentos locales.
          </p>

          <GlassCard className="overflow-hidden">
            <Table>
              <TableHeader className="bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56]">
                <TableRow>
                  <TableHead className="text-white font-medium">País</TableHead>
                  <TableHead className="text-white font-medium">Mensualidad (impuestos no incluidos)</TableHead>
                  <TableHead className="text-white font-medium">Límite anual de facturación*</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pricingData.map((row, index) => (
                  <TableRow
                    key={index}
                    className="hover:bg-white/10 transition-colors duration-200 cursor-pointer border-white/10"
                  >
                    <TableCell className="font-medium text-white">{row.country}</TableCell>
                    <TableCell className="text-blue-200">{row.price}</TableCell>
                    <TableCell className="text-blue-200">{row.limit}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GlassCard>

          <div className="mt-6 text-sm text-blue-300 text-center">
            <p>Tramos referenciales 2025; se actualizan cada 1.º de enero según ley local.</p>
            <p>Recargo: al rebasar el tramo, se suma una mensualidad extra por cada bloque adicional equivalente.</p>
            <p className="mt-2">
              Para más detalles sobre precios y condiciones, consulta nuestras{" "}
              <Link href="/condiciones-uso" className="text-[#2FB8EC] hover:underline">
                condiciones de uso
              </Link>
              .
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link href="/precios">
              <Button className="bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] hover:from-[#0A2C56] hover:to-[#2FB8EC] shadow-2xl">
                Ver todos los planes detallados
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="container mx-auto max-w-3xl">
          <HolographicText className="text-3xl md:text-4xl font-bold text-center mb-12">
            Preguntas Frecuentes
          </HolographicText>

          <GlassCard className="p-8">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-white/20">
                  <AccordionTrigger className="text-lg font-medium text-white hover:no-underline py-4 hover:text-[#2FB8EC]">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-blue-200 pb-4">
                    <div dangerouslySetInnerHTML={{ __html: item.answer }} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </GlassCard>
        </div>
      </AnimatedSection>

      {/* Sticky CTA */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: showCta ? 0 : 100, opacity: showCta ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC] shadow-lg border-t border-white/20 p-4 z-50 backdrop-blur-lg"
      >
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">¿Listo para simplificar tu contabilidad?</h3>
            <p className="text-blue-100">Prueba Karpentter Lite gratis durante 14 días</p>
          </div>
          <Button size="lg" className="bg-white text-[#0A2C56] hover:bg-blue-100 px-8 shadow-2xl">
            Comenzar ahora
          </Button>
        </div>
      </motion.div>
      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: showCta ? 1 : 0,
          scale: showCta ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronUp className="w-6 h-6" />
      </motion.button>
    </div>
  )
}
