import type { Metadata } from "next"
import ContactContent from "@/components/contact/contact-content"

export const metadata: Metadata = {
  title: "Contacto | Karpentter Cloud Solutions",
  description:
    "Ponte en contacto con nuestro equipo de expertos. Estamos aquí para ayudarte con todas tus necesidades de gestión empresarial y contabilidad.",
  keywords: "contacto, soporte, ayuda, Karpentter, gestión empresarial, contabilidad",
}

export default function ContactPage() {
  return (
    <main>
      <ContactContent />
    </main>
  )
}
