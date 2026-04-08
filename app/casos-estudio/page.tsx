import CasosEstudioContent from "@/components/casos/casos-estudio-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Casos de Estudio | Karpentter Cloud Solutions",
  description:
    "Descubre cómo nuestras soluciones han transformado los negocios de nuestros clientes con resultados excepcionales.",
  keywords: ["casos de estudio", "éxito", "transformación digital", "soluciones financieras", "Karpentter"],
}

export default function CasosEstudioPage() {
  return (
    <main>
      <CasosEstudioContent />
    </main>
  )
}
