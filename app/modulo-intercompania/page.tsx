import type { Metadata } from "next"
import { IntercompaniaContent } from "@/components/intercompania/intercompania-content"

export const metadata: Metadata = {
  title: "Módulo Intercompañía - Control y Conciliación | Karpentter",
  description:
    "Gestiona y concilia transacciones entre compañías relacionadas con nuestro módulo intercompañía. Control integral de CxC y CxP, conciliación automática y reportes consolidados.",
  keywords:
    "módulo intercompañía, conciliación automática, transacciones entre compañías, CxC intercompañía, CxP intercompañía, consolidación, Karpentter",
  openGraph: {
    title: "Módulo Intercompañía - Control y Conciliación | Karpentter",
    description:
      "Gestiona y concilia transacciones entre compañías relacionadas con nuestro módulo intercompañía. Control integral de CxC y CxP, conciliación automática y reportes consolidados.",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Módulo Intercompañía - Control y Conciliación | Karpentter",
    description:
      "Gestiona y concilia transacciones entre compañías relacionadas con nuestro módulo intercompañía. Control integral de CxC y CxP, conciliación automática y reportes consolidados.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://karpentter.com/modulo-intercompania",
  },
}

export default function IntercompaniaPage() {
  return <IntercompaniaContent />
}
