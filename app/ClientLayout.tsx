"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [submenuAbierto, setSubmenuAbierto] = useState(null)

  // Escuchar eventos personalizados para comunicación entre componentes
  useEffect(() => {
    const handleSubmenuChange = (event) => {
      setSubmenuAbierto(event.detail.submenu)
    }

    window.addEventListener("submenuChange", handleSubmenuChange)
    return () => {
      window.removeEventListener("submenuChange", handleSubmenuChange)
    }
  }, [])

  return (
    <>
      <Header />
      <div className={`${submenuAbierto ? "mt-[216px]" : "mt-[72px]"}`}>{children}</div>
      <Footer />
    </>
  )
}
