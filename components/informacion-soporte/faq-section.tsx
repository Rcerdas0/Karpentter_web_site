"use client"

import { useState, useMemo, useEffect } from "react"
import { motion } from "framer-motion"
import { Search } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: "¿Qué es la facturación electrónica?",
    answer:
      "La facturación electrónica es un sistema digital que permite la emisión de comprobantes fiscales digitales. Este sistema reemplaza las facturas en papel, ofreciendo una alternativa más eficiente, segura y ecológica para documentar transacciones comerciales.",
  },
  {
    question: "¿Quiénes deben usar factura electrónica?",
    answer:
      "Los requisitos para facturación electrónica varían según el país:\n\n- Costa Rica: La Dirección General de Tributación establece obligatoriedad para profesionales del sector salud, contable, financiero-administrativo, legal, ingeniería, arquitectura, informática, meteorología, química, publicidad y periodismo.\n\n- Panamá: La DGI requiere su uso para contribuyentes con ingresos brutos anuales iguales o superiores a $1,000,000 o con establecimientos en Zona Libre de Colón.\n\n- Colombia: La DIAN obliga a todos los contribuyentes declarantes de IVA y con ingresos superiores a 2,500 UVT.\n\n- México: El SAT requiere factura electrónica (CFDI) para personas físicas con actividad empresarial y personas morales.\n\n- Guatemala: La SAT establece su uso para contribuyentes calificados como especiales y aquellos con ventas anuales superiores a Q150,000.\n\n- El Salvador: Es obligatoria para grandes contribuyentes y opcional para medianos y pequeños.\n\nKarpentter Lite mantiene actualizados a sus usuarios sobre los requisitos específicos de cada país donde opera.",
  },
  {
    question: "¿Cuáles son los beneficios de la facturación electrónica?",
    answer:
      "La facturación electrónica ofrece múltiples beneficios como: reducción de costos operativos, menor uso de papel, eliminación de errores manuales, mayor seguridad en el almacenamiento de documentos, automatización de procesos contables, facilidad para cumplir con obligaciones fiscales, y contribución al medio ambiente.",
  },
  {
    question: "¿Cómo puedo integrar mi sistema con Karpentter?",
    answer:
      "Para integrar tu sistema con Karpentter, ofrecemos diversas opciones: API REST que permite conectar cualquier sistema a nuestra plataforma, conectores específicos para sistemas populares, servicio de integración personalizada para casos especiales, y soporte técnico durante todo el proceso de integración.",
  },
  {
    question: "¿Qué formatos de factura electrónica soporta Karpentter?",
    answer:
      "Karpentter soporta múltiples formatos de factura electrónica cumpliendo con las regulaciones de cada país donde operamos, incluyendo: XML para Costa Rica y México, JSON para Panamá, UBL 2.1 XML para Colombia, XML CFDI para Guatemala, y DTE XML para El Salvador. Nuestro sistema se mantiene actualizado con las últimas normativas fiscales.",
  },
  {
    question: "¿Cómo asegura Karpentter la validez legal de las facturas?",
    answer:
      "Karpentter garantiza la validez legal de las facturas mediante: certificación digital que cumple con estándares de cada país, validación en tiempo real con autoridades fiscales, generación de documentos según requisitos legales específicos, timbrado fiscal cuando es requerido, y almacenamiento seguro según normativas de conservación documental.",
  },
  {
    question: "¿Qué pasa si hay cambios en las regulaciones fiscales?",
    answer:
      "Ante cambios en regulaciones fiscales: nuestro equipo legal monitorea constantemente modificaciones normativas, implementamos actualizaciones automáticas del sistema, nos certificamos con anticipación para nuevos requisitos, notificamos oportunamente a los usuarios sobre cambios relevantes, y ofrecemos capacitación sobre nuevas funcionalidades relacionadas con cambios regulatorios.",
  },
  {
    question: "¿Puedo emitir facturas electrónicas en distintos países?",
    answer:
      "Sí, Karpentter permite emitir facturas electrónicas en múltiples países desde una única plataforma. Nuestro sistema está diseñado para adaptarse a las regulaciones específicas de cada país donde operamos, incluyendo Costa Rica, Panamá, Colombia, México, Guatemala y El Salvador, facilitando la gestión fiscal internacional para empresas con presencia regional.",
  },
]

export function FAQSection() {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  // Reset active question when toggling show all
  useEffect(() => {
    setActiveQuestion(null)
  }, [showAll])

  // Filter FAQs based on search term
  const filteredFaqs = useMemo(() => {
    if (!searchTerm.trim()) return faqs

    const term = searchTerm.toLowerCase()
    return faqs.filter((faq) => faq.question.toLowerCase().includes(term) || faq.answer.toLowerCase().includes(term))
  }, [searchTerm])

  // Determine which FAQs to display
  const displayedFaqs = useMemo(() => {
    if (searchTerm.trim()) return filteredFaqs
    return showAll ? faqs : faqs.slice(0, 4)
  }, [filteredFaqs, showAll, searchTerm])

  // Function to highlight search terms in text
  const highlightText = (text: string, term: string) => {
    if (!term.trim()) return text

    const parts = text.split(new RegExp(`(${term})`, "gi"))
    return parts.map((part, i) =>
      part.toLowerCase() === term.toLowerCase() ? (
        <span key={i} className="bg-yellow-200">
          {part}
        </span>
      ) : (
        part
      ),
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Preguntas Frecuentes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Encuentra respuestas rápidas a las preguntas más comunes sobre nuestros servicios de facturación
            electrónica.
          </p>
        </motion.div>

        {/* Search box */}
        <div className="max-w-2xl mx-auto mb-8 relative">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar preguntas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          </div>
          {searchTerm.trim() && filteredFaqs.length === 0 && (
            <p className="text-gray-600 text-center mt-4">No se encontraron resultados para "{searchTerm}"</p>
          )}
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {/* FAQ items */}
          {displayedFaqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-sm"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setActiveQuestion(activeQuestion === index ? null : index)}
              >
                <h3 className="text-lg font-medium text-gray-800">
                  {searchTerm.trim() ? highlightText(faq.question, searchTerm) : faq.question}
                </h3>
                <span className="ml-4">
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      activeQuestion === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              {activeQuestion === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-4"
                >
                  <p className="text-gray-600 whitespace-pre-line">
                    {searchTerm.trim() ? highlightText(faq.answer, searchTerm) : faq.answer}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}

          {/* Toggle button - only show if not searching */}
          {!searchTerm.trim() && faqs.length > 4 && (
            <div className="text-center mt-8">
              {showAll ? (
                <button
                  onClick={() => setShowAll(false)}
                  className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition duration-300 inline-flex items-center"
                >
                  Ver menos preguntas
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                  </svg>
                </button>
              ) : (
                <button
                  onClick={() => setShowAll(true)}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition duration-300 inline-flex items-center"
                >
                  Ver más preguntas
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
