import type { Metadata } from "next"
import KarpentterFeContent from "@/components/servicios/karpentter-fe-content"

export const metadata: Metadata = {
  title: "Karpentter Fe - Facturación Electrónica | Solución Básica para Profesionales",
  description:
    "Karpentter Fe es la solución básica de facturación electrónica para profesionales independientes. Emite todos los documentos legales en América con 1 usuario. Personaliza y automatiza tus facturas electrónicas.",
  keywords:
    "Karpentter Fe, facturación electrónica, profesionales independientes, documentos legales América, automatización facturas, personalización facturas electrónicas",
}

export default function KarpentterFePage() {
  return <KarpentterFeContent />
}
