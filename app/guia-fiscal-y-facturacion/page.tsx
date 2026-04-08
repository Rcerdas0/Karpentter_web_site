import type { Metadata } from "next"
import GuiaFiscalContent from "@/components/guia-fiscal/guia-fiscal-content"

export const metadata: Metadata = {
  title: "Guía Fiscal y Facturación | Karpentter",
  description:
    "Explora los portales oficiales antes de presentar tus impuestos. Mantén el control de tus obligaciones fiscales y de facturación electrónica.",
  keywords:
    "guía fiscal, facturación electrónica, impuestos, declaraciones, hacienda, SAT, DIAN, portales oficiales, obligaciones fiscales",
}

export default function GuiaFiscalPage() {
  return <GuiaFiscalContent />
}
