"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useAnimation } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Award, Users, Calendar, Landmark, Target, TrendingUp } from "lucide-react"
import { traducciones } from "@/utils/translations"

// Variantes para animaciones
const headerVariants = {
  hidden: { opacity: 0, y: -50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
}

const contentVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.3 } },
}

const timelineVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const timelineItemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
}

const featureVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const featureItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
}

// Eventos históricos de la empresa
const historicalEvents = [
  {
    year: "2023",
    title: "Fundación de Karpentter Cloud Solutions",
    description:
      "Karpentter Cloud Solutions fue fundada con la visión de transformar la contabilidad empresarial mediante soluciones en la nube innovadoras y accesibles.",
    icon: <Calendar className="w-12 h-12 text-blue-600" />,
  },
  {
    year: "2023",
    title: "Lanzamiento de la primera plataforma",
    description:
      "Lanzamos nuestra primera plataforma de contabilidad en la nube, diseñada específicamente para emprendedores y pequeñas empresas en Costa Rica.",
    icon: <Landmark className="w-12 h-12 text-blue-600" />,
  },
  {
    year: "2024",
    title: "Expansión de servicios",
    description:
      "Ampliamos nuestra oferta de servicios para incluir asesoría fiscal, legal y laboral, proporcionando soluciones integrales para nuestros clientes.",
    icon: <Target className="w-12 h-12 text-blue-600" />,
  },
  {
    year: "2024",
    title: "Crecimiento del equipo",
    description:
      "Nuestro equipo creció a más de 30 profesionales especializados en contabilidad, finanzas, tecnología y atención al cliente.",
    icon: <Users className="w-12 h-12 text-blue-600" />,
  },
]

// Valores de la empresa
const companyValues = [
  {
    title: "Excelencia",
    description:
      "Nos esforzamos por la excelencia en todo lo que hacemos, desde el desarrollo de software hasta la atención al cliente.",
    icon: <Award className="w-12 h-12 text-blue-600" />,
  },
  {
    title: "Innovación",
    description:
      "Constantemente buscamos nuevas formas de mejorar nuestros servicios y ofrecer soluciones más eficientes y efectivas.",
    icon: <TrendingUp className="w-12 h-12 text-blue-600" />,
  },
  {
    title: "Integridad",
    description:
      "Actuamos con honestidad y transparencia en todas nuestras interacciones con clientes, socios y empleados.",
    icon: <Landmark className="w-12 h-12 text-blue-600" />,
  },
  {
    title: "Colaboración",
    description: "Creemos en el poder del trabajo en equipo y la colaboración para lograr resultados excepcionales.",
    icon: <Users className="w-12 h-12 text-blue-600" />,
  },
]

