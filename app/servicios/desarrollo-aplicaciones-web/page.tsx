import type { Metadata } from "next"
import DesarrolloAplicacionesWebContent from "@/components/servicios/desarrollo-aplicaciones-web-content"

export const metadata: Metadata = {
  title: "Desarrollo de Aplicaciones Web Personalizadas | Karpentter - Soluciones a Medida",
  description:
    "Desarrollamos aplicaciones web personalizadas adaptadas a tus procesos empresariales. Complementa la automatización con Karpentter mediante soluciones web a medida que optimizan tu flujo de trabajo.",
  keywords:
    "desarrollo aplicaciones web, software personalizado, aplicaciones a medida, desarrollo web empresarial, Karpentter desarrollo, automatización procesos, soluciones web personalizadas",
}

export default function DesarrolloAplicacionesWebPage() {
  return <DesarrolloAplicacionesWebContent />
}
