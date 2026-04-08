import type { Metadata } from "next"
import ServiciosContabilidadContent from "@/components/consultoria/servicios-contabilidad-content"

export const metadata: Metadata = {
  title: "Servicios de Contabilidad | Karpentter",
  description:
    "Servicios de contabilidad profesionales con cobertura en más de 20 países de América. Informes financieros, revisión de ventas y registros especializados.",
}

export default function ServiciosContabilidadPage() {
  return <ServiciosContabilidadContent />
}
