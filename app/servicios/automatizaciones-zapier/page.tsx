import type { Metadata } from "next"
import AutomatizacionesZapierContent from "@/components/servicios/automatizaciones-zapier-content"

export const metadata: Metadata = {
  title: "Automatizaciones con Zapier | Karpentter - Conecta y Automatiza tus Procesos",
  description:
    "Descubre cómo Karpentter te ayuda a automatizar procesos empresariales con Zapier. Conecta tu software contable con más de 5,000 aplicaciones y optimiza tu flujo de trabajo.",
  keywords:
    "automatizaciones Zapier, integración software contable, automatización procesos, Karpentter Zapier, conectar aplicaciones, flujo de trabajo automatizado",
}

export default function AutomatizacionesZapierPage() {
  return <AutomatizacionesZapierContent />
}
