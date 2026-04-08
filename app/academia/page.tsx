import type { Metadata } from "next"
import AcademiaContent from "@/components/academia/academia-content"

export const metadata: Metadata = {
  title: "Academia Karpentter | Próximamente",
  description:
    "Plataforma educativa especializada en sistemas, legal, financiero, contabilidad, fiscal y laboral para toda la región donde Karpentter ofrece servicios.",
}

export default function AcademiaPage() {
  return <AcademiaContent />
}
