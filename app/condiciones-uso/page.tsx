import type { Metadata } from "next"
import CondicionesUsoContent from "@/components/condiciones-uso/condiciones-uso-content"

export const metadata: Metadata = {
  title: "Condiciones de Uso | Karpentter",
  description: "Términos y condiciones de uso del sitio web de Karpentter. Lea nuestras políticas y acuerdos legales.",
}

export default function CondicionesUsoPage() {
  return <CondicionesUsoContent />
}
