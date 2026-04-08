import SpambrellaContent from "@/components/servicios/spambrella-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Spambrella | Protección de Correo Electrónico | Karpentter",
  description:
    "Karpentter es socio oficial de Spambrella. Ofrecemos soluciones avanzadas de seguridad de correo electrónico para proteger su empresa contra spam, phishing, malware y otras amenazas.",
  keywords: [
    "Spambrella",
    "seguridad correo electrónico",
    "protección email",
    "anti-spam",
    "anti-phishing",
    "ciberseguridad",
    "Karpentter",
    "socio Spambrella",
  ],
}

export default function SpambrellaPage() {
  return (
    <main>
      <SpambrellaContent />
    </main>
  )
}
