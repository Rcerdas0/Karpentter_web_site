import type { Metadata } from "next"
import LegalContent from "@/components/legal/legal-content"

export const metadata: Metadata = {
  title: "Información Legal | Karpentter",
  description:
    "Información legal básica de Karpentter Cloud Solutions, incluyendo patentes, marcas registradas, derechos de autor y más.",
}

export default function LegalPage() {
  return <LegalContent />
}
