"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import {
  Zap,
  Shield,
  Cloud,
  Smartphone,
  BarChart3,
  Users,
  Lock,
  Rocket,
  CheckCircle,
  Star,
  ArrowRight,
  Globe,
  Cpu,
  Layers,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function CaracteristicasContent() {
  const [activeFeature, setActiveFeature] = useState(0)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -50])

  const mainFeatures = [
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "100% en la Nube",
      description: "Accede desde cualquier lugar, en cualquier momento. Sin instalaciones ni mantenimiento.",
      details: ["Acceso 24/7", "Sincronización automática", "Respaldos seguros", "Escalabilidad automática"],
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Seguridad Avanzada",
      description: "Protección de datos con los más altos estándares de seguridad internacional.",
      details: [
        "Encriptación SSL 256-bit",
        "Autenticación de dos factores",
        "Respaldos automáticos",
        "Cumplimiento GDPR",
      ],
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Multiplataforma",
      description: "Funciona perfectamente en computadoras, tablets y smartphones.",
      details: ["Responsive design", "Apps nativas", "Sincronización en tiempo real", "Modo offline"],
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Rendimiento Optimizado",
      description: "Velocidad y eficiencia en cada proceso, optimizado para empresas costarricenses.",
      details: ["Carga ultra rápida", "Procesamiento en tiempo real", "Optimización automática", "Servidores locales"],
    },
  ]

  const technicalFeatures = [
    {
      category: "Integración",
      icon: <Layers className="h-6 w-6" />,
      features: [
        "API REST completa",
        "Webhooks en tiempo real",
        "Integración con bancos",
        "Conectores personalizados",
        "Importación/Exportación masiva",
      ],
    },
    {
      category: "Automatización",
      icon: <Cpu className="h-6 w-6" />,
      features: [
        "Flujos de trabajo automáticos",
        "Reglas de negocio personalizables",
        "Notificaciones inteligentes",
        "Procesamiento por lotes",
        "IA para categorización",
      ],
    },
    {
      category: "Reportería",
      icon: <BarChart3 className="h-6 w-6" />,
      features: [
        "Dashboards interactivos",
        "Reportes en tiempo real",
        "Análisis predictivo",
        "Exportación múltiple",
        "Reportes personalizados",
      ],
    },
    {
      category: "Colaboración",
      icon: <Users className="h-6 w-6" />,
      features: [
        "Múltiples usuarios",
        "Roles y permisos granulares",
        "Comentarios y notas",
        "Historial de cambios",
        "Aprobaciones digitales",
      ],
    },
  ]

  const complianceFeatures = [
    "Facturación Electrónica Hacienda",
    "Reportes DGT automáticos",
    "Cumplimiento SUGEF",
    "Normas NIIF",
    "Ley de Protección de Datos",
    "Certificaciones ISO 27001",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % mainFeatures.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [mainFeatures.length])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-cyan-500/10" />
        <motion.div
          className="container mx-auto px-6 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center max-w-4xl mx-auto">
            <motion.h1
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-900 via-cyan-600 to-blue-800 bg-clip-text text-transparent mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Características Avanzadas
            </motion.h1>
            <motion.p
              className="text-xl text-gray-600 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Descubre por qué Karpentter es la solución más completa y avanzada para la gestión empresarial en Costa
              Rica
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-900 to-cyan-600 hover:from-blue-800 hover:to-cyan-500 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Explorar Características
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-20 animate-pulse" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full opacity-30 animate-bounce" />
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-gradient-to-r from-cyan-300 to-blue-400 rounded-full opacity-25 animate-ping" />
      </section>

      {/* Main Features Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Características Principales</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tecnología de vanguardia diseñada específicamente para empresas costarricenses
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Feature Cards */}
            <div className="space-y-6">
              {mainFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className={`p-6 rounded-2xl border-2 transition-all duration-500 cursor-pointer ${
                    activeFeature === index
                      ? "bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-300 shadow-lg"
                      : "bg-white border-gray-200 hover:border-blue-200 hover:shadow-md"
                  }`}
                  onClick={() => setActiveFeature(index)}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl ${
                        activeFeature === index
                          ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 mb-3">{feature.description}</p>
                      {activeFeature === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.3 }}
                        >
                          <ul className="space-y-2">
                            {feature.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-center gap-2 text-sm text-gray-700">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Interactive Demo */}
            <motion.div className="relative" style={{ y }}>
              <div className="bg-gradient-to-br from-blue-900 to-cyan-600 rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-800/50 to-cyan-500/50" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-white/20 rounded-lg">{mainFeatures[activeFeature].icon}</div>
                    <h3 className="text-2xl font-bold">{mainFeatures[activeFeature].title}</h3>
                  </div>
                  <p className="text-blue-100 mb-6 text-lg">{mainFeatures[activeFeature].description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {mainFeatures[activeFeature].details.map((detail, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center gap-2 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Star className="h-4 w-4 text-yellow-300" />
                        {detail}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                <div className="absolute -bottom-5 -left-5 w-20 h-20 bg-cyan-300/20 rounded-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technical Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Capacidades Técnicas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Funcionalidades avanzadas que potencian tu negocio
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technicalFeatures.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-gray-50 to-blue-50">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg">
                        {category.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">{category.category}</h3>
                    </div>
                    <ul className="space-y-3">
                      {category.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          className="flex items-start gap-2 text-sm text-gray-700"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: featureIndex * 0.05 }}
                          viewport={{ once: true }}
                        >
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-cyan-600 text-white">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Cumplimiento Normativo</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Totalmente alineado con las regulaciones costarricenses e internacionales
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {complianceFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Lock className="h-5 w-5 text-cyan-300" />
                <span className="text-white font-medium">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">¿Listo para Experimentar Karpentter?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Descubre cómo nuestras características avanzadas pueden transformar tu negocio
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-900 to-cyan-600 hover:from-blue-800 hover:to-cyan-500 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Rocket className="mr-2 h-5 w-5" />
                Solicitar Demo
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-4 text-lg rounded-full transition-all duration-300"
              >
                <Globe className="mr-2 h-5 w-5" />
                Ver Precios
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Software Solutions Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Nuestras Soluciones de Software</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Ofrecemos dos versiones de nuestro software, cada una diseñada para diferentes necesidades empresariales,
              con opciones de servicios incluidos o independientes
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {/* Karpentter Lite */}
            <motion.div
              className="relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 border-2 border-blue-200"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="absolute -top-4 left-8">
                <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Más Popular
                </span>
              </div>

              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-[#0A2C56] mb-2">Karpentter Lite</h3>
                <p className="text-gray-600">Ideal para profesionales independientes y pequeñas empresas</p>
              </div>

              <div className="mb-8">
                <h4 className="text-lg font-semibold text-[#0A2C56] mb-4">Características incluidas:</h4>
                <div className="space-y-2">
                  {[
                    "Facturación Electrónica Certificada",
                    "Contabilidad Automatizada",
                    "Gestión de Inventarios",
                    "Reportes Financieros",
                    "Cumplimiento Tributario",
                    "Soporte Técnico 24/7",
                    "Actualizaciones Automáticas",
                    "Backup en la Nube",
                    "Multi-usuario",
                    "Integración Bancaria",
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-lg font-semibold text-[#0A2C56] mb-4">Ventajas de Servicios Incluidos:</h4>

                <div className="mb-6">
                  <h5 className="font-semibold text-[#2FB8EC] mb-2">Con Servicios Contables:</h5>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Contabilidad profesional mensual</li>
                    <li>• Estados financieros certificados</li>
                    <li>• Conciliaciones bancarias automáticas</li>
                    <li>• Asesoría contable especializada</li>
                    <li>• Cumplimiento normativo garantizado</li>
                  </ul>
                </div>

                <div>
                  <h5 className="font-semibold text-[#2FB8EC] mb-2">Con Servicios Completos:</h5>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Todo lo anterior más servicios tributarios</li>
                    <li>• Declaraciones de renta y IVA</li>
                    <li>• Planificación fiscal estratégica</li>
                    <li>• Representación ante Hacienda</li>
                    <li>• Optimización de carga tributaria</li>
                  </ul>
                </div>
              </div>

              <Button className="w-full bg-[#2FB8EC] hover:bg-[#0A2C56] text-white">Solicitar Información</Button>
            </motion.div>

            {/* Karpentter Enterprise */}
            <motion.div
              className="relative bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 border-2 border-gray-200"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="absolute -top-4 left-8">
                <span className="bg-[#0A2C56] text-white px-4 py-2 rounded-full text-sm font-semibold">Enterprise</span>
              </div>

              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-[#0A2C56] mb-2">Karpentter Enterprise</h3>
                <p className="text-gray-600">Solución completa para medianas y grandes empresas</p>
              </div>

              <div className="mb-8">
                <h4 className="text-lg font-semibold text-[#0A2C56] mb-4">Todo lo de Lite, más:</h4>
                <div className="space-y-2">
                  {[
                    "Módulo de Nómina Avanzado",
                    "Gestión de Proyectos",
                    "Cuentas por Cobrar/Pagar",
                    "Activos Fijos",
                    "Punto de Venta (POS)",
                    "Módulo de Caja",
                    "Intercompañía",
                    "Y mucho más...",
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-lg font-semibold text-[#0A2C56] mb-4">Ventajas de Servicios Incluidos:</h4>

                <div className="mb-6">
                  <h5 className="font-semibold text-[#2FB8EC] mb-2">Con Servicios Contables:</h5>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Contabilidad multi-empresa</li>
                    <li>• Consolidación de estados financieros</li>
                    <li>• Análisis financiero avanzado</li>
                    <li>• Contador dedicado para tu empresa</li>
                    <li>• Reportes ejecutivos personalizados</li>
                  </ul>
                </div>

                <div>
                  <h5 className="font-semibold text-[#2FB8EC] mb-2">Con Servicios Completos:</h5>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Servicios contables y tributarios completos</li>
                    <li>• Auditoría interna periódica</li>
                    <li>• Consultoría fiscal estratégica</li>
                    <li>• Gestión de nómina externa</li>
                    <li>• Asesoría empresarial integral</li>
                  </ul>
                </div>
              </div>

              <Button className="w-full bg-[#0A2C56] hover:bg-[#2FB8EC] text-white">Consultar Solución</Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specialized Modules Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Módulos Especializados</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Cada módulo está diseñado para optimizar procesos específicos de tu empresa, integrándose perfectamente
              con el resto del sistema
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Facturación Electrónica",
                description: "Sistema certificado por Hacienda para emisión de facturas electrónicas",
                features: ["Certificación oficial", "Envío automático", "Validación en tiempo real"],
              },
              {
                title: "Contabilidad",
                description: "Gestión contable completa con automatización inteligente",
                features: ["Asientos automáticos", "Estados financieros", "Conciliación bancaria"],
              },
              {
                title: "Inventarios",
                description: "Control total de existencias y movimientos de inventario",
                features: ["Control de stock", "Valoración automática", "Alertas de reorden"],
              },
              {
                title: "Ventas",
                description: "Gestión completa del proceso de ventas y clientes",
                features: ["CRM integrado", "Cotizaciones", "Seguimiento de ventas"],
              },
              {
                title: "Cuentas por Cobrar",
                description: "Administración eficiente de cartera de clientes",
                features: ["Seguimiento de pagos", "Recordatorios automáticos", "Análisis de cartera"],
              },
              {
                title: "Cuentas por Pagar",
                description: "Control de obligaciones y pagos a proveedores",
                features: ["Programación de pagos", "Control de vencimientos", "Flujo de aprobaciones"],
              },
              {
                title: "Nómina",
                description: "Gestión completa de recursos humanos y nómina",
                features: ["Cálculo automático", "Reportes CCSS", "Gestión de vacaciones"],
              },
              {
                title: "Proyectos",
                description: "Administración y seguimiento de proyectos empresariales",
                features: ["Control de costos", "Seguimiento de tiempo", "Rentabilidad por proyecto"],
              },
            ].map((module, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="text-xl font-semibold text-[#0A2C56] mb-3">{module.title}</h3>
                <p className="text-gray-600 mb-4">{module.description}</p>
                <ul className="space-y-2">
                  {module.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Enterprise Modules */}
          <motion.div
            className="bg-gradient-to-r from-[#0A2C56] to-[#2FB8EC] rounded-3xl p-8 text-white mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Módulos Avanzados Enterprise</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-center">
              {[
                "Punto de Venta (POS)",
                "Módulo de Caja",
                "Activos Fijos",
                "Módulo de Compras",
                "Intercompañía",
                "Análisis con IA",
              ].map((module, index) => (
                <div key={index} className="bg-white/20 rounded-lg p-3">
                  <span className="font-medium">{module}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Integrations */}
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-[#0A2C56] mb-6 text-center">Integraciones Disponibles</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Bancos Nacionales",
                "Hacienda (ATV)",
                "CCSS",
                "Zapier",
                "APIs Personalizadas",
                "Sistemas Externos",
              ].map((integration, index) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-gray-700">{integration}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Consulting Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Servicios de Consultoría</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Complementamos nuestro software con servicios profesionales especializados para garantizar el éxito de tu
              empresa
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* External Audit */}
            <motion.div
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 border border-blue-200"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-[#2FB8EC] text-white rounded-xl">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#0A2C56]">Auditoría Externa</h3>
                  <p className="text-gray-600">Servicios profesionales de auditoría</p>
                </div>
              </div>

              <p className="text-gray-700 mb-6">
                Ofrecemos servicios de auditoría externa para empresas que requieren validación independiente de sus
                estados financieros y procesos contables.
              </p>

              <div className="mb-6">
                <h4 className="font-semibold text-[#0A2C56] mb-3">Servicios incluidos:</h4>
                <ul className="space-y-2">
                  {[
                    "Auditoría de estados financieros",
                    "Revisión de controles internos",
                    "Auditoría de cumplimiento tributario",
                    "Evaluación de procesos contables",
                    "Recomendaciones de mejora",
                    "Informes ejecutivos detallados",
                  ].map((service, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-[#0A2C56] mb-3">Ventajas:</h4>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Cumplimiento normativo garantizado</li>
                  <li>• Credibilidad ante terceros</li>
                  <li>• Identificación de oportunidades de mejora</li>
                  <li>• Reducción de riesgos financieros</li>
                </ul>
              </div>

              <Button className="w-full bg-[#2FB8EC] hover:bg-[#0A2C56] text-white">Solicitar Auditoría</Button>
            </motion.div>

            {/* External Payroll */}
            <motion.div
              className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8 border border-green-200"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-500 text-white rounded-xl">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#0A2C56]">Nómina Externa</h3>
                  <p className="text-gray-600">Gestión completa de recursos humanos</p>
                </div>
              </div>

              <p className="text-gray-700 mb-6">
                Externalizamos la gestión de nómina de tu empresa, garantizando cumplimiento legal y optimización de
                procesos de RRHH.
              </p>

              <div className="mb-6">
                <h4 className="font-semibold text-[#0A2C56] mb-3">Servicios incluidos:</h4>
                <ul className="space-y-2">
                  {[
                    "Cálculo y procesamiento de nómina",
                    "Gestión de planillas CCSS",
                    "Liquidaciones y finiquitos",
                    "Control de vacaciones y permisos",
                    "Reportes laborales",
                    "Asesoría en temas laborales",
                  ].map((service, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-[#0A2C56] mb-3">Ventajas de Externalizar:</h4>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Reducción de costos operativos</li>
                  <li>• Especialización y experiencia</li>
                  <li>• Cumplimiento legal garantizado</li>
                  <li>• Liberación de recursos internos</li>
                  <li>• Tecnología actualizada</li>
                  <li>• Confidencialidad y seguridad</li>
                </ul>
              </div>

              <Button className="w-full bg-green-500 hover:bg-[#0A2C56] text-white">Consultar Nómina Externa</Button>
            </motion.div>
          </div>

          {/* Additional Services Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Servicios Contables",
                services: [
                  "Contabilidad mensual",
                  "Estados financieros",
                  "Conciliaciones bancarias",
                  "Análisis financiero",
                ],
              },
              {
                title: "Servicios Tributarios",
                services: [
                  "Declaraciones de renta",
                  "Planificación fiscal",
                  "Cumplimiento tributario",
                  "Asesoría especializada",
                ],
              },
              {
                title: "Consultoría Empresarial",
                services: [
                  "Optimización de procesos",
                  "Implementación de sistemas",
                  "Capacitación de personal",
                  "Asesoría estratégica",
                ],
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 rounded-2xl p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-semibold text-[#0A2C56] mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.services.map((service, serviceIndex) => (
                    <li key={serviceIndex} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-[#2FB8EC]" />
                      {service}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Karpentter Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">¿Por Qué Elegir Karpentter?</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Somos la opción más competitiva del mercado costarricense, combinando tecnología avanzada con servicios
              profesionales especializados
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Layers className="h-8 w-8" />,
                title: "Solución Integral",
                subtitle: "Software + Servicios en un solo proveedor",
                features: ["Reducción de costos", "Comunicación simplificada", "Responsabilidad única"],
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Tecnología Avanzada",
                subtitle: "Innovación constante con IA y automatización",
                features: ["Automatización inteligente", "Actualizaciones continuas", "Integración nativa"],
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Cumplimiento Garantizado",
                subtitle: "100% compatible con normativas costarricenses",
                features: ["Certificación Hacienda", "Actualizaciones legales", "Soporte especializado"],
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Equipo Especializado",
                subtitle: "Profesionales con amplia experiencia local",
                features: ["Contadores públicos", "Especialistas en TI", "Consultores empresariales"],
              },
              {
                icon: <BarChart3 className="h-8 w-8" />,
                title: "Escalabilidad",
                subtitle: "Crece con tu empresa sin cambiar de sistema",
                features: ["Módulos adicionales", "Más usuarios", "Funcionalidades avanzadas"],
              },
              {
                icon: <Clock className="h-8 w-8" />,
                title: "Soporte 24/7",
                subtitle: "Atención cuando la necesites",
                features: ["Chat en vivo", "Soporte telefónico", "Capacitación continua"],
              },
            ].map((advantage, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-r from-[#2FB8EC] to-[#0A2C56] text-white rounded-xl">
                    {advantage.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A2C56]">{advantage.title}</h3>
                    <p className="text-sm text-gray-600">{advantage.subtitle}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {advantage.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Comparison Table */}
          <motion.div
            className="bg-white rounded-3xl p-8 shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-[#0A2C56] mb-6 text-center">Comparación con la Competencia</h3>
            <p className="text-gray-600 text-center mb-8">Vea por qué somos la mejor opción del mercado</p>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-[#0A2C56]">Característica</th>
                    <th className="text-center py-4 px-4 font-semibold text-[#0A2C56]">Karpentter</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-600">Competencia</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Software + Servicios Integrados", "✓", "Limitado"],
                    ["Precios Competitivos", "✓", "Más Costoso"],
                    ["Soporte Local 24/7", "✓", "Limitado"],
                    ["Actualizaciones Incluidas", "✓", "Costo Extra"],
                    ["Implementación Rápida", "✓", "Proceso Largo"],
                    ["Capacitación Incluida", "✓", "Costo Extra"],
                    ["Personalización", "✓", "Limitada"],
                    ["Integración Bancaria", "✓", "Básica"],
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-medium text-gray-900">{row[0]}</td>
                      <td className="py-4 px-4 text-center">
                        {row[1] === "✓" ? (
                          <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-[#2FB8EC] font-semibold">{row[1]}</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center text-gray-600">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
