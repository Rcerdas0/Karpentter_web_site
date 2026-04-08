import type { Metadata } from "next"
import NominaGlobalContent from "@/components/consultoria/nomina-global-content"

export const metadata: Metadata = {
  title: "Nómina Global - Servicios de Consultoría | Karpentter",
  description:
    "Servicios profesionales de gestión de nómina global con tecnología SaaS avanzada. Procesamiento de nóminas, beneficios obligatorios y cumplimiento legal internacional.",
  keywords:
    "nómina global, procesamiento nómina, beneficios obligatorios, cumplimiento legal, recursos humanos, outsourcing nómina",
}

export default function NominaGlobalPage() {
  return <NominaGlobalContent />
}
