"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PieChart, TrendingUp, Package, Users } from "lucide-react"
import { traducciones } from "@/utils/translations"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useRouter } from "next/navigation"

const empresas = [
  { nombre: "Avolta", logo: "/Img/AVOLTA_Logo-JPG-peq.png" },
  { nombre: "Cageo", logo: "/Img/Cageo.jpg - copia.png" },
  { nombre: "Salvagua", logo: "/Img/Acualogica.png" },
]

const EnlaceNav = ({ href, children }) => (
  <Link href={href || "#"} className="hover:underline underline-offset-4">
    {children}
  </Link>
)

// Mapa de iconos para usar con los aspectos de negocio
const iconMap = {
  PieChart: PieChart,
  TrendingUp: TrendingUp,
  Package: Package,
  Users: Users,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const titleVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

export default function IndexComponent() {
  const [idioma, setIdioma] = useState("es")
  const [carouselItems, setCarouselItems] = useState([...empresas, ...empresas, ...empresas])
  const [palabraActual1, setPalabraActual1] = useState("automatizada")
  const [palabraActual2, setPalabraActual2] = useState("negocio")
  const carouselRef = useRef(null)
  const t = traducciones[idioma] || traducciones.es // Fallback a español si el idioma no existe
  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const router = useRouter()

  const palabras1 = [
    "automatizada",
    "sin errores",
    "rápida",
    "exacta",
    "a tiempo",
    "instantánea",
    "eficiente",
    "confiable",
  ]
  const palabras2 = ["negocio", "pyme", "emprendimiento", "sueño"]

  // Force scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current && carouselRef.current.children.length > 0) {
        const firstItem = carouselRef.current.children[0]
        if (firstItem) {
          const itemWidth = firstItem.offsetWidth
          carouselRef.current.style.transition = "transform 0.5s ease-in-out"
          carouselRef.current.style.transform = `translateX(-${itemWidth}px)`

          setTimeout(() => {
            if (carouselRef.current) {
              carouselRef.current.style.transition = "none"
              carouselRef.current.style.transform = "translateX(0)"
              carouselRef.current.appendChild(firstItem)
            }
          }, 500)
        }
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval1 = setInterval(() => {
      setPalabraActual1((prevPalabra) => {
        const index = palabras1.indexOf(prevPalabra)
        return palabras1[(index + 1) % palabras1.length]
      })
    }, 2000)

    const interval2 = setInterval(() => {
      setPalabraActual2((prevPalabra) => {
        const index = palabras2.indexOf(prevPalabra)
        return palabras2[(index + 1) % palabras2.length]
      })
    }, 10000)

    return () => {
      clearInterval(interval1)
      clearInterval(interval2)
    }
  }, [])

  return (
    <div className="flex flex-col">
      <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden">
        {/* Background animated elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tighter leading-tight px-4 sm:px-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Contabilidad{" "}
                <motion.span
                  key={palabraActual1}
                  className="text-green-500 inline-block min-w-[100px] sm:min-w-[120px]"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {palabraActual1}
                </motion.span>{" "}
                y sin
                <br className="hidden sm:block" /> complicaciones para su{" "}
                <motion.span
                  key={palabraActual2}
                  className="text-blue-500 inline-block min-w-[120px] sm:min-w-[140px]"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {palabraActual2}
                </motion.span>
              </motion.h1>

              <motion.p
                className="max-w-[700px] mx-auto text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed px-4 sm:px-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {t.hero?.descripcion ||
                  "Miles de emprendedores, PYMES y grandes empresas de la región utilizan nuestros productos para gestionar su negocio."}
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Button className="bg-blue-900 hover:bg-blue-800 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base px-6 py-3 w-full sm:w-auto">
                  {t.hero?.cta || "Crear cuenta"}
                </Button>
                <Button
                  variant="outline"
                  className="border-blue-900 text-blue-900 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 text-sm sm:text-base px-6 py-3 w-full sm:w-auto"
                >
                  {t.hero?.ctaSecundario || "Hable con un representante ahora"}
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            >
              {/* Decorative elements around image */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-500/20 rounded-full animate-bounce delay-300"></div>
              <div className="absolute -top-2 -right-6 w-6 h-6 bg-purple-500/20 rounded-full animate-bounce delay-700"></div>
              <div className="absolute -bottom-4 left-1/4 w-4 h-4 bg-cyan-500/20 rounded-full animate-bounce delay-1000"></div>

              {/* Main image container with enhanced styling */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 transform group-hover:scale-105"></div>
                <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-2xl border border-white/50">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pexels-photo-618613-BwDnCjQk4fLDQ0Hp72Zud4fW5FTjnf.webp"
                    alt="Professional businessman using Karpentter accounting solutions"
                    width={1200}
                    height={600}
                    className="rounded-xl object-cover w-full aspect-[2/1] transform group-hover:scale-[1.02] transition-transform duration-700"
                    quality={100}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
                    priority
                  />

                  {/* Floating info cards */}
                  <motion.div
                    className="absolute top-4 left-2 sm:top-8 sm:left-8 bg-white/90 backdrop-blur-sm rounded-lg p-2 sm:p-4 shadow-lg border border-white/50"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs sm:text-sm font-medium text-gray-800">Facturación Automática</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute bottom-4 right-2 sm:bottom-8 sm:right-8 bg-white/90 backdrop-blur-sm rounded-lg p-2 sm:p-4 shadow-lg border border-white/50"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 1.4 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-xs sm:text-sm font-medium text-gray-800">Reportes en Tiempo Real</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute top-1/2 left-1 sm:top-1/2 sm:left-4 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-lg p-2 sm:p-3 shadow-lg border border-white/50"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.6 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full animate-pulse"></div>
                      <span className="text-xs sm:text-sm font-medium text-gray-800">100% Seguro</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated grid pattern */}
        {/* Advanced Animated grid pattern */}
        <div className="absolute inset-0 opacity-5 overflow-hidden">
          <div
            className="absolute inset-0 animate-pulse"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.5) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
              animation: "gridFloat 20s linear infinite, gridPulse 4s ease-in-out infinite alternate",
            }}
          ></div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(139, 92, 246, 0.3) 1px, transparent 0)`,
              backgroundSize: "60px 60px",
              animation: "gridFloat 25s linear infinite reverse, gridScale 6s ease-in-out infinite alternate-reverse",
            }}
          ></div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(6, 182, 212, 0.4) 1px, transparent 0)`,
              backgroundSize: "80px 80px",
              animation: "gridRotate 30s linear infinite, gridPulse 8s ease-in-out infinite",
            }}
          ></div>
        </div>

        <style jsx>{`
          @keyframes gridFloat {
            0% { 
              transform: translateX(0) translateY(0) scale(1); 
              opacity: 0.3;
            }
            25% { 
              transform: translateX(20px) translateY(-15px) scale(1.05); 
              opacity: 0.5;
            }
            50% { 
              transform: translateX(0) translateY(-30px) scale(1.1); 
              opacity: 0.7;
            }
            75% { 
              transform: translateX(-20px) translateY(-15px) scale(1.05); 
              opacity: 0.5;
            }
            100% { 
              transform: translateX(0) translateY(0) scale(1); 
              opacity: 0.3;
            }
          }

          @keyframes gridPulse {
            0%, 100% { 
              transform: scale(1); 
              filter: brightness(1);
            }
            50% { 
              transform: scale(1.02); 
              filter: brightness(1.3);
            }
          }

          @keyframes gridScale {
            0% { 
              transform: scale(0.8) rotate(0deg); 
              opacity: 0.2;
            }
            50% { 
              transform: scale(1.2) rotate(180deg); 
              opacity: 0.6;
            }
            100% { 
              transform: scale(0.8) rotate(360deg); 
              opacity: 0.2;
            }
          }

          @keyframes gridRotate {
            0% { 
              transform: rotate(0deg) translateX(0) translateY(0); 
            }
            25% { 
              transform: rotate(90deg) translateX(10px) translateY(10px); 
            }
            50% { 
              transform: rotate(180deg) translateX(0) translateY(20px); 
            }
            75% { 
              transform: rotate(270deg) translateX(-10px) translateY(10px); 
            }
            100% { 
              transform: rotate(360deg) translateX(0) translateY(0); 
            }
          }
        `}</style>
      </section>

      {/* Sección de Productos Karpentter */}
      <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-white via-gray-50 to-blue-50 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 left-20 w-4 h-4 bg-blue-400/20 rounded-full"
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 6,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-32 right-32 w-6 h-6 bg-purple-400/20 rotate-45"
            animate={{
              y: [0, 15, 0],
              rotate: [45, 90, 45],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute top-1/3 right-20 w-3 h-3 bg-cyan-400/20 rounded-full"
            animate={{
              y: [0, -15, 0],
              x: [0, -8, 0],
            }}
            transition={{
              duration: 7,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-4 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Nuestras Soluciones
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Descubre nuestro ecosistema completo de herramientas contables y financieras diseñadas para impulsar tu
              negocio
            </motion.p>
          </motion.div>

          {/* Karpentter Lite */}
          <motion.div
            className="grid md:grid-cols-2 gap-12 items-center mb-20"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                Ideal para PYMES
              </motion.div>
              <motion.h3
                className="text-3xl font-bold text-gray-900"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Karpentter Lite
              </motion.h3>
              <motion.p
                className="text-lg text-gray-600 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                La solución perfecta para pequeñas y medianas empresas que buscan automatizar su contabilidad.
                Facturación electrónica, control de inventarios y reportes financieros en tiempo real.
              </motion.p>
              <motion.ul
                className="space-y-3 text-gray-600"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
              >
                {[
                  "Facturación electrónica automática",
                  "Control de inventarios en tiempo real",
                  "Reportes financieros instantáneos",
                  "Integración con bancos y entidades fiscales",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      className="w-2 h-2 bg-blue-500 rounded-full mr-3"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: index * 0.2 }}
                    />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div
                className="flex gap-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <Link href="/que-es-karpentter-lite">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                      Conocer más
                    </Button>
                  </motion.div>
                </Link>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    className="border-blue-600 text-blue-600 hover:bg-blue-50 shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Demo gratuito
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.div className="relative group" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <Image
                  src="/electronic-invoicing-software-interface.png"
                  alt="Interfaz de Karpentter Lite"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg object-cover relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500"
                  quality={95}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Karpentter ERP */}
          <motion.div
            className="grid md:grid-cols-2 gap-12 items-center mb-20"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div
              className="flex justify-center md:order-1"
              initial={{ opacity: 0, x: -100, scale: 0.8 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.div className="relative group" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <Image
                  src="/abstract-financial-pattern.png"
                  alt="Sistema ERP Karpentter"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg object-cover relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500"
                  quality={95}
                />
              </motion.div>
            </motion.div>
            <motion.div
              className="space-y-6 md:order-2"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                Para empresas en crecimiento
              </motion.div>
              <motion.h3
                className="text-3xl font-bold text-gray-900"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Karpentter ERP
              </motion.h3>
              <motion.p
                className="text-lg text-gray-600 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Sistema integral de planificación de recursos empresariales que unifica todas las operaciones de tu
                negocio en una sola plataforma. Desde contabilidad hasta recursos humanos.
              </motion.p>
              <motion.ul
                className="space-y-3 text-gray-600"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
              >
                {[
                  "Gestión completa de recursos humanos",
                  "Control avanzado de proyectos",
                  "Análisis predictivo y Business Intelligence",
                  "Automatización de procesos empresariales",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      className="w-2 h-2 bg-green-500 rounded-full mr-3"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: index * 0.2 }}
                    />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div
                className="flex gap-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    Solicitar información
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-50 shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Ver casos de éxito
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Karpentter Fee */}
          <motion.div
            className="grid md:grid-cols-2 gap-12 items-center mb-12"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                Gestión de honorarios
              </motion.div>
              <motion.h3
                className="text-3xl font-bold text-gray-900"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Karpentter Fee
              </motion.h3>
              <motion.p
                className="text-lg text-gray-600 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Especializado para profesionales independientes y firmas de servicios. Gestiona tus honorarios, clientes
                y proyectos con herramientas diseñadas específicamente para tu profesión.
              </motion.p>
              <motion.ul
                className="space-y-3 text-gray-600"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
              >
                {[
                  "Control de tiempo y facturación por horas",
                  "Gestión de clientes y expedientes",
                  "Seguimiento de pagos y cobranza",
                  "Reportes de rentabilidad por cliente",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      className="w-2 h-2 bg-purple-500 rounded-full mr-3"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: index * 0.2 }}
                    />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div
                className="flex gap-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    Comenzar prueba
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    className="border-purple-600 text-purple-600 hover:bg-purple-50 shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Ver precios
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.div className="relative group" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <Image
                  src="/ai-accounting-automation.png"
                  alt="Karpentter Fee para profesionales"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg object-cover relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500"
                  quality={95}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            className="text-center bg-gradient-to-r from-blue-50 via-purple-50 to-cyan-50 rounded-2xl p-8 mt-16 relative overflow-hidden"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-30">
              <motion.div
                className="absolute top-4 left-4 w-2 h-2 bg-blue-400 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              />
              <motion.div
                className="absolute bottom-4 right-4 w-3 h-3 bg-purple-400 rounded-full"
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
              />
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-cyan-400 rounded-full"
                animate={{ scale: [1, 2, 1], opacity: [0.2, 0.6, 0.2] }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
              />
            </div>

            <motion.h3
              className="text-2xl font-bold text-gray-900 mb-4 relative z-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              ¿No estás seguro cuál es la mejor opción para ti?
            </motion.h3>
            <motion.p
              className="text-gray-600 mb-6 max-w-2xl mx-auto relative z-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Nuestros expertos te ayudarán a elegir la solución perfecta para las necesidades específicas de tu negocio
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                  Hablar con un experto
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" className="shadow-md hover:shadow-lg transition-all duration-300">
                  Comparar soluciones
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {t.empresas && (
        <section className="py-12 md:py-24 lg:py-32 bg-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12">
              {t.empresas.titulo || "Nuestros clientes"}
            </h2>
            <div className="relative overflow-hidden">
              <div ref={carouselRef} className="flex transition-transform duration-500 ease-in-out">
                {carouselItems.map((empresa, index) => (
                  <div key={index} className="w-1/2 md:w-1/3 lg:w-1/6 flex-shrink-0 px-4">
                    <div className="flex justify-center items-center h-32">
                      <Image
                        src={empresa.logo || "/placeholder.svg"}
                        alt={`Logo de ${empresa.nombre}`}
                        width={150}
                        height={100}
                        className="object-contain max-h-full"
                        quality={90}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {t.guiaDigital && (
        <section className="py-12 md:py-24 lg:py-32 bg-gray-900 text-white relative overflow-hidden">
          {/* Advanced animated background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl animate-pulse delay-500"></div>
          </div>

          {/* Floating geometric shapes */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              className="absolute top-20 left-20 w-6 h-6 bg-blue-400/30 rounded-full"
              animate={{
                y: [0, -30, 0],
                x: [0, 15, 0],
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute bottom-32 right-32 w-8 h-8 bg-purple-400/30 rotate-45"
              animate={{
                y: [0, 20, 0],
                rotate: [45, 135, 45],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 10,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute top-1/3 right-20 w-4 h-4 bg-cyan-400/30 rounded-full"
              animate={{
                y: [0, -25, 0],
                x: [0, -12, 0],
                scale: [1, 1.4, 1],
              }}
              transition={{
                duration: 12,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute top-1/4 left-1/3 w-3 h-3 bg-white/20 rounded-full"
              animate={{
                y: [0, 18, 0],
                x: [0, 8, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </div>

          {/* Animated grid pattern overlay */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.4) 1px, transparent 0)`,
                backgroundSize: "60px 60px",
                animation: "gridDrift 25s linear infinite, gridPulse 4s ease-in-out infinite alternate",
              }}
            ></div>
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.h2
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                {t.guiaDigital.titulo || ""}
              </motion.h2>
              <motion.p
                className="text-xl text-gray-300 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                {t.guiaDigital.descripcion || ""}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-blue-600 hover:bg-blue-700 text-white relative overflow-hidden group shadow-2xl hover:shadow-blue-500/25 transition-all duration-300">
                  <span className="relative z-10">{t.guiaDigital.cta || "Ver más"}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          <style jsx>{`
            @keyframes gridDrift {
              0% { 
                transform: translateX(0) translateY(0) rotate(0deg); 
                opacity: 0.3;
              }
              25% { 
                transform: translateX(15px) translateY(-10px) rotate(90deg); 
                opacity: 0.5;
              }
              50% { 
                transform: translateX(0) translateY(-20px) rotate(180deg); 
                opacity: 0.7;
              }
              75% { 
                transform: translateX(-15px) translateY(-10px) rotate(270deg); 
                opacity: 0.5;
              }
              100% { 
                transform: translateX(0) translateY(0) rotate(360deg); 
                opacity: 0.3;
              }
            }

            @keyframes gridPulse {
              0%, 100% { 
                transform: scale(1); 
                filter: brightness(1);
              }
              50% { 
                transform: scale(1.05); 
                filter: brightness(1.2);
              }
            }
          `}</style>
        </section>
      )}

      {t.disenadoPara && (
        <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10" ref={sectionRef}>
            <motion.h2
              className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
              variants={titleVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              {t.disenadoPara.titulo || ""}
            </motion.h2>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              <motion.div
                className="group flex flex-col items-center text-center transform transition-all duration-500 hover:scale-105"
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="mb-4 relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/retail.jpg-6FnHunWvY54iftEIicZcl8EY7wwT7F.jpeg"
                    alt="Retail - Tiendas y comercio"
                    width={300}
                    height={200}
                    className="rounded-xl object-cover transform group-hover:scale-110 transition-transform duration-700"
                    quality={90}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  Retail
                </h3>
                <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                  Moda, conveniencia, supermercados, tiendas en especialidades.
                </p>
              </motion.div>

              <motion.div
                className="group flex flex-col items-center text-center transform transition-all duration-500 hover:scale-105"
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="mb-4 relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/eventos.jpg-dAa8PWwbaYWC9uROoLZiEujjfUOaGf.jpeg"
                    alt="Eventos - Congresos y espectáculos"
                    width={300}
                    height={200}
                    className="rounded-xl object-cover transform group-hover:scale-110 transition-transform duration-700"
                    quality={90}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-600 transition-colors duration-300">
                  Eventos
                </h3>
                <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                  Congresos, conferencias, conciertos y deportes.
                </p>
              </motion.div>

              <motion.div
                className="group flex flex-col items-center text-center transform transition-all duration-500 hover:scale-105"
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="mb-4 relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/educacion.jpg-25tPNKyYl6SDoKchVJSuGBuuSjXcg8.jpeg"
                    alt="Educación - Instituciones educativas"
                    width={300}
                    height={200}
                    className="rounded-xl object-cover transform group-hover:scale-110 transition-transform duration-700"
                    quality={90}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-green-600 transition-colors duration-300">
                  Educación
                </h3>
                <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                  Profesores independientes, escuelas, colegios y universidades.
                </p>
              </motion.div>

              <motion.div
                className="group flex flex-col items-center text-center transform transition-all duration-500 hover:scale-105"
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="mb-4 relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bienesRaices.jpg-jJQwONEBcy8RJ5wJz8QyZM0dXUjeJ0.jpeg"
                    alt="Bienes raíces - Desarrollos inmobiliarios"
                    width={300}
                    height={200}
                    className="rounded-xl object-cover transform group-hover:scale-110 transition-transform duration-700"
                    quality={90}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-indigo-600 transition-colors duration-300">
                  Bienes raíces
                </h3>
                <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                  Desarrollos inmobiliarios, condominios, alquileres.
                </p>
              </motion.div>

              <motion.div
                className="group flex flex-col items-center text-center transform transition-all duration-500 hover:scale-105"
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="mb-4 relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/turismo.jpg-8Uy8OkXK8tY0iAqbBOoZdZE2LAbqbD.jpeg"
                    alt="Turismo - Hoteles y destinos"
                    width={300}
                    height={200}
                    className="rounded-xl object-cover transform group-hover:scale-110 transition-transform duration-700"
                    quality={90}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-cyan-600 transition-colors duration-300">
                  Turismo
                </h3>
                <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                  Hoteles, alquileres vacacionales, centros turísticos, tours.
                </p>
              </motion.div>

              <motion.div
                className="group flex flex-col items-center text-center transform transition-all duration-500 hover:scale-105"
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="mb-4 relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/profesionales.jpg-S3CmpaXeUXIhXuuSK33K6ZxrBTSbem.jpeg"
                    alt="Profesionales - Servicios especializados"
                    width={300}
                    height={200}
                    className="rounded-xl object-cover transform group-hover:scale-110 transition-transform duration-700"
                    quality={90}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-orange-600 transition-colors duration-300">
                  Profesionales
                </h3>
                <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                  Abogados, contadores, médicos, transporte.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {t.aceptePagos && (
        <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
          </div>

          {/* Geometric pattern overlay */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)`,
                backgroundSize: "20px 20px",
                animation: "slide 20s linear infinite",
              }}
            ></div>
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.h2
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {t.aceptePagos.titulo || ""}
              </motion.h2>

              <motion.p
                className="text-xl mb-8 text-gray-300 leading-relaxed max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                {t.aceptePagos.descripcion || ""}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <Button className="bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 hover:from-blue-700 hover:via-blue-800 hover:to-cyan-700 text-white border-0 px-8 py-4 text-lg font-semibold rounded-full shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 relative overflow-hidden group">
                  <span className="relative z-10">{t.aceptePagos.cta || "Crear cuenta"}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </Button>
              </motion.div>

              {/* Floating elements */}
              <div className="absolute top-20 left-20 w-4 h-4 bg-blue-400/60 rounded-full animate-bounce delay-300"></div>
              <div className="absolute bottom-20 right-20 w-3 h-3 bg-purple-400/60 rounded-full animate-bounce delay-700"></div>
              <div className="absolute top-1/2 right-10 w-2 h-2 bg-cyan-400/60 rounded-full animate-bounce delay-1000"></div>
            </motion.div>
          </div>

          <style jsx>{`
            @keyframes slide {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }
          `}</style>
        </section>
      )}

      {/* Business Modules Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
              Módulos de Negocio
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Gestiona todos los aspectos de tu empresa con nuestros módulos integrados y especializados
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            {[
              {
                name: "Finanzas",
                icon: "💰",
                color: "from-emerald-400 to-teal-600",
                description: "Control financiero total",
              },
              { name: "Ventas", icon: "📈", color: "from-blue-400 to-indigo-600", description: "Gestión de ventas" },
              {
                name: "Inventarios",
                icon: "📦",
                color: "from-purple-400 to-violet-600",
                description: "Control de stock",
              },
              {
                name: "Cuentas por Cobrar",
                icon: "💳",
                color: "from-orange-400 to-red-600",
                description: "Gestión de cobros",
              },
              {
                name: "Cuentas por Pagar",
                icon: "💸",
                color: "from-pink-400 to-rose-600",
                description: "Control de pagos",
              },
              { name: "Bancos", icon: "🏦", color: "from-cyan-400 to-blue-600", description: "Conciliación bancaria" },
              {
                name: "Proyectos",
                icon: "🎯",
                color: "from-lime-400 to-green-600",
                description: "Gestión de proyectos",
              },
              { name: "Nómina", icon: "👥", color: "from-amber-400 to-yellow-600", description: "Recursos humanos" },
              {
                name: "Activos Fijos",
                icon: "🏢",
                color: "from-slate-400 to-gray-600",
                description: "Control de activos",
              },
              {
                name: "Facturación",
                icon: "📄",
                color: "from-indigo-400 to-purple-600",
                description: "Facturación electrónica",
              },
              { name: "POS", icon: "🛒", color: "from-teal-400 to-cyan-600", description: "Punto de venta" },
              { name: "Caja", icon: "💵", color: "from-green-400 to-emerald-600", description: "Control de caja" },
              {
                name: "Tesorería",
                icon: "🔐",
                color: "from-violet-400 to-purple-600",
                description: "Gestión de tesorería",
              },
              {
                name: "Contabilidad",
                icon: "📊",
                color: "from-blue-400 to-cyan-600",
                description: "Contabilidad general",
              },
              { name: "R.R.H.H.", icon: "🤝", color: "from-rose-400 to-pink-600", description: "Gestión de personal" },
              {
                name: "Arrendamiento IFRS16",
                icon: "🏠",
                color: "from-emerald-400 to-green-600",
                description: "Gestión de arrendamientos",
              },
              {
                name: "Tráfico",
                icon: "🚢",
                color: "from-blue-400 to-teal-600",
                description: "Importación y exportación",
              },
              {
                name: "Compras",
                icon: "🛍️",
                color: "from-purple-400 to-indigo-600",
                description: "Gestión de compras",
              },
              {
                name: "Contabilidad de Costos",
                icon: "📋",
                color: "from-orange-400 to-amber-600",
                description: "Control de costos",
              },
              {
                name: "Módulo Fiscal",
                icon: "📑",
                color: "from-red-400 to-pink-600",
                description: "Gestión fiscal",
              },
              {
                name: "Intercompañías",
                icon: "🔗",
                color: "from-cyan-400 to-blue-600",
                description: "Transacciones entre empresas",
              },
              {
                name: "Documentos por Pagar",
                icon: "💰",
                color: "from-yellow-400 to-orange-600",
                description: "Financiamiento",
              },
              {
                name: "Documentos por Cobrar",
                icon: "💎",
                color: "from-teal-400 to-emerald-600",
                description: "Préstamos",
              },
            ].map((modulo, index) => (
              <motion.div
                key={index}
                className="group relative"
                variants={{
                  hidden: { opacity: 0, y: 50, scale: 0.8 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.6,
                      ease: "easeOut",
                    },
                  },
                }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
              >
                {/* Card container */}
                <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/25">
                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${modulo.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}
                  ></div>

                  {/* Icon container */}
                  <div className="relative z-10 mb-4">
                    <div
                      className={`w-16 h-16 mx-auto bg-gradient-to-br ${modulo.color} rounded-xl flex items-center justify-center text-2xl shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                    >
                      {modulo.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 text-center">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-100 transition-colors duration-300">
                      {modulo.name}
                    </h3>
                    <p className="text-sm text-blue-200 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                      {modulo.description}
                    </p>
                  </div>

                  {/* Clickeable overlay */}
                  <Link
                    href={
                      modulo.name === "Finanzas"
                        ? "/modulo-finanzas"
                        : modulo.name === "Nómina"
                          ? "/gestion-nomina"
                          : modulo.name === "Ventas"
                            ? "/modulo-ventas"
                            : modulo.name === "Inventarios"
                              ? "/gestion-inventarios"
                              : modulo.name === "Cuentas por Cobrar"
                                ? "/modulo-cuentas-por-cobrar"
                                : modulo.name === "Cuentas por Pagar"
                                  ? "/modulo-cuentas-por-pagar"
                                  : modulo.name === "Compras"
                                    ? "/modulo-compras"
                                    : modulo.name === "Bancos"
                                      ? "/modulo-bancos"
                                      : modulo.name === "Proyectos"
                                        ? "/gestion-proyectos"
                                        : modulo.name === "Activos Fijos"
                                          ? "/modulo-activos-fijos"
                                          : modulo.name === "Facturación"
                                            ? "/modulo-facturacion"
                                            : modulo.name === "POS"
                                              ? "/modulo-pos"
                                              : modulo.name === "Caja"
                                                ? "/modulo-caja"
                                                : modulo.name === "Tesorería"
                                                  ? "/modulo-tesoreria"
                                                  : modulo.name === "Contabilidad"
                                                    ? "/modulo-contabilidad"
                                                    : modulo.name === "R.R.H.H."
                                                      ? "/modulo-recursos-humanos"
                                                      : modulo.name === "Intercompañías"
                                                        ? "/modulo-intercompania"
                                                        : "#"
                    }
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/0 via-purple-400/0 to-cyan-400/0 group-hover:from-blue-400/20 group-hover:via-purple-400/20 group-hover:to-cyan-400/20 transition-all duration-700 blur-xl cursor-pointer"
                  ></Link>
                </div>

                {/* Floating particles effect */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-2 right-2 w-1 h-1 bg-white/60 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-500"></div>
                  <div className="absolute bottom-3 left-3 w-1 h-1 bg-blue-300/60 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-700 delay-200"></div>
                  <div className="absolute top-1/2 right-1 w-0.5 h-0.5 bg-purple-300/60 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-600 delay-100"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-lg rounded-full px-8 py-4 border border-white/20">
              <span className="text-white font-medium">¿Necesitas un módulo específico?</span>
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 rounded-full px-6 py-2 transform hover:scale-105 transition-all duration-300">
                Contáctanos
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>
      </section>

      {/* New Services Section */}
      {t.servicios && (
        <section className="py-12 md:py-24 lg:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12">
              {t.servicios.titulo || "Nuestros Servicios"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {t.servicios.listaServicios &&
                t.servicios.listaServicios.map((servicio, index) => (
                  <div key={index} className="flex flex-col items-center text-center">
                    <div className="mb-4">
                      <Image
                        src={servicio.imagen || "/placeholder.svg"}
                        alt={servicio.titulo}
                        width={300}
                        height={200}
                        className="rounded-lg object-cover"
                        quality={90}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{servicio.titulo}</h3>
                    <p className="text-gray-600">{servicio.descripcion || ""}</p>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
