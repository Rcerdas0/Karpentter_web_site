"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useAnimation } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { TrendingUp, Users, Monitor, Shield, UserCheck, Award, Headphones, Box } from "lucide-react"

const featureItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

export default function AboutUsMain() {
  const [isVisible, setIsVisible] = useState(false)
  const [counts, setCounts] = useState({
    clients: 0,
    partners: 0,
    employees: 0,
  })

  const targetCounts = {
    clients: 150,
    partners: 20,
    employees: 32,
  }

  const headerControls = useAnimation()
  const contentControls = useAnimation()
  const statsControls = useAnimation()
  const infoControls = useAnimation()
  const featureControls = useAnimation()

  const { ref: headerRef, inView: headerInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: contentRef, inView: contentInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: infoRef, inView: infoInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: featureRef, inView: featureInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    setIsVisible(true)
    if (headerInView) headerControls.start("visible")
    if (contentInView) contentControls.start("visible")
    if (statsInView) {
      statsControls.start("visible")
      animateCounts()
    }
    if (infoInView) infoControls.start("visible")
    if (featureInView) featureControls.start("visible")
  }, [
    headerInView,
    contentInView,
    statsInView,
    infoInView,
    featureInView,
    headerControls,
    contentControls,
    statsControls,
    infoControls,
    featureControls,
  ])

  const animateCounts = () => {
    const duration = 3000
    const steps = 90
    const interval = duration / steps

    let currentStep = 0

    const timer = setInterval(() => {
      setCounts((prevCounts) => ({
        clients: Math.min(Math.floor((currentStep / steps) * targetCounts.clients), targetCounts.clients),
        partners: Math.min(Math.floor((currentStep / steps) * targetCounts.partners), targetCounts.partners),
        employees: Math.min(Math.floor((currentStep / steps) * targetCounts.employees), targetCounts.employees),
      }))

      currentStep++

      if (currentStep > steps) {
        clearInterval(timer)
      }
    }, interval)
  }

  const headerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  }

  const contentVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.3 } },
  }

  const statsVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const statItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  const infoVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const infoItemVariants = {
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

  const featureVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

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
            ACERCA DE KARPENTTER
          </motion.h1>
          <motion.h2 className="text-3xl font-semibold mb-6" variants={contentVariants}>
            El futuro de la planificación ya está aquí. Conectémonos.
          </motion.h2>
          <motion.div variants={contentVariants}>
            <Link
              href="/contact"
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded inline-block transition duration-300 ease-in-out transform hover:scale-105"
            >
              Crear cuenta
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
        <div className="container mx-auto px-4 text-center">
          <motion.h2 className="text-2xl font-semibold mb-4" variants={contentVariants}>
            Abrazando la disrupción desde 2023
          </motion.h2>
          <motion.p className="max-w-3xl mx-auto" variants={contentVariants}>
            Karpentter es un proveedor líder de software de nube empresarial y contabilidad automatizada que permite a
            las organizaciones de todas las industrias ver, planificar y liderar mejores resultados comerciales sin
            gastos administrativos altos.
          </motion.p>
        </div>
      </motion.section>

      <motion.section
        ref={featureRef}
        className="py-16 bg-gray-100"
        initial="hidden"
        animate={featureControls}
        variants={featureVariants}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Award className="w-12 h-12 text-blue-600" />}
              title="Excelencia Técnica"
              description="Trabajamos con profesionales de una gran preparación académica y amplia experiencia en ingeniería de software garantizando precisión y cumplimiento en todas tus operaciones financieras."
            />
            <FeatureCard
              icon={<Users className="w-12 h-12 text-blue-600" />}
              title="Asesoría Integral"
              description="Ofrecemos asesoría fiscal, legal y laboral de alto nivel, brindando soluciones completas para que tu empresa esté alineada con las normativas vigentes y pueda crecer de manera sostenible."
            />
            <FeatureCard
              icon={<Monitor className="w-12 h-12 text-blue-600" />}
              title="Automatización Contable"
              description="Nuestro sistema contable automatizado te permite monitorear tus finanzas en tiempo real, asegurando la eficiencia en la gestión de cuentas por pagar, cobrar, nóminas entre otros."
            />
            <FeatureCard
              icon={<Shield className="w-12 h-12 text-blue-600" />}
              title="Confianza"
              description="Protegemos tus datos financieros con los más altos estándares de seguridad, garantizando la integridad y confidencialidad de la información en cada transacción."
            />
            <FeatureCard
              icon={<UserCheck className="w-12 h-12 text-blue-600" />}
              title="Acompañamiento integral"
              description="Brindamos acompañamiento personalizado a lo largo de todo el ciclo contable, desde la implementación hasta la optimización de tus procesos financieros."
            />
            <FeatureCard
              icon={<TrendingUp className="w-12 h-12 text-blue-600" />}
              title="Liderazgo"
              description="Nos mueve el gran deseo de ayudarle y colaborarle comprometidos con un propósito común: promover el desarrollo sostenible mediante la generación de electricidad más limpia y menos costosa"
            />
            <FeatureCard
              icon={<Headphones className="w-12 h-12 text-blue-600" />}
              title="Servicio al cliente"
              description="Abarcamos todas sus consultas, preocupaciones y dudas con el debido detalle que éstas ameritan. Nuestra atención al cliente es personalizada y de alto nivel técnico"
            />
            <FeatureCard
              icon={<Box className="w-12 h-12 text-blue-600" />}
              title="Soluciones Adaptadas"
              description="Ofrecemos soluciones contables y fiscales adaptadas a las necesidades de tu empresa, asegurando calidad, eficiencia y cumplimiento normativo en todas las áreas."
            />
          </div>
        </div>
      </motion.section>

      <motion.section
        ref={statsRef}
        className="py-24 bg-blue-900 text-white"
        initial="hidden"
        animate={statsControls}
        variants={statsVariants}
      >
        <div className="container mx-auto px-4">
          <motion.h2 className="text-2xl font-semibold mb-8 text-center" variants={statItemVariants}>
            Alcance global e integraciones potentes, entregadas con un toque personal
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div variants={statItemVariants}>
              <p className="text-4xl font-bold mb-2">{counts.clients}+</p>
              <p>
                Clientes líderes en el mercado, incluidos más de la mitad de las empresas pymes y emprendedores
                independientes
              </p>
            </motion.div>
            <motion.div variants={statItemVariants}>
              <p className="text-4xl font-bold mb-2">{counts.partners}+</p>
              <p>Socios experimentados que priorizan a nuestros clientes mutuos</p>
            </motion.div>
            <motion.div variants={statItemVariants}>
              <p className="text-4xl font-bold mb-2">{counts.employees}+</p>
              <p>Empleados expertos, ubicados estratégicamente de todo el mundo</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        ref={infoRef}
        initial="hidden"
        animate={infoControls}
        variants={infoVariants}
        className="py-12 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.h2 variants={infoItemVariants} className="text-2xl font-semibold mb-8 text-center">
            ¿Qué más te gustaría saber sobre nosotros?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              variants={infoItemVariants}
              className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <Image
                src="/placeholder.svg?height=200&width=400&text=Karpentter+Team"
                alt="Karpentter Team"
                width={400}
                height={200}
                className="mb-4 w-full h-auto object-cover rounded"
              />
              <h3 className="font-semibold mb-2">Conozca a nuestros líderes</h3>
              <p className="text-sm mb-4">
                Nuestro audaz equipo de liderazgo vive y respira nuestros valores todos los días.
              </p>
              <Link href="/equipo" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                Conocer más →
              </Link>
            </motion.div>
            <motion.div
              variants={infoItemVariants}
              className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <Image
                src="/placeholder.svg?height=200&width=400&text=Press+Room"
                alt="Press Room"
                width={400}
                height={200}
                className="mb-4 w-full h-auto object-cover rounded"
              />
              <h3 className="font-semibold mb-2">Visita nuestra sala de prensa</h3>
              <p className="text-sm mb-4">
                Estamos en los titulares ayudando a importantes organizaciones a lograr resultados importantes.
              </p>
              <Link href="/noticias" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                Visitar ahora →
              </Link>
            </motion.div>
            <motion.div
              variants={infoItemVariants}
              className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <Image
                src="/placeholder.svg?height=200&width=400&text=Analytics+Dashboard"
                alt="Analytics Dashboard"
                width={400}
                height={200}
                className="mb-4 w-full h-auto object-cover rounded"
              />
              <h3 className="font-semibold mb-2">No confíe solo en nuestras palabras...</h3>
              <p className="text-sm mb-4">
                Los analistas y expertos de la industria coinciden: el valor de Karpentter es transformador.
              </p>
              <Link href="/testimonios" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                Ver testimonios →
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <section id="contact" className="py-24 bg-blue-900 text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h2 className="text-2xl font-semibold mb-4">Conéctate con nosotros</h2>
            <p className="mb-4">
              ¿No encuentras lo que necesitas? ¿Quieres saber más? Ponte en contacto con nuestro equipo.
            </p>
            <Link href="/contact" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
              Contáctenos
            </Link>
          </div>
          <div className="md:w-1/2">
            <Image
              src="/placeholder.svg?height=350&width=500&text=Contact+Us"
              alt="Contact Us"
              width={500}
              height={350}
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
