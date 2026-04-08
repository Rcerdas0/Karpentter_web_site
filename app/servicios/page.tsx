import type { Metadata } from "next"
import ServiciosContent from "@/components/servicios/servicios-content"

export const metadata: Metadata = {
  title: "Servicios | Karpentter - Soluciones Contables y Tributarias Integrales",
  description:
    "Descubre nuestros servicios completos: Karpentter Lite para profesionales, Karpentter Enterprise para empresas, auditoría externa y nómina global. Soluciones competitivas en Costa Rica.",
  keywords:
    "servicios contables, software contable, Karpentter Lite, Karpentter Enterprise, auditoría externa, nómina global, tributario, Costa Rica",
}

export default function ServiciosPage() {
  return (
    <main>
      <ServiciosContent />
    </main>
  )
}
