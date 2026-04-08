"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useMobile } from "@/hooks/use-mobile"

export default function ResponsabilidadSocialContent() {
  const isMobile = useMobile()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Responsabilidad Social Corporativa"
            width={1920}
            height={1080}
            className="object-cover w-full h-full"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative container mx-auto h-full flex flex-col justify-center items-center text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          >
            Responsabilidad Social
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl max-w-3xl"
          >
            Comprometidos con el desarrollo sostenible y el bienestar de nuestras comunidades
          </motion.p>
        </div>
      </section>

      {/* Estadísticas de Impacto */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            Nuestro Impacto
          </motion.h2>
          <motion.div
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { number: "12+", label: "Proyectos Sociales", icon: "🌱" },
              { number: "1,500+", label: "Beneficiarios Directos", icon: "👥" },
              { number: "3,200+", label: "Horas de Voluntariado", icon: "⏱️" },
              { number: "$250K+", label: "Inversión Social", icon: "💰" },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeIn} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Nuestras Iniciativas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold text-center mb-8"
          >
            Nuestras Iniciativas
          </motion.h2>
          <motion.p
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-12 text-gray-600"
          >
            Trabajamos en diferentes áreas para maximizar nuestro impacto positivo en la sociedad y el medio ambiente
          </motion.p>

          <Tabs defaultValue="ambiental" className="w-full max-w-4xl mx-auto">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="ambiental">Ambiental</TabsTrigger>
              <TabsTrigger value="social">Social</TabsTrigger>
              <TabsTrigger value="economico">Desarrollo Económico</TabsTrigger>
              <TabsTrigger value="educacion">Educación</TabsTrigger>
            </TabsList>
            <TabsContent value="ambiental">
              <motion.div
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {[
                  {
                    title: "Reforestación",
                    description:
                      "Programa de reforestación en áreas afectadas por la deforestación, con más de 5,000 árboles plantados hasta la fecha.",
                    image: "/placeholder.svg?height=400&width=600",
                  },
                  {
                    title: "Reducción de Huella de Carbono",
                    description:
                      "Iniciativas para reducir nuestra huella de carbono corporativa y compensar nuestras emisiones inevitables.",
                    image: "/placeholder.svg?height=400&width=600",
                  },
                ].map((item, index) => (
                  <motion.div key={index} variants={fadeIn} className="bg-white rounded-lg overflow-hidden shadow-md">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
            <TabsContent value="social">
              <motion.div
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {[
                  {
                    title: "Apoyo a Comunidades Vulnerables",
                    description:
                      "Programas de asistencia a comunidades en situación de vulnerabilidad, proporcionando recursos y apoyo.",
                    image: "/placeholder.svg?height=400&width=600",
                  },
                  {
                    title: "Voluntariado Corporativo",
                    description:
                      "Nuestros colaboradores dedican tiempo y habilidades para apoyar causas sociales importantes.",
                    image: "/placeholder.svg?height=400&width=600",
                  },
                ].map((item, index) => (
                  <motion.div key={index} variants={fadeIn} className="bg-white rounded-lg overflow-hidden shadow-md">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
            <TabsContent value="economico">
              <motion.div
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {[
                  {
                    title: "Apoyo a Emprendedores Locales",
                    description:
                      "Programas de mentoría y financiamiento para emprendedores locales que buscan desarrollar negocios sostenibles.",
                    image: "/placeholder.svg?height=400&width=600",
                  },
                  {
                    title: "Desarrollo de Proveedores",
                    description:
                      "Trabajamos con proveedores locales para fortalecer la economía de las comunidades donde operamos.",
                    image: "/placeholder.svg?height=400&width=600",
                  },
                ].map((item, index) => (
                  <motion.div key={index} variants={fadeIn} className="bg-white rounded-lg overflow-hidden shadow-md">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
            <TabsContent value="educacion">
              <motion.div
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {[
                  {
                    title: "Becas Educativas",
                    description:
                      "Programa de becas para estudiantes destacados con recursos limitados, apoyando su desarrollo académico y profesional.",
                    image: "/placeholder.svg?height=400&width=600",
                  },
                  {
                    title: "Formación Tecnológica",
                    description:
                      "Talleres y cursos gratuitos de tecnología para jóvenes, preparándolos para los trabajos del futuro.",
                    image: "/placeholder.svg?height=400&width=600",
                  },
                ].map((item, index) => (
                  <motion.div key={index} variants={fadeIn} className="bg-white rounded-lg overflow-hidden shadow-md">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            Testimonios
          </motion.h2>
          <motion.div
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                quote:
                  "El programa de becas de Karpentter cambió mi vida. Ahora tengo una carrera en tecnología y puedo apoyar a mi familia.",
                author: "María González",
                role: "Beneficiaria del Programa de Becas",
              },
              {
                quote:
                  "Como voluntario en los proyectos de reforestación, he visto de primera mano el impacto positivo que estamos generando en el medio ambiente.",
                author: "Carlos Rodríguez",
                role: "Colaborador de Karpentter",
              },
              {
                quote:
                  "La mentoría que recibí a través del programa de emprendimiento me dio las herramientas para hacer crecer mi negocio de manera sostenible.",
                author: "Ana Martínez",
                role: "Emprendedora Local",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="bg-white p-6 rounded-lg shadow-md flex flex-col h-full"
              >
                <div className="flex-1">
                  <p className="italic text-gray-600 mb-4">"{testimonial.quote}"</p>
                </div>
                <div>
                  <p className="font-bold">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Informe de Sostenibilidad */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-blue-900 text-white rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Informe de Sostenibilidad</h2>
              <p className="max-w-xl">
                Descarga nuestro informe anual de sostenibilidad para conocer en detalle nuestras iniciativas,
                resultados y compromisos futuros en materia de responsabilidad social corporativa.
              </p>
            </div>
            <button className="bg-white text-blue-900 hover:bg-blue-100 transition-colors px-6 py-3 rounded-md font-medium">
              Descargar Informe
            </button>
          </div>
        </div>
      </section>

      {/* Alianzas */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold text-center mb-8"
          >
            Nuestras Alianzas
          </motion.h2>
          <motion.p
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-12 text-gray-600"
          >
            Colaboramos con organizaciones líderes para maximizar nuestro impacto positivo
          </motion.p>
          <motion.div
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center h-24"
              >
                <Image
                  src={`/placeholder.svg?height=80&width=160&text=Partner ${index + 1}`}
                  alt={`Partner ${index + 1}`}
                  width={160}
                  height={80}
                  className="max-h-16 w-auto"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Únete a Nuestros Esfuerzos
          </motion.h2>
          <motion.p
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeIn}
            className="max-w-2xl mx-auto mb-8 text-lg"
          >
            Juntos podemos crear un impacto positivo y duradero en nuestras comunidades y el medio ambiente
          </motion.p>
          <motion.div
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeIn}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-white text-blue-900 hover:bg-blue-50 transition-colors px-6 py-3 rounded-md font-medium">
              Colaborar con Nosotros
            </button>
            <button className="bg-transparent border border-white hover:bg-white/10 transition-colors px-6 py-3 rounded-md font-medium">
              Conocer Más
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
