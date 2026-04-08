import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import ClientLayout from "./ClientLayout"
import "../styles/whatsapp-animation.css"
import "../styles/ia-animations.css"
import "../styles/noticias-animations.css"
import "../styles/noticia-detalle-animations.css"
import "../styles/compras-advanced-animations.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Karpentter Cloud Solutions",
  description: "Soluciones de contabilidad y gestión empresarial",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
