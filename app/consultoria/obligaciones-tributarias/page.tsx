import type { Metadata } from "next"
import ObligacionesTributariasContent from "@/components/consultoria/obligaciones-tributarias-content"

export const metadata: Metadata = {
  title: "Obligaciones Tributarias y Asesoría Fiscal | Karpentter",
  description:
    "Servicios especializados de asesoría fiscal y cumplimiento de obligaciones tributarias en toda América. Declaraciones, retenciones, facturación electrónica y más.",
  keywords:
    "obligaciones tributarias, asesoría fiscal, declaraciones fiscales, impuestos, América, Costa Rica, México, Colombia",
}

export default function ObligacionesTributariasPage() {
  return <ObligacionesTributariasContent />
}
