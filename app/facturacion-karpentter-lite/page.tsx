import FacturacionContent from "@/components/facturacion/facturacion-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Facturación con Karpentter Lite | Karpentter Cloud Solutions",
  description:
    "Emite, envía y resguarda facturas electrónicas ilimitadas — 100% válidas ante Hacienda — sin complicaciones contables.",
}

export default function FacturacionPage() {
  return <FacturacionContent />
}
