import TestimoniosContent from "@/components/testimonios/testimonios-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Testimonios | Karpentter Cloud Solutions",
  description:
    "Descubre lo que nuestros clientes dicen sobre nuestras soluciones y servicios. Historias reales de éxito y transformación.",
  keywords: ["testimonios", "clientes", "opiniones", "casos de éxito", "Karpentter"],
}

export default function TestimoniosPage() {
  return (
    <main>
      <TestimoniosContent />
    </main>
  )
}