export default function HistoryComponent() {
  const [idioma, setIdioma] = useState("es")
  const t = traducciones[idioma]

  // Controles de animación
  const headerControls = useAnimation()
  const contentControls = useAnimation()
  const timelineControls = useAnimation()
  const valuesControls = useAnimation()

  // Referencias para detectar cuando los elementos están en vista
  const { ref: headerRef, inView: headerInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: contentRef, inView: contentInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: timelineRef, inView: timelineInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: valuesRef, inView: valuesInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  // Iniciar animaciones cuando los elementos están en vista
  useEffect(() => {
    if (headerInView) headerControls.start("visible")
    if (contentInView) contentControls.start("visible")
    if (timelineInView) timelineControls.start("visible")
    if (valuesInView) valuesControls.start("visible")
  }, [
    headerInView,
    contentInView,
    timelineInView,
    valuesInView,
    headerControls,
    contentControls,
    timelineControls,
    valuesControls,
  ])

  return (
    <div className="flex flex-col min-h-screen">
      <motion.header
        ref={headerRef}
        className="w-full bg-gradient-to-r from-blue-900 to-blue-700 text-white py-28"
        initial="hidden"
        animate={headerControls}
        variants={headerVariants}
      >
        <div className="container mx-auto px-4">
          <motion.h1 className="text-4xl font-bold mb-4" variants={contentVariants}>
            NUESTRA HISTORIA
          </motion.h1>
          <motion.h2 className="text-3xl font-semibold mb-6" variants={contentVariants}>
            Un viaje de innovación y crecimiento
          </motion.h2>
          <motion.div variants={contentVariants}>
            <Link
              href="/contact"
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded inline-block transition duration-300 ease-in-out transform hover:scale-105"
            >
              Contáctenos
            </Link>
          </motion.div>
        </div>
      </motion.header>

      <motion.section
        ref={contentRef}
        className="py-24 bg-white"
        initial="hidden"
        animate={contentControls}
        variants={contentVariants}
      >
        <div className="container mx-auto px-4">
          <motion.h2 className="text-3xl font-semibold mb-8 text-center" variants={contentVariants}>
            Nuestra Trayectoria
          </motion.h2>
          <motion.div className="max-w-4xl mx-auto text-center" variants={contentVariants}>
            <p className="mb-6">
              Desde nuestra fundación en 2023, Karpentter Cloud Solutions ha estado comprometida con la transformación
              digital de la contabilidad y la gestión empresarial en Costa Rica y la región.
            </p>
            <p>
              Nacimos con la visión de hacer que la contabilidad sea accesible, eficiente y sin complicaciones para
              empresas de todos los tamaños, desde emprendedores hasta grandes corporaciones. Nuestra misión es
              proporcionar soluciones tecnológicas innovadoras que permitan a nuestros clientes enfocarse en hacer
              crecer sus negocios mientras nosotros nos encargamos de sus necesidades contables y financieras.
            </p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        ref={timelineRef}
        className="py-16 bg-gray-100"
        initial="hidden"
        animate={timelineControls}
        variants={timelineVariants}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold mb-12 text-center">Línea de Tiempo</h2>
          <div className="relative">
            {/* Línea vertical */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>

            <div className="space-y-24">
              {historicalEvents.map((event, index) => (
                <motion.div
                  key={index}
                  variants={timelineItemVariants}
                  className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-12 text-right" : "pl-12 text-left"}`}>
                    <h3 className="text-2xl font-bold text-blue-800">{event.year}</h3>
                    <h4 className="text-xl font-semibold mb-2">{event.title}</h4>
                    <p className="text-gray-600">{event.description}</p>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 bg-white rounded-full p-2 border-4 border-blue-500">
                    {event.icon}
                  </div>

                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        ref={valuesRef}
        className="py-24 bg-white"
        initial="hidden"
        animate={valuesControls}
        variants={featureVariants}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold mb-12 text-center">Nuestros Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <FeatureCard key={index} icon={value.icon} title={value.title} description={value.description} />
            ))}
          </div>
        </div>
      </motion.section>

      <section className="py-24 bg-blue-900 text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h2 className="text-2xl font-semibold mb-4">El Futuro de Karpentter</h2>
            <p className="mb-4">
              Mirando hacia el futuro, seguimos comprometidos con la innovación y la excelencia en todo lo que hacemos.
              Continuaremos expandiendo nuestras soluciones y servicios para satisfacer las necesidades cambiantes de
              nuestros clientes y el mercado.
            </p>
            <p className="mb-6">
              Nuestro objetivo es convertirnos en el proveedor líder de soluciones contables y financieras en la nube en
              toda América Latina, manteniendo siempre nuestro enfoque en la calidad, la seguridad y la satisfacción del
              cliente.
            </p>
            <Link href="/contact" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
              Únete a Nuestro Viaje
            </Link>
          </div>
          <div className="md:w-1/2">
            <Image
              src="/Img/Factura_Electronica.jpg"
              alt="El futuro de Karpentter"
              width={2560}
              height={350}
              quality={100}
              className="rounded-lg"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      variants={featureItemVariants}
      className="bg-white p-6 rounded-lg shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
    >
      <div className="flex items-center mb-4">
        {icon}
        <h3 className="text-xl font-semibold ml-4">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  )
}
