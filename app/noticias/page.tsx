import type { Metadata } from "next"
import NoticiasContent from "@/components/noticias/noticias-content"

export const metadata: Metadata = {
  title: "Noticias y Actualizaciones | Karpentter",
  description:
    "Mantente al día con las últimas noticias sobre factura electrónica, fiscal, normas internacionales, auditorías, ciberseguridad, sistemas contables e IA.",
  keywords: "noticias, actualizaciones, factura electrónica, fiscal, auditorías, ciberseguridad, IA",
}

export default function NoticiasPage() {
  return (
    <main>
      <NoticiasContent />
    </main>
  )
}
