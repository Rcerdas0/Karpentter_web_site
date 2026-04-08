import type { Metadata } from "next"
import CoroContent from "@/components/servicios/coro-content"

export const metadata: Metadata = {
  title: "Ciberseguridad con Coro | Karpentter",
  description:
    "Karpentter es socio oficial de Coro Cybersecurity. Protege tu empresa con soluciones avanzadas de ciberseguridad, email security y protección contra amenazas.",
  keywords: "ciberseguridad, Coro Cybersecurity, email security, protección empresarial, Karpentter socio",
}

export default function CiberseguridadCoroPage() {
  return <CoroContent />
}
