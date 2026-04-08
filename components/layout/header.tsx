"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronUp, ChevronDown, Menu, X, Star } from "lucide-react"
import { traducciones } from "@/utils/translations"
import { cn } from "@/lib/utils"

export default function Header() {
  const [idioma, setIdioma] = useState("es")
  const [mostrarEncabezado, setMostrarEncabezado] = useState(true)
  const [submenuAbierto, setSubmenuAbierto] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const ultimoScroll = useRef(0)
  const t = traducciones[idioma] || traducciones.es

  const cambiarIdioma = () => setIdioma(idioma === "es" ? "en" : "es")

  useEffect(() => {
    const manejarScroll = () => {
      const scrollActual = window.scrollY
      setMostrarEncabezado(scrollActual < ultimoScroll.current || scrollActual < 50)
      ultimoScroll.current = scrollActual
    }

    window.addEventListener("scroll", manejarScroll)
    return () => {
      window.removeEventListener("scroll", manejarScroll)
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (submenuAbierto && !event.target.closest(".submenu-container")) {
        setSubmenuAbierto(null)
      }
    }

    document.addEventListener("click", handleClickOutside)
    return () => {
      document.removeEventListener("click", handleClickOutside)
    }
  }, [submenuAbierto])

  const toggleSubmenu = (submenu) => {
    setSubmenuAbierto((prevSubmenu) => (prevSubmenu === submenu ? null : submenu))
  }

  const navLinks = [
    { key: "inicio", label: t.encabezado.nav.inicio, href: "/" },
    { key: "acerca", label: t.encabezado.nav.acerca, href: "/about-us", submenu: "sobreNosotros" },
    { key: "servicios", label: t.encabezado.nav.servicios, href: "/servicios", submenu: "servicios" },
    { key: "caracteristicas", label: t.encabezado.nav.caracteristicas, href: "/caracteristicas" },
    { key: "beneficios", label: t.encabezado.nav.beneficios, href: "/beneficios", submenu: "beneficios" },
    { key: "noticias", label: t.encabezado.nav.noticias, href: "/noticias" },
    { key: "info", label: t.encabezado.nav.info, href: "/informacion-soporte" },
    { key: "contacto", label: t.encabezado.nav.contacto, href: "/contact" },
  ]

  // Emitir evento personalizado cuando cambia el submenu
  useEffect(() => {
    const event = new CustomEvent("submenuChange", {
      detail: { submenu: submenuAbierto },
    })
    window.dispatchEvent(event)
  }, [submenuAbierto])

  // Function to update labels with trademark symbol
  const updateLabelWithTrademark = (label) => {
    if (typeof label === "string" && label.includes("QuickTax")) {
      return label.replace("QuickTax", "QuickTax™")
    }
    return label
  }

  // Function to update items in submenus with trademark symbol
  const updateSubmenuItemsWithTrademark = (submenus) => {
    if (!submenus) return submenus

    return submenus.map((column) => ({
      ...column,
      items: column.items.map((item) => {
        if (typeof item === "string") {
          return updateLabelWithTrademark(item)
        } else if (item && item.label) {
          return { ...item, label: updateLabelWithTrademark(item.label) }
        }
        return item
      }),
    }))
  }

  // Replace the mock getRouteFromString function with this:
  const getRouteFromString = (str) => {
    if (str === "Servicios de Contabilidad") {
      return "/consultoria/servicios-contabilidad"
    }
    if (str === "Auditoria Externa") {
      return "/consultoria/auditoria-externa"
    }
    if (str === "Nómina Global") {
      return "/consultoria/nomina-global"
    }
    if (str === "Obligaciones Tributarias") {
      return "/consultoria/obligaciones-tributarias"
    }
    if (str === "Spambrella") {
      return "/servicios/spambrella"
    }
    if (str === "Zapier" || str === "Automatizaciones con Zapier") {
      return "/servicios/automatizaciones-zapier"
    }
    if (str === "Coro Cybersecurity" || str === "Ciberseguridad con Coro") {
      return "/servicios/ciberseguridad-coro"
    }
    if (str === "Karpentter Fe" || str === "Karpentter Fe - Facturación Electrónica") {
      return "/servicios/karpentter-fe"
    }
    if (str === "Karpentter Lite" || str === "Karpentter Lite - Solución Completa") {
      return "/que-es-karpentter-lite"
    }
    if (str === "Desarrollo de Aplicaciones Web" || str === "Aplicaciones Web Personalizadas") {
      return "/servicios/desarrollo-aplicaciones-web"
    }
    // Rutas de Soporte
    if (str === "Capacitación" || str === "Training") {
      return "/academia"
    }
    if (str === "Actualizaciones" || str === "Updates") {
      return "/notas-version"
    }
    if (str === "Soporte 24/7" || str === "24/7 Support") {
      return "/informacion-soporte"
    }
    // Rutas adicionales de servicios
    if (str === "Karpentter Enterprise") {
      return "/servicios/karpentter-enterprise"
    }
    if (str === "Mantenimiento" || str === "Maintenance") {
      return "/servicios/mantenimiento"
    }
    // Add other specific routes as needed
    return `#${str.toLowerCase().replace(/\s+/g, "-")}`
  }

  const trackSubmenuClick = (label) => console.log(`Submenu click tracked: ${label}`)
  const toggleFavorite = (item) => console.log(`Favorite toggled: ${item}`)
  const addToBreadcrumb = (label) => console.log(`Added to breadcrumb: ${label}`)

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 bg-white text-black py-4 px-6 flex items-center justify-between shadow-md transition-transform duration-300 z-50",
          mostrarEncabezado ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Image
              src="/logo-karpentter-4k.png"
              alt="Karpentter Cloud Solutions Logo"
              width={240}
              height={60}
              quality={100}
              priority={true}
              className="h-12 w-auto transition-transform duration-200 hover:scale-105"
            />
          </Link>
          <div className="flex items-center gap-4">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden hover:bg-[#2FB8EC]/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6 text-[#0A2C56]" /> : <Menu className="h-6 w-6 text-[#0A2C56]" />}
              <span className="sr-only">Menu</span>
            </Button>

            {/* Desktop navigation */}
            <nav className="hidden xl:flex gap-4">
              {navLinks.map((link) => (
                <div key={link.key} className="relative submenu-container">
                  {link.submenu ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleSubmenu(link.submenu)
                      }}
                      className="hover:underline underline-offset-4 flex items-center hover:text-[#2FB8EC] transition-colors"
                    >
                      {updateLabelWithTrademark(link.label)}
                      {submenuAbierto === link.submenu ? (
                        <ChevronUp className="ml-1 h-4 w-4" />
                      ) : (
                        <ChevronDown className="ml-1 h-4 w-4" />
                      )}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="hover:underline underline-offset-4 hover:text-[#2FB8EC] transition-colors"
                      onClick={() => setSubmenuAbierto(null)}
                    >
                      {updateLabelWithTrademark(link.label)}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
            <Button variant="ghost" onClick={cambiarIdioma} className="text-sm">
              {idioma === "es" ? "EN" : "ES"}
            </Button>
            <Button variant="outline" className="text-sm hidden sm:inline-flex hover:text-[#2FB8EC] transition-colors">
              {t.encabezado.ingresar}
            </Button>
            <Button variant="default" className="text-sm bg-[#0A2C56] hover:bg-[#2FB8EC] text-white transition-colors">
              {t.encabezado.crearCuenta}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 bg-white z-40 xl:hidden transition-transform duration-300 transform",
          mobileMenuOpen && mostrarEncabezado ? "translate-y-0" : "-translate-y-full",
          "pt-20 px-6 overflow-y-auto",
        )}
      >
        <nav className="flex flex-col gap-4 py-6">
          {navLinks.map((link) => (
            <div key={link.key} className="border-b border-gray-100 pb-3">
              {link.submenu ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleSubmenu(link.submenu)
                  }}
                  className="flex items-center justify-between w-full py-2 hover:text-[#2FB8EC] transition-colors"
                >
                  <span className="text-[#0A2C56] font-medium">{updateLabelWithTrademark(link.label)}</span>
                  {submenuAbierto === link.submenu ? (
                    <ChevronUp className="h-4 w-4 text-[#2FB8EC]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#0A2C56]" />
                  )}
                </button>
              ) : (
                <Link
                  href={link.href}
                  className="block py-2 text-[#0A2C56] hover:text-[#2FB8EC] transition-colors font-medium"
                  onClick={() => {
                    setSubmenuAbierto(null)
                    setMobileMenuOpen(false)
                  }}
                >
                  {updateLabelWithTrademark(link.label)}
                </Link>
              )}

              {/* Mobile submenu */}
              {submenuAbierto === link.submenu && (
                <div className="pl-4 mt-2 space-y-4 border-l-2 border-[#2FB8EC]">
                  {updateSubmenuItemsWithTrademark(
                    (() => {
                      let submenuData = t.submenus[link.submenu]

                      // Apply the same updates as desktop
                      if (submenuData) {
                        submenuData = submenuData.map((column) => {
                          if (column.title === "Consultoría" || column.title === "Consultancy") {
                            return {
                              ...column,
                              items: [
                                "Servicios de Contabilidad",
                                "Auditoria Externa",
                                "Nómina Global",
                                "Obligaciones Tributarias",
                              ],
                            }
                          }
                          if (column.title === "Implementación" || column.title === "Implementation") {
                            return {
                              ...column,
                              items: ["Karpentter Enterprise", "Karpentter Lite", "Karpentter Fe", "Spambrella"],
                            }
                          }
                          if (column.title === "Desarrollo" || column.title === "Development") {
                            return {
                              ...column,
                              items: [
                                "Desarrollo de Aplicaciones Web",
                                "Automatizaciones con Zapier",
                                "Ciberseguridad con Coro",
                              ],
                            }
                          }
                          return column
                        })
                      }
                      return submenuData
                    })(),
                  )?.map((column, columnIndex) => (
                    <div key={columnIndex} className="mb-4">
                      <h4 className="font-semibold text-[#0A2C56] mb-2 text-sm uppercase tracking-wide">
                        {column.title}
                      </h4>
                      <ul className="space-y-2">
                        {column.items.map((item, itemIndex) => (
                          <li key={itemIndex}>
                            <Link
                              href={typeof item === "string" ? getRouteFromString(item) : item.href || "#"}
                              className="block py-1 text-gray-600 hover:text-[#2FB8EC] transition-colors text-sm"
                              title={typeof item === "string" ? `Ir a ${item}` : item.description || item.label}
                              onClick={() => {
                                setSubmenuAbierto(null)
                                setMobileMenuOpen(false)
                                trackSubmenuClick(typeof item === "string" ? item : item.label)
                                addToBreadcrumb(typeof item === "string" ? item : item.label)
                              }}
                            >
                              {typeof item === "string"
                                ? item.replace(/SAP/g, "Karpentter Lite")
                                : item.label.replace(/SAP/g, "Karpentter Lite")}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Desktop submenu */}
      {submenuAbierto && (
        <div
          className={cn(
            "fixed top-[72px] left-0 right-0 bg-white shadow-md py-8 z-40 transition-transform duration-300 hidden xl:block",
            mostrarEncabezado ? "translate-y-0" : "-translate-y-full",
          )}
        >
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {(() => {
              let submenuData = updateSubmenuItemsWithTrademark(t.submenus[submenuAbierto])

              // Update consultoría section
              if (submenuData) {
                submenuData = submenuData.map((column) => {
                  if (column.title === "Consultoría" || column.title === "Consultancy") {
                    return {
                      ...column,
                      items: [
                        "Servicios de Contabilidad",
                        "Auditoria Externa",
                        "Nómina Global",
                        "Obligaciones Tributarias",
                      ],
                    }
                  }
                  if (column.title === "Implementación" || column.title === "Implementation") {
                    return {
                      ...column,
                      items: ["Karpentter Enterprise", "Karpentter Lite", "Karpentter Fe", "Spambrella"],
                    }
                  }
                  if (column.title === "Desarrollo" || column.title === "Development") {
                    return {
                      ...column,
                      items: [
                        "Desarrollo de Aplicaciones Web",
                        "Automatizaciones con Zapier",
                        "Ciberseguridad con Coro",
                      ],
                    }
                  }
                  return column
                })
              }

              return submenuData?.map((column, columnIndex) => (
                <div key={columnIndex} className="space-y-4">
                  <h3 className="font-semibold text-lg">{column.title}</h3>
                  <ul className="space-y-2">
                    {column.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        <Link
                          href={typeof item === "string" ? getRouteFromString(item) : item.href || "#"}
                          title={typeof item === "string" ? `Ir a ${item}` : item.description || item.label}
                          className="hover:underline text-gray-600 flex items-center gap-2 py-1 px-2 rounded transition-colors hover:bg-gray-50"
                          onClick={() => {
                            setSubmenuAbierto(null)
                            trackSubmenuClick(typeof item === "string" ? item : item.label)
                            addToBreadcrumb(typeof item === "string" ? item : item.label)
                          }}
                        >
                          <div className="flex items-center justify-between group">
                            <span>
                              {typeof item === "string"
                                ? item === "Zapier"
                                  ? "Automatizaciones con Zapier"
                                  : item === "Coro Cybersecurity"
                                    ? "Ciberseguridad con Coro"
                                    : item === "Karpentter Fe"
                                      ? "Karpentter Fe - Facturación Electrónica"
                                      : item === "Karpentter Lite"
                                        ? "Karpentter Lite - Solución Completa"
                                        : item === "Desarrollo de Aplicaciones Web"
                                          ? "Aplicaciones Web Personalizadas"
                                          : item.replace(/SAP/g, "Karpentter Lite")
                                : item.label === "Zapier"
                                  ? "Automatizaciones con Zapier"
                                  : item.label === "Coro Cybersecurity"
                                    ? "Ciberseguridad con Coro"
                                    : item.label === "Karpentter Fe"
                                      ? "Karpentter Fe - Facturación Electrónica"
                                      : item.label === "Karpentter Lite"
                                        ? "Karpentter Lite - Solución Completa"
                                        : item.label === "Desarrollo de Aplicaciones Web"
                                          ? "Aplicaciones Web Personalizadas"
                                          : item.label.replace(/SAP/g, "Karpentter Lite")}
                            </span>
                            <button
                              onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                toggleFavorite(item)
                              }}
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Star className="h-3 w-3" />
                            </button>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            })()}
          </div>
        </div>
      )}
    </>
  )
}
