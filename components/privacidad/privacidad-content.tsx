"use client"

import { useState } from "react"
import { Container } from "@/components/ui/container"
import TuPrivacidadSection from "./tu-privacidad-section"
import DeclaracionesPrivacidadSection from "./declaraciones-privacidad-section"
import CentroSeguridadSection from "./centro-seguridad-section"
import IAResponsableSection from "./ia-responsable-section"
import { useScrollTop } from "@/hooks/use-scroll-top"

export default function PrivacidadContent() {
  const [activeTab, setActiveTab] = useState("tu-privacidad")

  const tabs = [
    { id: "tu-privacidad", label: "Tu Privacidad" },
    { id: "declaraciones-privacidad", label: "Declaraciones de Privacidad" },
    { id: "centro-seguridad", label: "Centro de Seguridad" },
    { id: "ia-responsable", label: "IA Responsable" },
  ]

  useScrollTop()

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gray-100 py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Protegemos tu privacidad</h1>
            <p className="text-xl text-gray-700">
              A medida que la tecnología avanza, también lo hacen nuestras prácticas de privacidad. Mantenemos a
              nuestros clientes en el centro de nuestra innovación mientras creamos nuevas formas de mantener seguros a
              ti y a tus datos.
            </p>
          </div>
        </Container>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <Container>
          <div className="flex overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-4 text-sm md:text-base font-medium whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-b-2 border-blue-700 text-blue-700"
                    : "text-gray-600 hover:text-gray-900 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Container>
      </div>

      {/* Content Sections */}
      <Container>
        <div className="py-12">
          {activeTab === "tu-privacidad" && <TuPrivacidadSection />}
          {activeTab === "declaraciones-privacidad" && <DeclaracionesPrivacidadSection />}
          {activeTab === "centro-seguridad" && <CentroSeguridadSection />}
          {activeTab === "ia-responsable" && <IAResponsableSection />}
        </div>
      </Container>
    </div>
  )
}
