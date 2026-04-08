"use client"

import { Container } from "@/components/ui/container"
import Link from "next/link"
import {
  ShieldCheck,
  Lock,
  AlertTriangle,
  Shield,
  Key,
  Eye,
  RefreshCw,
  FileCheck,
  Users,
  KeyRound,
  Fingerprint,
  HardDrive,
  AlertCircle,
  Mail,
  FileWarning,
  CheckCircle2,
  XCircle,
  CreditCard,
  Globe,
  Database,
  BellRing,
  HandshakeIcon,
  HomeIcon,
  TrendingUp,
  Bug,
} from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"

export default function CentroDeSeguridadPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [expandedTip, setExpandedTip] = useState<string | null>(null)

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  const securityMeasures = [
    {
      icon: <Shield className="h-6 w-6 text-green-500" />,
      title: "Encriptación de datos",
      description: "Utilizamos encriptación de nivel bancario para proteger tus datos en tránsito y en reposo.",
    },
    {
      icon: <Fingerprint className="h-6 w-6 text-green-500" />,
      title: "Autenticación multifactor",
      description: "Ofrecemos autenticación multifactor para añadir una capa adicional de seguridad a tu cuenta.",
    },
    {
      icon: <Eye className="h-6 w-6 text-green-500" />,
      title: "Monitoreo continuo",
      description: "Monitoreamos continuamente nuestros sistemas para detectar y prevenir actividades sospechosas.",
    },
    {
      icon: <RefreshCw className="h-6 w-6 text-green-500" />,
      title: "Actualizaciones regulares",
      description: "Mantenemos nuestros sistemas actualizados con los últimos parches de seguridad.",
    },
    {
      icon: <FileCheck className="h-6 w-6 text-green-500" />,
      title: "Auditorías de seguridad",
      description:
        "Realizamos auditorías de seguridad regulares para identificar y corregir posibles vulnerabilidades.",
    },
    {
      icon: <Users className="h-6 w-6 text-green-500" />,
      title: "Formación de empleados",
      description: "Nuestros empleados reciben formación regular sobre las mejores prácticas de seguridad.",
    },
  ]

  const securityTips = [
    {
      icon: <KeyRound className="h-6 w-6 text-yellow-500" />,
      tip: "Utiliza contraseñas fuertes y únicas para cada cuenta.",
    },
    {
      icon: <Fingerprint className="h-6 w-6 text-yellow-500" />,
      tip: "Activa la autenticación multifactor siempre que sea posible.",
    },
    {
      icon: <RefreshCw className="h-6 w-6 text-yellow-500" />,
      tip: "Mantén tu software y sistemas operativos actualizados.",
    },
    {
      icon: <AlertCircle className="h-6 w-6 text-yellow-500" />,
      tip: "Ten cuidado con los correos electrónicos de phishing y los enlaces sospechosos.",
    },
    {
      icon: <Key className="h-6 w-6 text-yellow-500" />,
      tip: "No compartas tus credenciales de acceso con nadie.",
    },
    {
      icon: <HardDrive className="h-6 w-6 text-yellow-500" />,
      tip: "Cierra sesión cuando utilices dispositivos compartidos o públicos.",
    },
    {
      icon: <Eye className="h-6 w-6 text-yellow-500" />,
      tip: "Revisa regularmente la actividad de tu cuenta para detectar accesos no autorizados.",
    },
  ]

  const onlineSecurityTips = [
    {
      id: "phishing",
      title: "Detectar correos electrónicos falsos",
      icon: <Mail className="h-6 w-6 text-blue-500" />,
      content:
        "Los correos electrónicos falsos están diseñados para parecer auténticos, de modo que compartas tu información creyendo que estás interactuando con una empresa que conoces. Si recibes un correo electrónico del que no estás seguro, verifica la dirección del remitente, busca errores gramaticales y no hagas clic en enlaces sospechosos.",
    },
    {
      id: "support-scams",
      title: "Tenga cuidado con las estafas de atención al cliente",
      icon: <AlertCircle className="h-6 w-6 text-blue-500" />,
      content:
        "Los estafadores pueden fingir ofrecer soporte técnico para un problema inexistente con tu computadora. En realidad, buscan tu dinero o información. Nunca proporciones acceso remoto a tu dispositivo a personas desconocidas y verifica siempre la identidad de quien te contacta.",
    },
    {
      id: "scam-types",
      title: "Evite el phishing, el pharming, el vishing y el smishing",
      icon: <FileWarning className="h-6 w-6 text-blue-500" />,
      content:
        "Las estafas en línea tienen diferentes formas. El phishing usa correos electrónicos falsos, el pharming redirige sitios web legítimos a sitios falsos, el vishing utiliza llamadas telefónicas y el smishing mensajes de texto. Mantente alerta ante cualquier comunicación que solicite información personal o financiera.",
    },
    {
      id: "credit-monitoring",
      title: "Monitorea tu crédito",
      icon: <CreditCard className="h-6 w-6 text-blue-500" />,
      content:
        "Revisar tu informe crediticio regularmente es una excelente manera de garantizar la seguridad de tu información. Si crees que podrías ser víctima de robo de identidad, contacta a una agencia de informes crediticios de inmediato.",
    },
    {
      id: "fake-business",
      title: "Reconocer negocios falsos",
      icon: <Globe className="h-6 w-6 text-blue-500" />,
      content:
        "No siempre es fácil saber si una empresa es legítima. Verifica la URL del sitio web (debe comenzar con https://), busca información de contacto clara, lee reseñas de otros usuarios y desconfía de ofertas que parecen demasiado buenas para ser verdad.",
    },
    {
      id: "best-practices",
      title: "Utilice las mejores prácticas para contraseñas y nombres de usuario",
      icon: <Key className="h-6 w-6 text-blue-500" />,
      content:
        "Usa contraseñas largas y complejas, activa la autenticación de dos factores cuando sea posible, no reutilices contraseñas en diferentes sitios y considera usar un gestor de contraseñas para mantener tus credenciales seguras.",
    },
  ]

  const securityFeatures = [
    {
      icon: <Fingerprint className="h-10 w-10 text-teal-500" />,
      title: "Utilizamos autenticación multifactor",
      description:
        "Cada vez que inicias sesión en una de nuestras cuentas, utilizamos autenticación multifactor para garantizar tu identidad. Esto significa que siempre verificamos tu identidad de al menos dos formas diferentes. Además, te enviamos una alerta, como un dispositivo o lugar no reconocido al iniciar sesión, y quizás te pidamos que introduzcas un código que te enviamos.",
    },
    {
      icon: <Database className="h-10 w-10 text-teal-500" />,
      title: "Sus datos almacenados se cifran",
      description:
        "Protegemos su información cifrándola antes de almacenarla en nuestros sistemas. Esto significa que la traducimos a un código que solo nosotros podemos leer para garantizar que nadie más pueda tener acceso a ella. El tipo de cifrado que utilizamos se denomina AES-256 (Estándar de Cifrado Avanzado con claves de 256 bits) y garantiza el máximo nivel de seguridad criptográfica.",
    },
    {
      icon: <BellRing className="h-10 w-10 text-teal-500" />,
      title: "Nos mantenemos vigilantes",
      description:
        "No solo protegemos la información que comparte con nosotros, sino que también buscamos proactivamente estafas y fraudes que puedan afectar a nuestros clientes. Nuestros equipos de seguridad combinan información actualizada periódicamente con correos electrónicos falsos de phishing y están a la atención al detalle, además de consejos sobre qué hacer si se dirigen a usted.",
    },
    {
      icon: <Bug className="h-10 w-10 text-teal-500" />,
      title: "Deteniendo a los estafadores",
      description:
        "Nuestra tecnología de prevención de fraude escanea constantemente nuestros sistemas. Cuando encontramos algo sospechoso, bloqueamos inmediatamente a quienes tienen malas intenciones antes de que puedan empezar.",
    },
    {
      icon: <HandshakeIcon className="h-10 w-10 text-teal-500" />,
      title: "Alianzas para construir una mejor seguridad",
      description:
        "Participamos en alianzas consolidadas con diversas organizaciones y Alianzas de seguridad para mejorar la protección de los datos de nuestros clientes con los mejores métodos disponibles. También compartimos nuestros conocimientos y recomendaciones con estas organizaciones para que todos los clientes en línea, no solo los nuestros, se beneficien.",
    },
    {
      icon: <HomeIcon className="h-10 w-10 text-teal-500" />,
      title: "Tus datos están seguros en un solo lugar",
      description:
        "Independientemente de cuántas ofertas de Intuit uses, puedes iniciar sesión en todas con la misma cuenta de Intuit. Nuestra cuenta mantiene toda la información que compartes con nosotros segura en un solo lugar. Esto también te facilita el control de la configuración de seguridad y te ofrece un único lugar para gestionar todos tus datos de Intuit.",
    },
    {
      icon: <TrendingUp className="h-10 w-10 text-teal-500" />,
      title: "Siempre avanzando en nuestra seguridad",
      description:
        "A medida que la tecnología evoluciona y cambia, también lo hacen nuestras prácticas de seguridad. Constantemente evaluamos y mejoramos nuestras prácticas de ciberseguridad para asegurarnos de cubrir todas las bases. Esto incluye la colaboración con expertos en seguridad de todo el mundo para garantizar la máxima seguridad de nuestros productos.",
    },
    {
      icon: <CreditCard className="h-10 w-10 text-teal-500" />,
      title: "Le ayudamos a mantener seguros los datos de su tarjeta de pago",
      description:
        "Sabemos que proteger los datos de las tarjetas de pago de sus clientes es vital. Mantenerse al día con los estándares de seguridad puede ser complicado, pero no está solo. Le facilitamos el camino hacia el cumplimiento de PCI, el estándar de la industria para la seguridad de las tarjetas de pago.",
    },
  ]

  return (
    <Container className="py-12">
      <motion.div
        className="space-y-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="flex justify-center mb-4"
          >
            <ShieldCheck className="h-16 w-16 text-green-500" />
          </motion.div>
          <h1 className="text-4xl font-bold mb-4">Centro de Seguridad</h1>
          <p className="text-gray-700 max-w-2xl mx-auto">
            En Karpentter Cloud Solutions, la seguridad de tus datos es nuestra máxima prioridad. Este centro está
            diseñado para informarte sobre nuestras prácticas y cómo puedes mantener tus datos seguros.
          </p>
        </motion.div>

        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-8 shadow-sm"
        >
          <motion.h2 variants={item} className="text-2xl font-semibold flex items-center gap-2 mb-6">
            <ShieldCheck className="h-7 w-7 text-green-500" />
            Nuestras Medidas de Seguridad
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityMeasures.map((measure, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.03, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:border-green-300 border border-transparent"
                onMouseEnter={() => setActiveSection(`measure-${index}`)}
                onMouseLeave={() => setActiveSection(null)}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">{measure.icon}</div>
                  <div>
                    <h3 className="font-semibold text-lg">{measure.title}</h3>
                    <p className="text-gray-600 mt-1">{measure.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 shadow-sm"
        >
          <motion.h2 variants={item} className="text-2xl font-semibold flex items-center gap-2 mb-6">
            <Lock className="h-7 w-7 text-yellow-500" />
            Consejos para tu Seguridad
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {securityTips.map((tip, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.9)" }}
                className="bg-white bg-opacity-70 p-4 rounded-lg flex items-center gap-3 shadow-sm transition-all duration-300"
              >
                {tip.icon}
                <p className="text-gray-700">{tip.tip}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-sm"
        >
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-6">
            <Bug className="h-7 w-7 text-blue-500" />
            Programa de Divulgación Responsable
          </h2>
          <div className="space-y-6">
            <p className="text-gray-700">
              Karpentter se compromete a garantizar la seguridad de nuestros servicios y la información de nuestros
              clientes. Como parte de este compromiso, animamos a los investigadores de seguridad a que nos informen
              sobre cualquier posible vulnerabilidad identificada en cualquier producto, sistema o activo de Karpentter.
              Este programa no pretende ser un programa público de recompensas por errores y no ofrecemos recompensas ni
              compensaciones por informar sobre posibles problemas. Agradecemos su compromiso con la mejora de los
              servicios de Karpentter.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="bg-white p-6 rounded-lg shadow-sm"
              >
                <h3 className="text-xl font-semibold flex items-center gap-2 mb-4">
                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                  Hacer
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li>
                    Comparta el problema de seguridad con nosotros antes de hacerlo público (por ejemplo, en foros de
                    mensajes, listas de correo u otros foros).
                  </li>
                  <li>
                    Espere hasta que le notifiquemos que la vulnerabilidad se ha resuelto antes de divulgarla a
                    terceros. Nos centramos en la seguridad de nuestros clientes y sistemas, y algunas vulnerabilidades
                    tardan más en solucionarse que otras.
                  </li>
                  <li>
                    Proporcione una descripción clara y concisa de los pasos necesarios para reproducir cualquier
                    vulnerabilidad que envíe.
                  </li>
                  <li>
                    Proporcionar los detalles completos relacionados con el problema de seguridad, incluida la URL de
                    prueba de concepto (POC), así como los detalles de los sistemas donde se han realizado las pruebas.
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="bg-white p-6 rounded-lg shadow-sm"
              >
                <h3 className="text-xl font-semibold flex items-center gap-2 mb-4">
                  <XCircle className="h-6 w-6 text-red-500" />
                  No Hacer
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li>No cause daño a Karpentter, sus clientes, accionistas, socios o empleados.</li>
                  <li>
                    No realice ningún acto que pueda provocar una interrupción o detener alguno de los servicios de
                    Karpentter.
                  </li>
                  <li>
                    No participe en actividades ilegales ni en ningún acto que viole leyes o regulaciones
                    internacionales o federales o estatales.
                  </li>
                  <li>
                    No almacene, comparta, comprometa ni destruya ningún dato de Karpentter ni de clientes mientras
                    realiza actividades de investigación. Si encuentra información personal identificable (PII), debe
                    detenerse y notificar a Karpentter de inmediato.
                  </li>
                  <li>
                    No realice actividades fraudulentas ni complete transacciones financieras fraudulentas como parte de
                    su investigación.
                  </li>
                </ul>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="bg-white p-6 rounded-lg shadow-sm mt-6"
            >
              <h3 className="text-xl font-semibold mb-4">Vulnerabilidades fuera del alcance</h3>
              <p className="text-gray-700 mb-2">
                Los siguientes tipos de vulnerabilidades están fuera del alcance de este programa:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-gray-700">
                <li>Suplantación de identidad (phishing)</li>
                <li>Ingeniería social</li>
                <li>Evaluaciones de seguridad física</li>
                <li>Cualquier forma de ataque de denegación de servicio (DoS)</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="bg-white p-6 rounded-lg shadow-sm mt-6"
            >
              <h3 className="text-xl font-semibold mb-4">Pautas de presentación</h3>
              <p className="text-gray-700">
                Todas las posibles debilidades presentadas deben incluir suficiente información para reproducir y
                validar el problema. La documentación debe incluir un resumen detallado del problema, los objetivos, los
                pasos realizados, capturas de pantalla, las herramientas utilizadas y cualquier información que ayude a
                Karpentter durante el triaje.
              </p>
              <p className="text-gray-700 mt-4">
                Al seguir estas directrices y comunicar responsablemente cualquier vulnerabilidad de seguridad
                directamente a Karpentter, nos comprometemos a no emprender acciones legales en su contra. Karpentter se
                reserva sus derechos legales en caso de incumplimiento de las directrices del programa.
              </p>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} className="bg-blue-50 p-6 rounded-lg shadow-sm mt-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Reportar una vulnerabilidad</h3>
              <p className="text-gray-700 mb-4">
                Si eres investigador de seguridad y quieres reportar una vulnerabilidad, puedes contactarnos a través de
                nuestro correo electrónico dedicado:
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mt-4 border border-blue-200"
              >
                <Mail className="h-5 w-5 text-red-500" />
                <Link href="mailto:seguridad@karpentter.com" className="text-blue-600 hover:underline">
                  seguridad@karpentter.com
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="bg-gradient-to-br from-teal-50 to-green-50 rounded-xl p-8 shadow-sm"
        >
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-6">
            <AlertTriangle className="h-7 w-7 text-red-500" />
            <Link href="/avisos-de-seguridad" className="text-blue-600 hover:underline">
              Avisos de Seguridad
            </Link>
          </h2>
          <p className="text-gray-700">
            Aquí encontrarás información sobre los últimos ataques y vulnerabilidades detectadas.
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 shadow-sm"
        >
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-6">
            <Globe className="h-7 w-7 text-blue-500" />
            Consejos de seguridad en línea
          </h2>
          <p className="text-gray-700 mb-6">
            Nuestros expertos han reunido estos consejos para ayudarte a mantener tu información segura mientras vives
            tu vida en línea.
          </p>

          <div className="space-y-4">
            {onlineSecurityTips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.3 }}
                className="bg-white rounded-lg shadow-sm overflow-hidden border border-transparent hover:border-blue-200 transition-all duration-300"
              >
                <motion.button
                  className="w-full p-4 flex items-center justify-between text-left"
                  onClick={() => setExpandedTip(expandedTip === tip.id ? null : tip.id)}
                  whileHover={{ backgroundColor: "rgba(239, 246, 255, 0.6)" }}
                >
                  <div className="flex items-center gap-3">
                    {tip.icon}
                    <h3 className="font-semibold">{tip.title}</h3>
                  </div>
                  <div
                    className={`transform transition-transform duration-300 ${
                      expandedTip === tip.id ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-blue-500"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </motion.button>
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedTip === tip.id ? "auto" : 0,
                    opacity: expandedTip === tip.id ? 1 : 0,
                  }}
                  className="overflow-hidden"
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-4 pt-0 border-t border-gray-100">
                    <p className="text-gray-700">{tip.content}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-8 text-center shadow-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex justify-center mb-4"
          >
            <AlertTriangle className="h-10 w-10 text-red-500" />
          </motion.div>
          <h2 className="text-2xl font-semibold mb-4">Reportar Problemas de Seguridad</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Si sospechas de alguna actividad fraudulenta o identificas una posible vulnerabilidad de seguridad, por
            favor contáctanos inmediatamente a través de nuestro correo electrónico:
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mt-4 border border-red-200"
          >
            <Mail className="h-5 w-5 text-red-500" />
            <Link href="mailto:seguridad@karpentter.com" className="text-blue-600 hover:underline">
              seguridad@karpentter.com
            </Link>
          </motion.div>
          <p className="text-gray-700 mt-4">
            Agradecemos tu colaboración para mantener nuestros servicios seguros para todos los usuarios.
          </p>
        </motion.section>
      </motion.div>
    </Container>
  )
}
