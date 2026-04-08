import type { Metadata } from "next"
import { CajaContent } from "@/components/caja/caja-content"

export const metadata: Metadata = {
  title: "Módulo de Caja - Karpentter | Control Total de Flujo de Efectivo",
  description:
    "Sistema avanzado de gestión de caja con control de ingresos, egresos, caja chica y reportes en tiempo real. Optimiza tu flujo de efectivo con Karpentter.",
  keywords: "módulo de caja, gestión de efectivo, caja chica, control de ingresos, egresos, flujo de caja, Karpentter",
}

export default function ModuloCajaPage() {
  return <CajaContent />
}
