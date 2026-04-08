import PrivacidadContent from "@/components/privacidad/privacidad-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Privacidad | Karpentter Cloud Solutions",
  description:
    "Conozca cómo Karpentter Cloud Solutions protege su privacidad y gestiona sus datos personales. Información sobre nuestras prácticas de privacidad y seguridad.",
}

export default function PrivacidadPage() {
  return <PrivacidadContent />
}
