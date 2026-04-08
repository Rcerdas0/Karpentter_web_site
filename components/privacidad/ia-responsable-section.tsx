"use client"

import { useEffect, useRef, useState } from "react"
import {
  Brain,
  Users,
  Scale,
  ShieldCheck,
  Eye,
  Lock,
  ChevronRight,
  Lightbulb,
  Briefcase,
  CreditCard,
  BarChart,
  Bot,
  FileText,
  AlertCircle,
  Building,
  HandshakeIcon,
  Zap,
  LineChart,
  Shield,
  Sparkles,
} from "lucide-react"

export default function IAResponsableSection() {
  const [isClient, setIsClient] = useState(false)
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    setIsClient(true)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in")
            entry.target.classList.remove("opacity-0")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
    )

    sectionRefs.current.forEach((ref) => {
      if (ref) {
        ref.classList.add("opacity-0")
        observer.observe(ref)
      }
    })

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [])

  return (
    <div className="space-y-16">
      {/* Introducción con icono grande animado */}
      <div ref={(el) => (sectionRefs.current[0] = el)} className="transition-all duration-1000 ease-out">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
          <div className="bg-blue-100 p-6 rounded-full icon-pulse-glow flex-shrink-0">
            <Brain className="h-16 w-16 text-blue-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">IA Responsable</h2>
            <p className="text-gray-700 mb-4 text-lg text-justify">
              En Karpentter Cloud Solutions, nos guiamos por nuestros valores en todo lo que hacemos. Utilizamos IA para
              ayudarte a resolver tus problemas más urgentes y a tomar decisiones tecnológicas inteligentes.
            </p>
            <p className="text-gray-700 text-lg text-justify">
              Automatizamos y personalizamos tu experiencia para que logres más con menos esfuerzo, brindándote
              confianza en tus acciones y decisiones. Llevamos años trabajando con IA y la estamos integrando aún más en
              nuestra plataforma de tecnología para impulsar el éxito de tu negocio.
            </p>
          </div>
        </div>
      </div>

      {/* Imagen de personas con efecto de aparición */}
      <div ref={(el) => (sectionRefs.current[1] = el)} className="transition-all duration-1000 ease-out">
        <div className="rounded-xl overflow-hidden shadow-lg transform hover:scale-[1.01] transition-transform duration-500">
          <img
            src="/placeholder.svg?height=400&width=800&text=Equipo+colaborando+en+soluciones+de+IA"
            alt="Equipo colaborando en soluciones de IA"
            className="w-full h-auto object-cover"
          />
          <div className="bg-gradient-to-r from-blue-50 to-white p-6">
            <p className="text-gray-700 italic text-lg text-justify">
              Nuestros principios de IA responsable guían cómo operamos y escalamos nuestra plataforma experta impulsada
              por IA de manera responsable.
            </p>
          </div>
        </div>
      </div>

      {/* Desarrollo de principios */}
      <div ref={(el) => (sectionRefs.current[2] = el)} className="transition-all duration-1000 ease-out">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-purple-100 p-4 rounded-full icon-float">
            <Sparkles className="h-10 w-10 text-purple-600" />
          </div>
          <h3 className="text-2xl font-semibold">Desarrollo de nuestros principios</h3>
        </div>
        <p className="text-gray-700 mb-6 text-lg leading-relaxed text-justify">
          Al desarrollar nuestros principios de IA, los basamos en la confianza de los clientes y las partes
          interesadas, una filosofía que hemos practicado desde nuestra fundación. Para ello, un equipo
          multidisciplinario e interfuncional de Karpentter investigó los beneficios y los posibles riesgos de la IA
          identificados por el público, el mundo académico, los responsables políticos y los líderes del sector. Como
          resultado, nuestros principios se centran en cuestiones relevantes para nuestros productos y servicios, y
          están vinculados a nuestros objetivos más amplios de brindar a todos la oportunidad de prosperar y la
          responsabilidad corporativa.
        </p>
      </div>

      {/* Principios de IA con tarjetas animadas */}
      <div ref={(el) => (sectionRefs.current[3] = el)} className="transition-all duration-1000 ease-out">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-teal-100 p-4 rounded-full icon-rotate">
            <Shield className="h-10 w-10 text-teal-600" />
          </div>
          <h3 className="text-2xl font-semibold">Nuestros principios de IA responsable</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Principio 1 */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 card-hover-effect">
            <div className="flex flex-col items-center mb-6 text-center">
              <div className="bg-green-100 p-4 rounded-full mb-4 icon-float">
                <Briefcase className="h-10 w-10 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold">Impulsando la prosperidad</h4>
            </div>
            <p className="text-gray-700 text-center text-justify">
              Desarrollamos e implementamos IA para impulsar la prosperidad en todo el mundo para consumidores, pequeñas
              empresas y trabajadores autónomos.
            </p>
          </div>

          {/* Principio 2 */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 card-hover-effect">
            <div className="flex flex-col items-center mb-6 text-center">
              <div className="bg-purple-100 p-4 rounded-full mb-4 icon-float">
                <Users className="h-10 w-10 text-purple-600" />
              </div>
              <h4 className="text-xl font-semibold">Potenciando el talento humano</h4>
            </div>
            <p className="text-gray-700 text-center text-justify">
              Desarrollamos IA que trabaja en conjunto con las personas para ayudarlas a realizar mejor su trabajo.
            </p>
          </div>

          {/* Principio 3 */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 card-hover-effect">
            <div className="flex flex-col items-center mb-6 text-center">
              <div className="bg-blue-100 p-4 rounded-full mb-4 icon-float">
                <Scale className="h-10 w-10 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold">Justicia</h4>
            </div>
            <p className="text-gray-700 text-center text-justify">
              Nos esforzamos por utilizar la IA para mejorar la vida tecnológica de todos, incluidos aquellos que
              históricamente han sido excluidos del acceso a los servicios tecnológicos avanzados.
            </p>
          </div>

          {/* Principio 4 */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 card-hover-effect">
            <div className="flex flex-col items-center mb-6 text-center">
              <div className="bg-amber-100 p-4 rounded-full mb-4 icon-float">
                <ShieldCheck className="h-10 w-10 text-amber-600" />
              </div>
              <h4 className="text-xl font-semibold">Responsabilidad</h4>
            </div>
            <p className="text-gray-700 text-center text-justify">
              Seguimos un enfoque reflexivo para garantizar el uso responsable de nuestra IA.
            </p>
          </div>

          {/* Principio 5 */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 card-hover-effect">
            <div className="flex flex-col items-center mb-6 text-center">
              <div className="bg-teal-100 p-4 rounded-full mb-4 icon-float">
                <Eye className="h-10 w-10 text-teal-600" />
              </div>
              <h4 className="text-xl font-semibold">Transparencia</h4>
            </div>
            <p className="text-gray-700 text-center text-justify">
              Nos esforzamos por lograr el nivel adecuado de transparencia y explicabilidad en nuestra IA.
            </p>
          </div>

          {/* Principio 6 */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 card-hover-effect">
            <div className="flex flex-col items-center mb-6 text-center">
              <div className="bg-red-100 p-4 rounded-full mb-4 icon-float">
                <Lock className="h-10 w-10 text-red-600" />
              </div>
              <h4 className="text-xl font-semibold">Privacidad y seguridad</h4>
            </div>
            <p className="text-gray-700 text-center text-justify">
              Nuestro compromiso con la privacidad y la seguridad se extiende a nuestros sistemas de IA.
            </p>
          </div>
        </div>
      </div>

      {/* Sección de Impulsando la prosperidad */}
      <div ref={(el) => (sectionRefs.current[4] = el)} className="transition-all duration-1000 ease-out">
        <div className="bg-gradient-to-r from-green-50 to-white p-8 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
            <div className="bg-green-100 p-5 rounded-full icon-pulse-glow flex-shrink-0">
              <Briefcase className="h-14 w-14 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Impulsando la prosperidad</h3>
              <p className="text-gray-700 mb-6 text-lg text-justify">
                Desarrollamos e implementamos IA para impulsar la prosperidad en todo el mundo para consumidores,
                pequeñas empresas y trabajadores autónomos. Le brindamos acceso a soluciones tecnológicas avanzadas, le
                ayudamos a optimizar sus procesos y le ofrecemos información personalizada para que pueda tomar mejores
                decisiones empresariales.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 mb-6">
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <Zap className="h-6 w-6 text-yellow-500 mr-2 animate-pulse" />
              Vea cómo:
            </h4>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4 flex-shrink-0 mt-1 icon-float">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h5 className="text-lg font-medium mb-2">Acceso a soluciones avanzadas</h5>
                  <p className="text-gray-700 text-lg text-justify">
                    Puede ver ofertas de soluciones tecnológicas adaptadas a su negocio, evaluar su idoneidad y
                    seleccionar la mejor opción para optimizar sus recursos.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-green-100 p-3 rounded-full mr-4 flex-shrink-0 mt-1 icon-float">
                  <Lightbulb className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h5 className="text-lg font-medium mb-2">Optimice sus procesos</h5>
                  <p className="text-gray-700 text-lg text-justify">
                    La IA permite la automatización inteligente de procesos, permitiéndole enfocarse en lo que realmente
                    importa para su negocio.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-purple-100 p-3 rounded-full mr-4 flex-shrink-0 mt-1 icon-float">
                  <BarChart className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h5 className="text-lg font-medium mb-2">Obtenga información valiosa</h5>
                  <p className="text-gray-700 text-lg text-justify">
                    Con base en los datos de su empresa, utilizamos IA para predecir tendencias y comportamientos. Esto
                    le ayuda a tomar decisiones con confianza, como si puede expandir su negocio, invertir en nueva
                    tecnología o diversificar sus servicios.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de Potenciando el talento humano */}
      <div ref={(el) => (sectionRefs.current[5] = el)} className="transition-all duration-1000 ease-out">
        <div className="bg-gradient-to-r from-purple-50 to-white p-8 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
            <div className="bg-purple-100 p-5 rounded-full icon-pulse-glow flex-shrink-0">
              <Users className="h-14 w-14 text-purple-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Potenciando el talento humano</h3>
              <p className="text-gray-700 mb-6 text-lg">
                Desarrollamos IA que trabaja en conjunto con las personas para ayudarlas a realizar mejor su trabajo.
                Gran parte de nuestra IA funciona como sistemas de apoyo a la toma de decisiones, ayudando tanto a
                nuestros clientes como a nuestros expertos tecnológicos a tomar decisiones acertadas. También utilizamos
                la IA para simplificar las tareas repetitivas, automatizando así la carga de trabajo, para que los
                clientes puedan centrarse en su trabajo favorito y ser más productivos.
              </p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-md mb-8 transform hover:scale-[1.01] transition-transform duration-500">
            <img
              src="/placeholder.svg?height=300&width=800&text=Colaboradores+trabajando+juntos"
              alt="Colaboradores trabajando juntos"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 mb-6">
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <Zap className="h-6 w-6 text-yellow-500 mr-2 animate-pulse" />
              Vea cómo:
            </h4>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-purple-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 p-3 rounded-full mr-3 icon-float">
                    <Bot className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h5 className="text-lg font-medium">Conéctese con expertos</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  La IA lo conecta con el mejor experto disponible según sus necesidades y las capacidades del experto.
                </p>
              </div>

              <div className="bg-red-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-red-100 p-3 rounded-full mr-3 icon-float">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <h5 className="text-lg font-medium">Detectar errores</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  La IA detecta posibles errores en sus procesos para que los expertos los revisen, ahorrando tiempo y
                  recursos valiosos.
                </p>
              </div>

              <div className="bg-amber-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-amber-100 p-3 rounded-full mr-3 icon-float">
                    <FileText className="h-6 w-6 text-amber-600" />
                  </div>
                  <h5 className="text-lg font-medium">Eliminar el trabajo pesado</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  La IA genera automáticamente resúmenes completos de las interacciones con los clientes para los
                  agentes de soporte. Esto mejora la experiencia del cliente al brindar continuidad y reducir los
                  tiempos de respuesta.
                </p>
              </div>

              <div className="bg-teal-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-teal-100 p-3 rounded-full mr-3 icon-float">
                    <Building className="h-6 w-6 text-teal-600" />
                  </div>
                  <h5 className="text-lg font-medium">Automatizar tareas de gestión</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Nuestras herramientas de IA te ayudan a crear y gestionar proyectos según tu sector, objetivos y
                  necesidades específicas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de Justicia */}
      <div ref={(el) => (sectionRefs.current[6] = el)} className="transition-all duration-1000 ease-out">
        <div className="bg-gradient-to-r from-blue-50 to-white p-8 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
            <div className="bg-blue-100 p-5 rounded-full icon-pulse-glow flex-shrink-0">
              <Scale className="h-14 w-14 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Justicia</h3>
              <p className="text-gray-700 mb-6 text-lg">
                Nos esforzamos por utilizar la IA para mejorar la vida tecnológica de todos, incluidos aquellos que
                históricamente han sido excluidos del acceso a los servicios tecnológicos avanzados. A medida que la IA
                se integra cada vez más en nuestra vida diaria, reconocemos su potencial para causar impactos no
                deseados o perjudiciales. A través de nuestra gobernanza interna, nos esforzaremos por abordar dichos
                impactos en las experiencias que ofrecemos con nuestra IA.
              </p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-md mb-8 transform hover:scale-[1.01] transition-transform duration-500">
            <img
              src="/placeholder.svg?height=300&width=800&text=Pequeño+empresario+frente+a+su+negocio"
              alt="Pequeño empresario"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 mb-6">
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <Zap className="h-6 w-6 text-yellow-500 mr-2 animate-pulse" />
              Vea cómo:
            </h4>

            <p className="text-gray-700 mb-8 text-lg">
              Karpentter cree que la tecnología ayuda a democratizar los servicios tecnológicos. La IA facilita la
              igualdad de oportunidades para las pequeñas empresas y los consumidores, dándoles el control para que
              tengan acceso a las herramientas, los servicios y la experiencia tecnológica que les ayudarán a prosperar.
            </p>

            <div className="space-y-8">
              <div className="bg-blue-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 p-3 rounded-full mr-3 icon-float">
                    <CreditCard className="h-6 w-6 text-green-600" />
                  </div>
                  <h5 className="text-lg font-medium">Acceso a soluciones avanzadas</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Muchas pequeñas empresas tienen dificultades para acceder a soluciones tecnológicas avanzadas que
                  necesitan porque pueden carecer de los recursos o conocimientos necesarios. Karpentter utiliza IA para
                  analizar las necesidades específicas de cada negocio, lo que nos permite ofrecer soluciones
                  personalizadas a pequeñas empresas, que a menudo no reciben la atención necesaria de los proveedores
                  tradicionales.
                </p>
              </div>

              <div className="bg-purple-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-100 p-3 rounded-full mr-3 icon-float">
                    <HandshakeIcon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h5 className="text-lg font-medium">Asociación en IA</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Ninguna empresa puede afrontar los desafíos de la IA responsable por sí sola. Nos enorgullece
                  colaborar con organizaciones que trabajan con instituciones académicas, la sociedad civil, la
                  industria y los medios de comunicación para abordar las preguntas más importantes y complejas sobre el
                  futuro de la IA mediante el debate, la investigación y la educación.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de Responsabilidad */}
      <div ref={(el) => (sectionRefs.current[7] = el)} className="transition-all duration-1000 ease-out">
        <div className="bg-gradient-to-r from-amber-50 to-white p-8 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
            <div className="bg-amber-100 p-5 rounded-full icon-pulse-glow flex-shrink-0">
              <ShieldCheck className="h-14 w-14 text-amber-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Responsabilidad</h3>
              <p className="text-gray-700 mb-6 text-lg">
                Seguimos un enfoque reflexivo para garantizar el uso responsable de nuestra IA. Implementamos nuestros
                principios de IA mediante un modelo de gobernanza diseñado para identificar riesgos y prevenir posibles
                daños. Nuestro enfoque multidisciplinario de gobernanza incluye revisión interna, supervisión ejecutiva
                a través de nuestro Comité de Gobernanza de IA, capacitación de empleados y canales para la
                retroalimentación de las partes interesadas.
              </p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-md mb-8 transform hover:scale-[1.01] transition-transform duration-500">
            <img
              src="/placeholder.svg?height=300&width=800&text=Equipo+de+gobernanza+de+IA+en+reunión"
              alt="Equipo de gobernanza de IA"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 mb-6">
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <Zap className="h-6 w-6 text-yellow-500 mr-2 animate-pulse" />
              Vea cómo:
            </h4>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-3 icon-float">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <h5 className="text-lg font-medium">Comité de Gobernanza de IA</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Mantiene la supervisión a nivel ejecutivo del programa de IA de Karpentter y brinda orientación
                  estratégica y responsabilidad por nuestro uso de IA en los niveles más altos.
                </p>
              </div>

              <div className="bg-teal-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-teal-100 p-3 rounded-full mr-3 icon-float">
                    <Eye className="h-6 w-6 text-teal-600" />
                  </div>
                  <h5 className="text-lg font-medium">Revisión interna de la IA</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Hemos diseñado un enfoque reflexivo para revisar nuestro uso de IA que ayuda a implementar prácticas
                  de IA responsables.
                </p>
              </div>

              <div className="bg-purple-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-100 p-3 rounded-full mr-3 icon-float">
                    <Brain className="h-6 w-6 text-purple-600" />
                  </div>
                  <h5 className="text-lg font-medium">Compromiso de los empleados</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Concientizamos a los empleados sobre la IA responsable mediante capacitaciones y foros internos.
                </p>
              </div>

              <div className="bg-red-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-red-100 p-3 rounded-full mr-3 icon-float">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <h5 className="text-lg font-medium">Comentario</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Los miembros del público pueden brindar comentarios, hacer preguntas o plantear inquietudes sobre
                  nuestros principios o prácticas de IA responsable comunicándose con nuestro equipo de Integridad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de Transparencia */}
      <div ref={(el) => (sectionRefs.current[8] = el)} className="transition-all duration-1000 ease-out">
        <div className="bg-gradient-to-r from-teal-50 to-white p-8 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
            <div className="bg-teal-100 p-5 rounded-full icon-pulse-glow flex-shrink-0">
              <Eye className="h-14 w-14 text-teal-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Transparencia</h3>
              <p className="text-gray-700 mb-6 text-lg">
                Nos esforzamos por lograr el nivel adecuado de transparencia y explicabilidad en nuestra IA. Al tomar
                esta decisión, tenemos en cuenta el uso previsto de nuestra IA y el impacto en nuestros clientes. En
                algunos casos, ofrecemos una explicación de los factores que influyen en nuestras decisiones sobre la IA
                dentro de la experiencia del producto.
              </p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-md mb-8 transform hover:scale-[1.01] transition-transform duration-500">
            <img
              src="/placeholder.svg?height=300&width=800&text=Usuario+trabajando+con+tecnología+IA"
              alt="Usuario con computadora"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 mb-6">
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <Zap className="h-6 w-6 text-yellow-500 mr-2 animate-pulse" />
              Vea cómo:
            </h4>

            <div className="space-y-8">
              <div className="bg-teal-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <h5 className="text-lg font-medium mb-4 flex items-center">
                  <LineChart className="h-6 w-6 text-teal-600 mr-2" />
                  Las explicaciones orientadas al cliente le ayudan a comprender los resultados
                </h5>
                <p className="text-gray-700 text-lg ml-4 border-l-2 border-teal-200 pl-4">
                  Si tiene dudas sobre alguna recomendación de nuestros sistemas de IA, le brindamos una explicación de
                  los factores que influyeron en la sugerencia.
                </p>
                <p className="text-gray-700 text-lg ml-4 border-l-2 border-teal-200 pl-4 mt-3">
                  Nuestras herramientas ofrecen explicaciones personalizadas y concisas del "por qué" detrás de las
                  recomendaciones y decisiones tecnológicas.
                </p>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <h5 className="text-lg font-medium mb-4 flex items-center">
                  <Brain className="h-6 w-6 text-blue-600 mr-2" />
                  Las explicaciones internas ayudan a nuestros constructores de modelos
                </h5>
                <p className="text-gray-700 text-lg ml-4 border-l-2 border-blue-200 pl-4">
                  Nuestra iniciativa de inteligencia artificial explicable ayuda a nuestros desarrolladores de modelos a
                  comprender sus modelos a un nivel más profundo y determinar qué datos impulsan los resultados del
                  modelo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de Privacidad y seguridad */}
      <div ref={(el) => (sectionRefs.current[9] = el)} className="transition-all duration-1000 ease-out">
        <div className="bg-gradient-to-r from-red-50 to-white p-8 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
            <div className="bg-red-100 p-5 rounded-full icon-pulse-glow flex-shrink-0">
              <Lock className="h-14 w-14 text-red-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Privacidad y seguridad</h3>
              <p className="text-gray-700 mb-6 text-lg">
                Nuestro compromiso con la privacidad y la seguridad se extiende a nuestros sistemas de IA. Protegemos
                sus datos personales y empresariales con los más altos estándares de seguridad, garantizando que su
                información esté siempre protegida mientras utilizamos la IA para mejorar nuestros servicios.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 mb-6">
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <Zap className="h-6 w-6 text-yellow-500 mr-2 animate-pulse" />
              Vea cómo:
            </h4>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-3 icon-float">
                    <ShieldCheck className="h-6 w-6 text-blue-600" />
                  </div>
                  <h5 className="text-lg font-medium">Protección de datos</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Implementamos medidas de seguridad avanzadas para proteger sus datos contra accesos no autorizados y
                  violaciones de seguridad.
                </p>
              </div>

              <div className="bg-green-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 p-3 rounded-full mr-3 icon-float">
                    <Lock className="h-6 w-6 text-green-600" />
                  </div>
                  <h5 className="text-lg font-medium">Cifrado de extremo a extremo</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Utilizamos cifrado de extremo a extremo para proteger la información sensible durante la transmisión y
                  el almacenamiento.
                </p>
              </div>

              <div className="bg-purple-50 rounded-xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-100 p-3 rounded-full mr-3 icon-float">
                    <Eye className="h-6 w-6 text-purple-600" />
                  </div>
                  <h5 className="text-lg font-medium">Control de acceso</h5>
                </div>
                <p className="text-gray-700 text-lg">
                  Implementamos controles de acceso estrictos para garantizar que solo el personal autorizado pueda
                  acceder a los datos utilizados por nuestros sistemas de IA.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA final */}
      <div ref={(el) => (sectionRefs.current[10] = el)} className="transition-all duration-1000 ease-out">
        <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl p-10 text-center shadow-md transform hover:scale-[1.01] transition-transform duration-500">
          <h3 className="text-2xl font-semibold mb-6">
            Descubra cómo estamos construyendo un futuro de IA responsable
          </h3>
          <button className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-lg shadow-lg hover:shadow-xl animate-pulse-slow">
            Explora nuestra gobernanza de IA
            <ChevronRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
