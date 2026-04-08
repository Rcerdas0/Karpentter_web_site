import type { Metadata } from "next"
import SoporteContent from "@/components/soporte/soporte-content"

export const metadata: Metadata = {
  title: "Información y Soporte | Karpentter",
  description:
    "Centro de soporte y atención al cliente de Karpentter. Encuentra respuestas a tus preguntas y recibe ayuda personalizada.",
  keywords: "soporte, ayuda, atención al cliente, FAQ, documentación, guías",
}

export default function SoportePage() {
  return (
    <main>
      <SoporteContent />
    </main>
  )
}
