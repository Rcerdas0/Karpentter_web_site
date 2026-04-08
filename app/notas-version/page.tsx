import type { Metadata } from "next"
import NotasVersionContent from "@/components/notas-version/notas-version-content"

export const metadata: Metadata = {
  title: "Notas de la versión | Karpentter",
  description:
    "Descubre las últimas actualizaciones y mejoras en los servicios y productos de Karpentter. Mantente al día con todas nuestras novedades.",
}

export default function NotasVersionPage() {
  return <NotasVersionContent />
}
