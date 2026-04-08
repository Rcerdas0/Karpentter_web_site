"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { ExternalLink, ChevronLeft, ChevronRight, AlertCircle, FileText, Building, User, Info } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useScrollTop } from "@/hooks/use-scroll-top"
import { ExternalLinkModal } from "@/components/ui/external-link-modal"

// Definición de tipos
type CountryInfo = {
  id: string
  label: string
  flag: string
}

type PortalInfo = {
  name: string
  url: string
  description?: string
}

type CountryData = {
  taxPortal: PortalInfo
  eInvoicing: PortalInfo
  declarations: PortalInfo
  notes: string
}

export default function GuiaFiscalContent() {
  const [selectedCountry, setSelectedCountry] = useState("cr")
  const tabsContainerRef = useRef<HTMLDivElement>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [externalUrl, setExternalUrl] = useState("")

  // Usar el hook para scroll al inicio
  useScrollTop()

  // Efecto adicional para asegurar que la página se cargue al inicio
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Scroll al inicio cuando cambia el país seleccionado
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [selectedCountry])

  // Función para desplazar las pestañas horizontalmente
  const scrollTabs = (direction: "left" | "right") => {
    if (tabsContainerRef.current) {
      const scrollAmount = direction === "left" ? -200 : 200
      tabsContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      })
    }
  }

  // Manejador para enlaces externos
  const handleExternalLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault()
    setExternalUrl(url)
    setModalOpen(true)
  }

  // Función para continuar a la URL externa
  const handleConfirmNavigation = () => {
    window.open(externalUrl, "_blank", "noopener,noreferrer")
    setModalOpen(false)
  }

  // Lista de países
  const countries: CountryInfo[] = [
    { id: "cr", label: "Costa Rica", flag: "🇨🇷" },
    { id: "gt", label: "Guatemala", flag: "🇬🇹" },
    { id: "sv", label: "El Salvador", flag: "🇸🇻" },
    { id: "hn", label: "Honduras", flag: "🇭🇳" },
    { id: "ni", label: "Nicaragua", flag: "🇳🇮" },
    { id: "pa", label: "Panamá", flag: "🇵🇦" },
    { id: "mx", label: "México", flag: "🇲🇽" },
    { id: "co", label: "Colombia", flag: "🇨🇴" },
    { id: "do", label: "Rep. Dominicana", flag: "🇩🇴" },
    { id: "pe", label: "Perú", flag: "🇵🇪" },
    { id: "cl", label: "Chile", flag: "🇨🇱" },
    { id: "uy", label: "Uruguay", flag: "🇺🇾" },
    { id: "br", label: "Brasil", flag: "🇧🇷" },
    { id: "us", label: "Estados Unidos", flag: "🇺🇸" },
    { id: "ca", label: "Canadá", flag: "🇨🇦" },
  ]

  // Datos por país con enlaces actualizados
  const countryData: Record<string, CountryData> = {
    cr: {
      taxPortal: {
        name: "ATV – Administración Tributaria Virtual",
        url: "https://atv.hacienda.go.cr/ATVLogin.aspx",
        description: "Portal Contribuyente",
      },
      eInvoicing: {
        name: 'Micrositio "Comprobante Electrónico"',
        url: "https://www.hacienda.go.cr/ComprobanteElectronico/",
      },
      declarations: {
        name: "Mis Declaraciones (IVA D-104, Renta D-101, etc.) dentro de ATV",
        url: "https://atv.hacienda.go.cr/ATVLogin.aspx",
      },
      notes:
        'Para independientes, PYMES y grandes empresas es el mismo portal; cambia el formulario que se habilita en el menú "Declarar".',
    },
    gt: {
      taxPortal: {
        name: "Portal SAT",
        url: "https://portal.sat.gob.gt/",
        description: "Portal SAT",
      },
      eInvoicing: {
        name: "FEL – Factura Electrónica en Línea",
        url: "https://fel.sat.gob.gt/",
      },
      declarations: {
        name: "Declaraguate",
        url: "https://declaraguate.sat.gob.gt/",
      },
      notes: 'Independientes usan "Pequeño contribuyente"; PYMES y grandes – ISR y IVA general.',
    },
    sv: {
      taxPortal: {
        name: "Ministerio de Hacienda / DGII",
        url: "https://declaracionenlinea.mh.gob.sv/",
        description: "Declaraciones en Línea",
      },
      eInvoicing: {
        name: "DTE – Documentos Tributarios Electrónicos",
        url: "https://portaldte.mh.gob.sv/",
      },
      declarations: {
        name: "Declaraciones en línea",
        url: "https://declaracionenlinea.mh.gob.sv/",
      },
      notes: 'El régimen "Emprendedores" usa el mismo Portal DTE, pero con tope anual de ingresos.',
    },
    hn: {
      taxPortal: {
        name: "Oficina Virtual SAR",
        url: "https://portal.sar.gob.hn/",
        description: "Oficina Virtual Tributaria",
      },
      eInvoicing: {
        name: "Factura Electrónica SAR",
        url: "https://portal.sar.gob.hn/FacturaElectronica",
      },
      declarations: {
        name: "Declaraciones ISR/IVA dentro de la misma Oficina Virtual",
        url: "https://portal.sar.gob.hn/",
      },
      notes: 'Profesionales pueden optar por "Régimen Simplificado" (Art. 105‐C Ley ISR).',
    },
    ni: {
      taxPortal: {
        name: "DGI Servicios en Línea",
        url: "https://dgienlinea.dgi.gob.ni/",
        description: "DGI En Línea",
      },
      eInvoicing: {
        name: "Timbre Fiscal / Validación de XML",
        url: "https://timbrefiscal.dgi.gob.ni/",
      },
      declarations: {
        name: "Formulario F-01 (IR) y IVA en Servicios en Línea",
        url: "https://dgienlinea.dgi.gob.ni/",
      },
      notes: 'Independientes con tope C$ 8 millones acceden al "Régimen Facultativo".',
    },
    pa: {
      taxPortal: {
        name: "e-Tax 2.0 (DGI-MEF)",
        url: "https://etax2.mef.gob.pa/",
        description: "eTax 2",
      },
      eInvoicing: {
        name: "Sistema de Factura Electrónica",
        url: "https://dgi.mef.gob.pa/factura-electronica",
      },
      declarations: {
        name: "Declaraciones de ITBMS/Renta dentro de eTax 2.0",
        url: "https://etax2.mef.gob.pa/",
      },
      notes: 'Contribuyentes Menores usan el módulo "RUC-Simplificado".',
    },
    mx: {
      taxPortal: {
        name: "SAT – Oficina Virtual",
        url: "https://www.sat.gob.mx/",
        description: "Servicio de Administración Tributaria",
      },
      eInvoicing: {
        name: "CFDI / Comprobantes Fiscales",
        url: "https://www.sat.gob.mx/personas/comprobantes-fiscales",
      },
      declarations: {
        name: "Declaraciones",
        url: "https://www.sat.gob.mx/",
        description: '"Presenta tu declaración"',
      },
      notes: "Régimen RESICO (Art. 113-E LISR) – independientes; Declarasat para PYMES.",
    },
    co: {
      taxPortal: {
        name: "DIAN MUISCA",
        url: "https://muisca.dian.gov.co/",
        description: "Muisca",
      },
      eInvoicing: {
        name: "Facturador Electrónico Gratuito",
        url: "https://www.dian.gov.co/Transaccional/Paginas/Facturador-Electronico.aspx",
      },
      declarations: {
        name: "MUISCA",
        url: "https://muisca.dian.gov.co/",
      },
      notes: 'Independientes = "No responsables de IVA" (Arts. 499-505 ET); PYMES usan RST.',
    },
    do: {
      taxPortal: {
        name: "DGII Oficina Virtual",
        url: "https://ofi.virtual.dgii.gov.do/",
        description: "DGII",
      },
      eInvoicing: {
        name: "e-CF – Comprobante Fiscal Electrónico",
        url: "https://ecf.dgii.gov.do/",
      },
      declarations: {
        name: "Oficina Virtual DGII",
        url: "https://ofi.virtual.dgii.gov.do/",
      },
      notes: "Régimen Simplificado de Tributación (RST) – independientes.",
    },
    pe: {
      taxPortal: {
        name: "SUNAT – Clave SOL",
        url: "https://www.sunat.gob.pe/",
        description: "SUNAT",
      },
      eInvoicing: {
        name: "SEE – Sistema de Emisión Electrónica",
        url: "https://www.sunat.gob.pe/factura-electronica/",
      },
      declarations: {
        name: "Clave SOL (Mis Declaraciones y Pago)",
        url: "https://www.sunat.gob.pe/",
      },
      notes: "Nuevo RUS (D.S. 162-2019-EF) para independientes; PYMES usan Régimen MYPE.",
    },
    cl: {
      taxPortal: {
        name: "SII – Portal de Servicios",
        url: "https://www.sii.cl/",
        description: "Servicio de Impuestos Internos",
      },
      eInvoicing: {
        name: "Factura Electrónica (SII)",
        url: "https://www.sii.cl/factura_electronica/",
      },
      declarations: {
        name: "Portal MiSII: declaraciones F29/F22",
        url: "https://www.sii.cl/",
      },
      notes: '"Régimen ProPyme" (Art. 14 D 8) para independientes y PYMES.',
    },
    uy: {
      taxPortal: {
        name: "DGI Servicios en Línea",
        url: "https://www.dgi.gub.uy/",
        description: "DGI Servicios",
      },
      eInvoicing: {
        name: "CFE – Comprobante Fiscal Electrónico",
        url: "https://portalefactura.dgi.gub.uy/",
      },
      declarations: {
        name: "Servicios en Línea DGI",
        url: "https://www.dgi.gub.uy/",
      },
      notes: "Monotributo Mides para independientes; IVA mensual para PYMES.",
    },
    br: {
      taxPortal: {
        name: "e-CAC Receita Federal",
        url: "https://cav.receita.fazenda.gov.br/",
        description: "Receita Federal",
      },
      eInvoicing: {
        name: "Portal Nacional NF-e",
        url: "https://www.nfe.fazenda.gov.br/portal/principal.aspx",
      },
      declarations: {
        name: "e-CAC Receita Federal",
        url: "https://cav.receita.fazenda.gov.br/",
      },
      notes: '"Simples Nacional" Lei Complementar 123/2006 hasta R$ 4,8 M.',
    },
    us: {
      taxPortal: {
        name: "IRS e-Services / Business e-file",
        url: "https://www.irs.gov/e-file-providers",
        description: "Servicio de Impuestos Internos",
      },
      eInvoicing: {
        name: "– (CFDI/NF-e no aplica; use software o proveedores autorizados)",
        url: "https://www.irs.gov/e-file-providers",
      },
      declarations: {
        name: "IRS e-Services / Business e-file",
        url: "https://www.irs.gov/e-file-providers",
      },
      notes: "Schedule C (Form 1040) para self-employed; Form 1120-S/1065-B para PYMES.",
    },
    ca: {
      taxPortal: {
        name: "CRA – My Business Account",
        url: "https://www.canada.ca/en/revenue-agency/services/e-services/e-services-businesses/business-account.html",
        description: "Gobierno de Canadá",
      },
      eInvoicing: {
        name: "– (comprobantes electrónicos a través de proveedores o POS certificados)",
        url: "https://www.canada.ca/en/revenue-agency/services/e-services/e-services-businesses/business-account.html",
      },
      declarations: {
        name: "GST/HST NETFILE & Corporate Tax e-File dentro de la misma cuenta",
        url: "https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services.html",
      },
      notes: "Self-employment report = T2125; PYMES → T2.",
    },
  }

  // Función para renderizar un enlace externo
  const renderLink = (info: PortalInfo) => {
    return (
      <div>
        <a
          href={info.url}
          onClick={(e) => handleExternalLinkClick(e, info.url)}
          className="text-blue-600 hover:text-blue-800 hover:underline flex items-center"
        >
          {info.name}
          <ExternalLink className="ml-1 h-3 w-3 flex-shrink-0" />
        </a>
        {info.description && <p className="text-sm text-gray-600 mt-1">{info.description}</p>}
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero section */}
      <div className="relative bg-[#1a2f5a] text-white py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src="/abstract-financial-grid.png" alt="Fondo abstracto" fill className="object-cover" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Guía Fiscal y Facturación</h1>
          <p className="text-xl md:text-2xl max-w-3xl opacity-90">
            Enlaces oficiales para trámites tributarios en cada país
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-lg text-gray-700 mb-6">
            Accede a los portales tributarios, sistemas de factura electrónica y plataformas para presentación de
            declaraciones en cada país donde Karpentter ofrece servicios.
          </p>
          <p className="text-lg text-gray-700">
            Selecciona tu país para ver los enlaces oficiales relevantes para profesionales independientes, PYMES y
            grandes empresas.
          </p>
        </div>

        <Tabs defaultValue="cr" value={selectedCountry} onValueChange={setSelectedCountry}>
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-6">
              <div className="flex-shrink-0">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1a2f5a] mb-2">Enlaces oficiales por país</h2>
                <p className="text-gray-600 max-w-xl">
                  Selecciona tu país para ver los portales tributarios relevantes
                </p>
              </div>

              <div className="relative flex items-center w-full lg:w-auto max-w-full">
                <button
                  onClick={() => scrollTabs("left")}
                  className="absolute left-0 z-10 flex-shrink-0 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors duration-200"
                  aria-label="Desplazar países a la izquierda"
                >
                  <ChevronLeft className="h-5 w-5 text-gray-600" />
                  <span className="sr-only">Países anteriores</span>
                </button>

                <div
                  ref={tabsContainerRef}
                  className="w-full max-w-full overflow-x-auto scrollbar-hide px-10"
                  style={{
                    WebkitOverflowScrolling: "touch",
                    msOverflowStyle: "none",
                    scrollbarWidth: "none",
                  }}
                >
                  <TabsList className="inline-flex space-x-1 bg-gray-100 p-1 rounded-lg cursor-grab active:cursor-grabbing">
                    {countries.map((country) => (
                      <TabsTrigger
                        key={country.id}
                        value={country.id}
                        className={`rounded-md px-3 py-1 text-sm whitespace-nowrap ${
                          selectedCountry === country.id ? "bg-[#1a2f5a] text-white" : "text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        <span className="mr-1">{country.flag}</span> {country.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                <button
                  onClick={() => scrollTabs("right")}
                  className="absolute right-0 z-10 flex-shrink-0 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors duration-200"
                  aria-label="Desplazar países a la derecha"
                >
                  <ChevronRight className="h-5 w-5 text-gray-600" />
                  <span className="sr-only">Más países</span>
                </button>
              </div>
            </div>
          </div>

          {countries.map((country) => (
            <TabsContent key={country.id} value={country.id} className="animate-in fade-in-50 duration-300">
              <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                <div className="bg-[#1a2f5a] text-white p-4 flex items-center">
                  <span className="text-2xl mr-2">{country.flag}</span>
                  <h3 className="text-xl font-semibold">{country.label}</h3>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                      <h4 className="font-semibold text-[#1a2f5a] mb-2 flex items-center">
                        <FileText className="h-5 w-5 mr-2" />
                        Portal Tributario
                      </h4>
                      {renderLink(countryData[country.id].taxPortal)}
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                      <h4 className="font-semibold text-[#1a2f5a] mb-2 flex items-center">
                        <FileText className="h-5 w-5 mr-2" />
                        Facturación Electrónica
                      </h4>
                      {renderLink(countryData[country.id].eInvoicing)}
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                      <h4 className="font-semibold text-[#1a2f5a] mb-2 flex items-center">
                        <FileText className="h-5 w-5 mr-2" />
                        Declaraciones en Línea
                      </h4>
                      {renderLink(countryData[country.id].declarations)}
                    </div>
                  </div>

                  <div className="bg-amber-50 p-4 rounded-lg border border-amber-100 mb-6">
                    <h4 className="font-semibold text-[#1a2f5a] mb-2 flex items-center">
                      <Info className="h-5 w-5 mr-2" />
                      Observaciones de uso
                    </h4>
                    <p className="text-gray-700">{countryData[country.id].notes}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <h4 className="font-semibold text-[#1a2f5a] mb-3 flex items-center">
                    <User className="h-5 w-5 mr-2 text-blue-500" />
                    Profesionales Independientes
                  </h4>
                  <p className="text-gray-700 text-sm">
                    Dirígete al enlace de tu país → busca en el menú el régimen simplificado, monotributo o RESICO. Allí
                    podrás presentar IVA y renta simplificada y habilitar la factura electrónica básica.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <h4 className="font-semibold text-[#1a2f5a] mb-3 flex items-center">
                    <Building className="h-5 w-5 mr-2 text-green-500" />
                    PYMES
                  </h4>
                  <p className="text-gray-700 text-sm">
                    Usa el mismo portal, pero selecciona el régimen general ("IVA mensual", "ISR", "Impuesto de
                    Sociedades", etc.). Activa la factura electrónica y módulos de nómina si corresponden.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <h4 className="font-semibold text-[#1a2f5a] mb-3 flex items-center">
                    <Building className="h-5 w-5 mr-2 text-purple-500" />
                    Grandes Empresas
                  </h4>
                  <p className="text-gray-700 text-sm">
                    Requieren los módulos avanzados de estos portales (facturación masiva, integraciones ERP,
                    e-TAX/e-CAC/BI, etc.). Normalmente es obligatorio un certificado digital o "firma electrónica
                    avanzada".
                  </p>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <Alert className="mt-12 bg-blue-50 border-blue-200">
          <AlertCircle className="h-5 w-5 text-blue-500" />
          <AlertTitle className="text-blue-800 font-medium">Aviso legal</AlertTitle>
          <AlertDescription className="text-blue-700">
            Todos los enlaces anteriores apuntan a portales estatales. Al hacer clic abandonas el ecosistema Karpentter;
            cualquier gestión tributaria es responsabilidad exclusiva del contribuyente según las leyes locales.
            Karpentter brinda acceso a estas referencias solo como guía y no se responsabiliza por la disponibilidad,
            cambios de URL ni por errores en las presentaciones.
          </AlertDescription>
        </Alert>

        <div className="mt-12 bg-gray-50 rounded-lg p-8 border border-gray-200">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/3 mb-6 md:mb-0 md:pr-8">
              <h3 className="text-2xl font-bold text-[#1a2f5a] mb-4">
                ¿Necesitas ayuda con tus obligaciones fiscales?
              </h3>
              <p className="text-gray-700 mb-6">
                Karpentter Lite simplifica tus procesos fiscales y de facturación, permitiéndote cumplir con tus
                obligaciones de manera eficiente y segura en todos los países donde operamos.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/precios"
                  className="bg-[#1a2f5a] text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors duration-200"
                >
                  Ver nuestros planes
                </Link>
                <Link
                  href="/contact"
                  className="bg-white text-[#1a2f5a] border border-[#1a2f5a] px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  Contactar a un asesor
                </Link>
              </div>
            </div>
            <div className="md:w-1/3">
              <Image
                src="/business-team-meeting.png"
                alt="Equipo de negocios"
                width={400}
                height={300}
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modal para enlaces externos */}
      <ExternalLinkModal
        isOpen={modalOpen}
        url={externalUrl}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirmNavigation}
      />
    </div>
  )
}
