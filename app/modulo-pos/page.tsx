import type { Metadata } from "next"
import { PosContent } from "@/components/pos/pos-content"

export const metadata: Metadata = {
  title: "POS Avanzado - Karpentter | Punto de Venta para Todas las Industrias",
  description:
    "Sistema POS avanzado de Karpentter adaptado para retail, restaurantes, hoteles y más. Gestión completa de ventas con tecnología de vanguardia.",
  keywords: "POS, punto de venta, retail, restaurantes, hoteles, sistema de ventas, Karpentter",
}

export default function ModuloPosPage() {
  return <PosContent />
}
