import type { Metadata } from "next"
import ContabilidadContent from "@/components/contabilidad/contabilidad-content"

export const metadata: Metadata = {
  title: "Módulo de Contabilidad General | KArpentter - Sistema Contable Avanzado",
  description:
    "Sistema de contabilidad integral con cumplimiento NIIF y USGAAP. Estados financieros automatizados, conciliación fiscal, contabilidad de rentas de capital y libros legales.",
  keywords:
    "contabilidad general, NIIF, USGAAP, estados financieros, conciliación fiscal, libros contables, asientos contables, catálogo de cuentas",
  openGraph: {
    title: "Módulo de Contabilidad General | KArpentter",
    description:
      "Sistema de contabilidad integral con cumplimiento NIIF y USGAAP. Estados financieros automatizados y conciliación fiscal.",
    type: "website",
  },
}

export default function ContabilidadPage() {
  return <ContabilidadContent />
}
