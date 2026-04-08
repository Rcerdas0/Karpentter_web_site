import type { Metadata } from "next"
import KarpentterEnterpriseContent from "@/components/servicios/karpentter-enterprise-content"

export const metadata: Metadata = {
  title: "Karpentter Enterprise - Solución Empresarial Completa | Karpentter",
  description:
    "Descubre Karpentter Enterprise, nuestra solución empresarial más completa para grandes organizaciones. ERP, contabilidad avanzada, múltiples sucursales y más.",
  keywords:
    "Karpentter Enterprise, ERP empresarial, contabilidad empresarial, gestión empresarial, software empresarial Costa Rica",
}

export default function KarpentterEnterprisePage() {
  return <KarpentterEnterpriseContent />
}
