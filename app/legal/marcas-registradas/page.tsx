import type { Metadata } from "next"
import MarcasRegistradasContent from "@/components/legal/marcas-registradas/marcas-registradas-content"

export const metadata: Metadata = {
  title: "Marcas Registradas | Karpentter",
  description:
    "Información sobre las marcas registradas de Karpentter Cloud Solutions, S.R.L. y las directrices para su uso.",
}

export default function MarcasRegistradasPage() {
  return <MarcasRegistradasContent />
}
