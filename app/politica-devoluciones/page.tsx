import type { Metadata } from "next"
import PoliticaDevolucionesContent from "@/components/politica-devoluciones/politica-devoluciones-content"

export const metadata: Metadata = {
  title: "Política de Devoluciones | Karpentter Cloud Solutions",
  description:
    "Conozca nuestra política de devoluciones y garantías para los servicios y productos ofrecidos por Karpentter Cloud Solutions.",
}

export default function PoliticaDevolucionesPage() {
  return <PoliticaDevolucionesContent />
}
