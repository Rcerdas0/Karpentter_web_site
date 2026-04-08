import type { Metadata } from "next"
import MantenimientoContent from "@/components/servicios/mantenimiento-content"

export const metadata: Metadata = {
  title: "Servicios de Mantenimiento | Karpentter Cloud Solutions",
  description:
    "Servicios profesionales de mantenimiento para sistemas Karpentter. Soporte técnico, actualizaciones, monitoreo y optimización continua.",
  keywords: "mantenimiento software, soporte técnico, actualizaciones sistema, monitoreo, optimización, Karpentter",
}

export default function MantenimientoPage() {
  return <MantenimientoContent />
}
