import type { Metadata } from "next"
import AuditoriaExternaContent from "@/components/consultoria/auditoria-externa-content"

export const metadata: Metadata = {
  title: "Auditoría Externa | Servicios de Consultoría | Karpentter",
  description:
    "Servicios profesionales de auditoría externa con tecnología avanzada. Auditorías financieras, operacionales y de cumplimiento con estándares internacionales.",
  keywords:
    "auditoría externa, auditoría financiera, consultoría, cumplimiento normativo, NIIF, SOX, auditoría operacional",
}

export default function AuditoriaExternaPage() {
  return <AuditoriaExternaContent />
}
