import type { Metadata } from "next"
import DerechosAutorContent from "@/components/legal/derechos-autor/derechos-autor-content"

export const metadata: Metadata = {
  title: "Derechos de Autor | Karpentter Cloud Solutions",
  description: "Información sobre los derechos de autor y propiedad intelectual de Karpentter Cloud Solutions.",
}

export default function DerechosAutorPage() {
  return <DerechosAutorContent />
}
