"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Check, MessageSquare, Shield, Zap, Users, BarChart, ChevronRight, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useScrollTop } from "@/hooks/use-scroll-top"

const scrollbarHideStyles = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`

const planAnimationStyles = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes highlightPulse {
    0% {
      box-shadow: 0 0 0 0 rgba(26, 47, 90, 0.2);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(26, 47, 90, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(26, 47, 90, 0);
    }
  }
  
  .plan-card {
    animation: scaleIn 0.5s ease forwards;
    opacity: 0;
  }
  
  .plan-card-1 {
    animation-delay: 0.1s;
  }
  
  .plan-card-2 {
    animation-delay: 0.2s;
  }
  
  .plan-card-3 {
    animation-delay: 0.3s;
  }
  
  .plan-card-4 {
    animation-delay: 0.4s;
  }
  
  .plan-card-popular {
    animation: scaleIn 0.5s ease forwards, highlightPulse 2s ease 0.5s;
  }
`

export default function PreciosContent() {
  const [selectedCountry, setSelectedCountry] = useState("cr")
  const tabsContainerRef = useRef<HTMLDivElement>(null)

  // Asegurarse de que la página siempre se cargue al inicio
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // También usar el hook personalizado para mayor seguridad
  useScrollTop()

  const pricingUSD = {
    emisor48: 9, // USD / mes
    lite: 38,
    pyme: 119,
    full: null, // mostrar "—"
  }

  const countries = [
    { id: "cr", label: "cr Costa Rica" },
    { id: "mx", label: "mx México" },
    { id: "co", label: "co Colombia" },
    { id: "us", label: "us Estados Unidos" },
    { id: "gt", label: "gt Guatemala" },
    { id: "sv", label: "sv El Salvador" },
    { id: "hn", label: "hn Honduras" },
    { id: "ni", label: "ni Nicaragua" },
    { id: "pa", label: "pa Panamá" },
    { id: "br", label: "br Brasil" },
    { id: "cl", label: "cl Chile" },
    { id: "pe", label: "pe Perú" },
    { id: "uy", label: "uy Uruguay" },
    { id: "do", label: "do República Dom." },
    { id: "ca", label: "ca Canadá" },
  ]

  const features = {
    emisor48: [
      "48 documentos electrónicos por año",
      "1 usuario",
      "Cumple con la DGT/DGI/SAT local",
      "Soporte por correo",
    ],
    lite: [
      "Ilimitados documentos electrónicos",
      "1 usuario • multi-moneda",
      "Gestión básica de proveedores",
      "Conciliación bancaria básica",
      "Gestión básica de productos",
      "Acceso móvil (lite)",
      "Reportes mensuales clave",
    ],
    pyme: [
      "Todo lo de Lite",
      "Múltiples usuarios",
      "Múltiples monedas y sucursales",
      "Importación automática de bancos",
      "Declaraciones de impuestos automáticas",
      "Proyecciones fiscales + estados financieros",
      "Soporte prioritario",
    ],
    full: [
      "Todo lo de PyME",
      "Inventario avanzado + POS + Nómina",
      "Consolidación multi-país IFRS",
      "BI predictivo con IA",
      "Consultor fiscal dedicado",
      "Soporte 24/7",
    ],
  }

  // Factores de conversión aproximados para cada país
  const exchangeRates = {
    cr: 535, // 1 USD = 535 CRC
    mx: 17.5, // 1 USD = 17.5 MXN
    co: 3900, // 1 USD = 3900 COP
    us: 1, // 1 USD = 1 USD
    gt: 7.8, // 1 USD = 7.8 GTQ
    sv: 1, // 1 USD = 1 USD (El Salvador usa USD)
    hn: 24.7, // 1 USD = 24.7 HNL
    ni: 36.5, // 1 USD = 36.5 NIO
    pa: 1, // 1 USD = 1 USD (Panamá usa USD)
    br: 5.1, // 1 USD = 5.1 BRL
    cl: 950, // 1 USD = 950 CLP
    pe: 3.7, // 1 USD = 3.7 PEN
    uy: 39, // 1 USD = 39 UYU
    do: 58.5, // 1 USD = 58.5 DOP
    ca: 1.35, // 1 USD = 1.35 CAD
  }

  // Función para convertir precios de USD a moneda local (ahora siempre en USD)
  const convertPrice = (usdPrice, countryCode) => {
    if (usdPrice === null) return null

    // Ahora siempre devolvemos el precio en USD con formato
    return usdPrice.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })
  }

  // Símbolos de moneda para cada país (ahora siempre USD)
  const currencySymbols = {
    cr: "US$",
    mx: "US$",
    co: "US$",
    us: "US$",
    gt: "US$",
    sv: "US$",
    hn: "US$",
    ni: "US$",
    pa: "US$",
    br: "US$",
    cl: "US$",
    pe: "US$",
    uy: "US$",
    do: "US$",
    ca: "US$",
  }

  // Nombres de los planes
  const planNames = {
    emisor48: "Emisor 48",
    lite: "Karpentter Lite",
    pyme: "PyME en Crecimiento",
    full: "Karpentter Full",
  }

  // Descripciones de los planes
  const planDescriptions = {
    emisor48: "Ideal para profesionales con pocas facturas al año",
    lite: "Perfecto para autónomos y pequeños negocios",
    pyme: "Para empresas en crecimiento con múltiples usuarios",
    full: "Solución empresarial completa y personalizable",
  }

  // Iconos para cada plan
  const planIcons = {
    emisor48: <Shield className="h-8 w-8 text-blue-500" />,
    lite: <Zap className="h-8 w-8 text-green-500" />,
    pyme: <Users className="h-8 w-8 text-purple-500" />,
    full: <BarChart className="h-8 w-8 text-orange-500" />,
  }

  const scrollTabs = (direction: "left" | "right") => {
    if (tabsContainerRef.current) {
      const container = tabsContainerRef.current
      const scrollAmount = 200 // Ajusta según necesidad

      if (direction === "left") {
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" })
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" })
      }
    }
  }

  // Asegurarse de que la página se desplace al inicio cuando cambia el país seleccionado
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [selectedCountry])

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <style jsx global>
        {scrollbarHideStyles}
        {planAnimationStyles}
      </style>
      {/* Hero section */}
      <div className="relative bg-[#1a2f5a] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src="/abstract-financial-grid.png" alt="Background pattern" fill className="object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Planes y precios adaptados a tu negocio</h1>
            <p className="text-xl opacity-90 mb-8">
              Soluciones de facturación y contabilidad disponibles en toda Latinoamérica y Norteamérica con precios en
              moneda local.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-white text-[#1a2f5a] hover:bg-gray-100">Ver comparativa de planes</Button>
              <Button variant="outline" className="text-white border-white hover:bg-white/10">
                Solicitar demo
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <Tabs defaultValue="cr" value={selectedCountry} onValueChange={setSelectedCountry}>
          <div className="flex flex-col gap-8 mb-12">
            <div>
              <h2 className="text-3xl font-bold text-[#1a2f5a] mb-3">Elige tu plan</h2>
              <p className="text-gray-600 max-w-2xl">Selecciona tu país para ver los precios en moneda local</p>
            </div>
            <div className="w-full relative">
              <div className="flex items-center">
                <div className="flex-shrink-0 pr-2">
                  <span className="text-sm text-gray-500">País:</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full bg-white shadow-sm border border-gray-200 mr-1 flex-shrink-0 z-10"
                  onClick={() => scrollTabs("left")}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="sr-only">Desplazar a la izquierda</span>
                </Button>
                <div
                  ref={tabsContainerRef}
                  className="overflow-x-auto scrollbar-hide flex-grow"
                  style={{ WebkitOverflowScrolling: "touch" }}
                >
                  <TabsList className="flex space-x-1 bg-gray-100 p-1 rounded-lg min-w-max">
                    {countries.map((country) => (
                      <TabsTrigger
                        key={country.id}
                        value={country.id}
                        className="rounded-md px-3 py-1 text-sm whitespace-nowrap data-[state=active]:bg-[#1a2f5a] data-[state=active]:text-white"
                      >
                        {country.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full bg-white shadow-sm border border-gray-200 ml-1 flex-shrink-0 z-10"
                  onClick={() => scrollTabs("right")}
                >
                  <ChevronRight className="h-4 w-4" />
                  <span className="sr-only">Desplazar a la derecha</span>
                </Button>
              </div>
            </div>
          </div>

          {countries.map((country) => (
            <TabsContent key={country.id} value={country.id} className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {["emisor48", "lite", "pyme", "full"].map((planKey, index) => {
                  const price = convertPrice(pricingUSD[planKey], country.id)
                  const isPopular = planKey === "lite"

                  return (
                    <Card
                      key={planKey}
                      className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg ${
                        isPopular
                          ? "border-[#1a2f5a] shadow-md plan-card plan-card-popular"
                          : `border-gray-200 plan-card plan-card-${index + 1}`
                      }`}
                    >
                      {isPopular && (
                        <div className="absolute top-0 right-0 bg-[#1a2f5a] text-white text-xs font-semibold px-3 py-1 rounded-bl-lg">
                          Popular
                        </div>
                      )}
                      <CardHeader className="pb-0">
                        <div className="mb-3">{planIcons[planKey]}</div>
                        <h3 className="text-xl font-bold text-[#1a2f5a]">{planNames[planKey]}</h3>
                        <p className="text-sm text-gray-500 mt-1 min-h-[3rem]">{planDescriptions[planKey]}</p>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <div className="mb-6">
                          {price !== null ? (
                            <div className="flex items-baseline">
                              <span className="text-4xl font-bold text-[#1a2f5a]">
                                {currencySymbols[country.id]}
                                {price}
                              </span>
                              <span className="text-gray-500 text-lg ml-1">/mes</span>
                            </div>
                          ) : (
                            <div className="flex items-baseline">
                              <span className="text-4xl font-bold text-[#1a2f5a]">—</span>
                            </div>
                          )}
                          <p className="text-xs text-gray-500 mt-1">Facturación mensual, cancela cuando quieras</p>
                          <p className="text-xs text-gray-500 mt-1">Más IVA e impuestos locales adicionales</p>
                        </div>
                        <Button
                          className={`w-full mb-6 transition-all duration-300 transform hover:scale-105 ${
                            planKey === "full"
                              ? "bg-white text-[#1a2f5a] border border-[#1a2f5a] hover:bg-gray-50 flex items-center justify-center gap-2"
                              : isPopular
                                ? "bg-[#1a2f5a] hover:bg-[#2a4a8a]"
                                : "bg-white text-[#1a2f5a] border border-[#1a2f5a] hover:bg-gray-50"
                          }`}
                        >
                          {planKey === "full" ? (
                            <>
                              <MessageSquare className="h-4 w-4" />
                              Solicitar cotización
                            </>
                          ) : (
                            "Seleccionar plan"
                          )}
                        </Button>
                        <ul className="space-y-3">
                          {features[planKey].map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start gap-2">
                              <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <span className="text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter className="pt-0 text-xs text-gray-500">
                        <p>
                          Sujeto a nuestras{" "}
                          <Link href="/condiciones-uso" className="text-blue-600 hover:underline">
                            condiciones de uso
                          </Link>
                        </p>
                      </CardFooter>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Comparativa de planes */}
        <div className="mt-20 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-[#1a2f5a]">Comparativa detallada de planes</h2>
            <p className="text-gray-600 mt-2">Encuentra el plan que mejor se adapta a tus necesidades</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-gray-50">
                  <th className="py-4 px-6 text-left font-medium text-gray-500">Características</th>
                  <th className="py-4 px-6 text-center font-medium text-gray-500">Emisor 48</th>
                  <th className="py-4 px-6 text-center font-medium text-gray-500">Karpentter Lite</th>
                  <th className="py-4 px-6 text-center font-medium text-gray-500">PyME en Crecimiento</th>
                  <th className="py-4 px-6 text-center font-medium text-gray-500">Karpentter Full</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-100">
                  <td className="py-4 px-6 text-sm">Documentos electrónicos</td>
                  <td className="py-4 px-6 text-center text-sm">48 / año</td>
                  <td className="py-4 px-6 text-center text-sm">Ilimitados</td>
                  <td className="py-4 px-6 text-center text-sm">Ilimitados</td>
                  <td className="py-4 px-6 text-center text-sm">Ilimitados</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="py-4 px-6 text-sm">Usuarios</td>
                  <td className="py-4 px-6 text-center text-sm">1</td>
                  <td className="py-4 px-6 text-center text-sm">1</td>
                  <td className="py-4 px-6 text-center text-sm">Hasta 5</td>
                  <td className="py-4 px-6 text-center text-sm">Ilimitados</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="py-4 px-6 text-sm">Conciliación bancaria</td>
                  <td className="py-4 px-6 text-center text-sm">—</td>
                  <td className="py-4 px-6 text-center text-sm">Básica</td>
                  <td className="py-4 px-6 text-center text-sm">Automática</td>
                  <td className="py-4 px-6 text-center text-sm">Avanzada</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="py-4 px-6 text-sm">Reportes financieros</td>
                  <td className="py-4 px-6 text-center text-sm">Básicos</td>
                  <td className="py-4 px-6 text-center text-sm">Mensuales</td>
                  <td className="py-4 px-6 text-center text-sm">Avanzados</td>
                  <td className="py-4 px-6 text-center text-sm">Personalizados</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="py-4 px-6 text-sm">Soporte</td>
                  <td className="py-4 px-6 text-center text-sm">Email</td>
                  <td className="py-4 px-6 text-center text-sm">Email + Chat</td>
                  <td className="py-4 px-6 text-center text-sm">Prioritario</td>
                  <td className="py-4 px-6 text-center text-sm">Dedicado 24/7</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-[#1a2f5a] to-[#2a4a8a] rounded-2xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">¿Necesitas una solución personalizada?</h2>
              <p className="mb-6 opacity-90">
                Para empresas con necesidades específicas, ofrecemos planes personalizados que se adaptan perfectamente
                a tu operación.
              </p>
              <Button className="bg-white text-[#1a2f5a] hover:bg-gray-100">Contactar con ventas</Button>
            </div>
            <div className="relative h-48 md:h-64 rounded-xl overflow-hidden">
              <Image
                src="/business-team-meeting.png"
                alt="Solución empresarial personalizada"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-[#1a2f5a] text-center mb-12">Preguntas frecuentes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-[#1a2f5a] mb-3">
                ¿Puedo cambiar de plan en cualquier momento?
              </h3>
              <p className="text-gray-600">
                Sí, puedes actualizar o cambiar tu plan en cualquier momento. Los cambios se aplicarán inmediatamente y
                se ajustará tu facturación de forma prorrateada.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-[#1a2f5a] mb-3">
                ¿Hay algún límite en la cantidad de facturas?
              </h3>
              <p className="text-gray-600">
                Todos nuestros planes incluyen facturación ilimitada excepto el plan Emisor 48. Existen límites en otras
                características como el almacenamiento y el número de usuarios según el plan seleccionado.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-[#1a2f5a] mb-3">
                ¿Cómo funciona la facturación en diferentes países?
              </h3>
              <p className="text-gray-600">
                Karpentter se adapta automáticamente a las regulaciones fiscales de cada país. Nuestro sistema está
                actualizado con las últimas normativas para garantizar el cumplimiento legal en todas las jurisdicciones
                donde operamos.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-[#1a2f5a] mb-3">¿Ofrecen descuentos para facturación anual?</h3>
              <p className="text-gray-600">
                Sí, ofrecemos un descuento del 15% para los clientes que elijan la facturación anual. Esta opción estará
                disponible después de seleccionar tu plan.
              </p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link
              href="/informacion-soporte"
              className="text-[#1a2f5a] font-medium hover:underline inline-flex items-center"
            >
              Ver todas las preguntas frecuentes
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
