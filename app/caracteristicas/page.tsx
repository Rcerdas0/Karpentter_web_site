import type { Metadata } from "next"
import CaracteristicasContent from "@/components/caracteristicas/caracteristicas-content"

export const metadata: Metadata = {
  title: "Características | Karpentter Cloud Solutions",
  description:
    "Descubre todas las características y funcionalidades avanzadas de Karpentter, el software de gestión empresarial más completo de Costa Rica.",
  keywords: "características, funcionalidades, software empresarial, gestión, contabilidad, facturación, inventarios",
}

export default function CaracteristicasPage() {
  return (
    <main>
      <CaracteristicasContent />
    </main>
  )
}
