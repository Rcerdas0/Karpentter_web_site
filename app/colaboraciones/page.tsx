import ColaboracionesContent from "@/components/colaboraciones/colaboraciones-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Colaboraciones | Karpentter Cloud Solutions",
  description:
    "Conoce nuestras alianzas estratégicas con empresas, instituciones académicas y organizaciones internacionales.",
  keywords: ["colaboraciones", "alianzas", "partners", "Microsoft", "SAP", "academia", "Karpentter"],
}

export default function ColaboracionesPage() {
  return (
    <main>
      <ColaboracionesContent />
    </main>
  )
}
