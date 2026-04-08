"use client"

import { useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  Globe,
  CheckCircle,
  AlertTriangle,
  Calendar,
  DollarSign,
  Building,
  Users,
  Clock,
  Award,
  Target,
  Zap,
  BarChart3,
  Scale,
  Phone,
  MapPin,
} from "lucide-react"
import Link from "next/link"

export default function ObligacionesTributariasContent() {
  const [activeRegion, setActiveRegion] = useState("centroamerica")
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

  const regiones = {
    norteamerica: {
      nombre: "Norteamérica",
      paises: [
        {
          nombre: "Estados Unidos",
          codigo: "US",
          obligaciones: {
            mensuales: [
              { codigo: "Form 941", descripcion: "Declaración trimestral de impuestos sobre nómina" },
              { codigo: "Form 940", descripcion: "Declaración anual de impuesto federal de desempleo" },
              { codigo: "State Sales Tax", descripcion: "Impuesto estatal sobre ventas (varía por estado)" },
              { codigo: "Payroll Tax", descripcion: "Retenciones de nómina federal y estatal" },
            ],
            anuales: [
              { codigo: "Form 1120", descripcion: "Declaración de impuesto corporativo" },
              { codigo: "Form 1065", descripcion: "Declaración de sociedad" },
              { codigo: "Form 1099", descripcion: "Declaraciones informativas de pagos" },
              { codigo: "W-2/W-3", descripcion: "Declaraciones de salarios y retenciones" },
            ],
            especiales: [
              { codigo: "IRS Compliance", descripcion: "Cumplimiento con regulaciones del IRS" },
              { codigo: "State Registration", descripcion: "Registro en estados correspondientes" },
              { codigo: "Federal ID", descripcion: "Obtención de número de identificación federal" },
            ],
          },
        },
        {
          nombre: "Canadá",
          codigo: "CA",
          obligaciones: {
            mensuales: [
              { codigo: "GST/HST Return", descripcion: "Declaración de impuesto sobre bienes y servicios" },
              { codigo: "Payroll Deductions", descripcion: "Deducciones de nómina (CPP, EI, Income Tax)" },
              { codigo: "Provincial Sales Tax", descripcion: "Impuesto provincial sobre ventas" },
            ],
            anuales: [
              { codigo: "T2 Corporation", descripcion: "Declaración de impuesto corporativo" },
              { codigo: "T4 Summary", descripcion: "Resumen de ingresos de empleados" },
              { codigo: "T5 Investment", descripcion: "Declaración de ingresos por inversiones" },
              { codigo: "Provincial Returns", descripcion: "Declaraciones provinciales correspondientes" },
            ],
            especiales: [
              { codigo: "CRA Registration", descripcion: "Registro ante Canada Revenue Agency" },
              { codigo: "Business Number", descripcion: "Obtención de número de negocio" },
              { codigo: "Provincial Registration", descripcion: "Registro provincial según jurisdicción" },
            ],
          },
        },
        {
          nombre: "México",
          codigo: "MX",
          obligaciones: {
            mensuales: [
              { codigo: "IVA Mensual", descripcion: "Declaración mensual de IVA" },
              { codigo: "ISR Retenciones", descripcion: "Retenciones de ISR por salarios" },
              { codigo: "IMSS-INFONAVIT", descripcion: "Cuotas patronales de seguridad social" },
              { codigo: "CFDI", descripcion: "Facturación electrónica obligatoria" },
            ],
            anuales: [
              { codigo: "ISR Anual", descripcion: "Declaración anual de ISR" },
              { codigo: "DIOT", descripcion: "Declaración informativa de operaciones con terceros" },
              { codigo: "Constancias RFC", descripcion: "Emisión de constancias fiscales" },
              { codigo: "PTU", descripcion: "Participación de trabajadores en utilidades" },
            ],
            especiales: [
              { codigo: "RFC Registration", descripcion: "Registro Federal de Contribuyentes" },
              { codigo: "SAT Compliance", descripcion: "Cumplimiento ante el SAT" },
              { codigo: "Digital Signature", descripcion: "Firma electrónica avanzada (FIEL)" },
            ],
          },
        },
      ],
    },
    centroamerica: {
      nombre: "Centroamérica",
      paises: [
        {
          nombre: "Costa Rica",
          codigo: "CR",
          obligaciones: {
            mensuales: [
              { codigo: "D-104", descripcion: "Impuesto al valor agregado" },
              { codigo: "D-103 Salarios", descripcion: "Retenciones en salarios" },
              { codigo: "D-103 Remesas", descripcion: "Retenciones de remesas al exterior" },
              { codigo: "Facturación Electrónica", descripcion: "Proceso de confirmación de facturas electrónicas" },
            ],
            anuales: [
              { codigo: "D-101", descripcion: "Declaración de renta" },
              { codigo: "D-151", descripcion: "Declaración informativa de operaciones" },
              { codigo: "D-152", descripcion: "Declaración informativa de retenciones" },
              { codigo: "Provisión ISR", descripcion: "Cálculo y registro de provisión de impuesto de renta" },
            ],
            especiales: [
              { codigo: "DGT Compliance", descripcion: "Atención de visitas de la Dirección General de Tributación" },
              { codigo: "ATV Registration", descripcion: "Registro como Agente de Retención" },
              { codigo: "Digital Certificate", descripcion: "Certificado digital para facturación electrónica" },
            ],
          },
        },
        {
          nombre: "Guatemala",
          codigo: "GT",
          obligaciones: {
            mensuales: [
              { codigo: "IVA Mensual", descripcion: "Declaración mensual de IVA" },
              { codigo: "ISR Retenciones", descripcion: "Retenciones de ISR" },
              { codigo: "FEL", descripcion: "Facturación electrónica en línea" },
              { codigo: "IGSS", descripcion: "Cuotas del Instituto Guatemalteco de Seguridad Social" },
            ],
            anuales: [
              { codigo: "ISR Anual", descripcion: "Declaración anual de ISR" },
              { codigo: "Declaración Jurada", descripcion: "Declaración jurada anual" },
              { codigo: "Libro de Compras/Ventas", descripcion: "Libros contables obligatorios" },
            ],
            especiales: [
              { codigo: "SAT Registration", descripcion: "Registro ante la SAT Guatemala" },
              { codigo: "NIT", descripcion: "Número de Identificación Tributaria" },
              { codigo: "RTU", descripcion: "Registro Tributario Unificado" },
            ],
          },
        },
        {
          nombre: "El Salvador",
          codigo: "SV",
          obligaciones: {
            mensuales: [
              { codigo: "IVA Mensual", descripcion: "Declaración mensual de IVA" },
              { codigo: "Retenciones ISR", descripcion: "Retenciones de impuesto sobre la renta" },
              { codigo: "ISSS", descripcion: "Cuotas del Instituto Salvadoreño del Seguro Social" },
              { codigo: "AFP", descripcion: "Administradora de Fondos de Pensiones" },
            ],
            anuales: [
              { codigo: "ISR Anual", descripcion: "Declaración anual de ISR" },
              { codigo: "F-930", descripcion: "Declaración informativa anual" },
              { codigo: "Balance General", descripcion: "Estados financieros auditados" },
            ],
            especiales: [
              { codigo: "NRC", descripcion: "Número de Registro de Contribuyente" },
              { codigo: "DGI Registration", descripcion: "Registro ante Dirección General de Impuestos" },
              { codigo: "Electronic Invoice", descripcion: "Facturación electrónica" },
            ],
          },
        },
        {
          nombre: "Honduras",
          codigo: "HN",
          obligaciones: {
            mensuales: [
              { codigo: "ISV Mensual", descripcion: "Impuesto sobre ventas mensual" },
              { codigo: "ISR Retenciones", descripcion: "Retenciones de ISR" },
              { codigo: "IHSS", descripcion: "Instituto Hondureño de Seguridad Social" },
              { codigo: "RAP", descripcion: "Régimen de Aportación Privada" },
            ],
            anuales: [
              { codigo: "ISR Anual", descripcion: "Declaración anual de ISR" },
              { codigo: "Activo Neto", descripcion: "Impuesto sobre activo neto" },
              { codigo: "Estados Financieros", descripcion: "Presentación de estados financieros" },
            ],
            especiales: [
              { codigo: "RTN", descripcion: "Registro Tributario Nacional" },
              { codigo: "DEI Registration", descripcion: "Registro ante Dirección Ejecutiva de Ingresos" },
              { codigo: "CAI", descripcion: "Código de Autorización de Impresión" },
            ],
          },
        },
        {
          nombre: "Nicaragua",
          codigo: "NI",
          obligaciones: {
            mensuales: [
              { codigo: "IVA Mensual", descripcion: "Declaración mensual de IVA" },
              { codigo: "IR Retenciones", descripcion: "Retenciones de impuesto sobre la renta" },
              { codigo: "INSS", descripcion: "Instituto Nicaragüense de Seguridad Social" },
              { codigo: "INATEC", descripcion: "Instituto Nacional Tecnológico" },
            ],
            anuales: [
              { codigo: "IR Anual", descripcion: "Declaración anual de IR" },
              { codigo: "IMI", descripcion: "Impuesto municipal sobre ingresos" },
              { codigo: "Declaración Jurada", descripcion: "Declaración jurada de bienes y rentas" },
            ],
            especiales: [
              { codigo: "RUC", descripcion: "Registro Único de Contribuyente" },
              { codigo: "DGI Registration", descripcion: "Registro ante Dirección General de Ingresos" },
              { codigo: "Factura Fiscal", descripcion: "Autorización de documentos fiscales" },
            ],
          },
        },
        {
          nombre: "Panamá",
          codigo: "PA",
          obligaciones: {
            mensuales: [
              { codigo: "ITBMS", descripcion: "Impuesto de transferencia de bienes muebles y servicios" },
              { codigo: "ISR Retenciones", descripcion: "Retenciones de impuesto sobre la renta" },
              { codigo: "CSS", descripcion: "Caja de Seguro Social" },
              { codigo: "Facturación Electrónica", descripcion: "Sistema de facturación electrónica" },
            ],
            anuales: [
              { codigo: "ISR Anual", descripcion: "Declaración anual de ISR" },
              { codigo: "Aviso de Operación", descripcion: "Aviso de operación comercial" },
              { codigo: "Estados Financieros", descripcion: "Presentación de estados financieros" },
            ],
            especiales: [
              { codigo: "RUC", descripcion: "Registro Único de Contribuyente" },
              { codigo: "DGI Registration", descripcion: "Registro ante Dirección General de Ingresos" },
              { codigo: "Licencia Comercial", descripcion: "Licencia de funcionamiento comercial" },
            ],
          },
        },
      ],
    },
    suramerica: {
      nombre: "Sudamérica",
      paises: [
        {
          nombre: "Colombia",
          codigo: "CO",
          obligaciones: {
            mensuales: [
              { codigo: "IVA Bimestral", descripcion: "Declaración bimestral de IVA" },
              { codigo: "Retención en la Fuente", descripcion: "Retenciones mensuales" },
              { codigo: "ICA", descripcion: "Impuesto de Industria y Comercio" },
              { codigo: "Facturación Electrónica", descripcion: "Facturación electrónica DIAN" },
            ],
            anuales: [
              { codigo: "Renta y Complementarios", descripcion: "Declaración anual de renta" },
              { codigo: "Información Exógena", descripcion: "Declaraciones informativas" },
              { codigo: "Medios Magnéticos", descripcion: "Información en medios magnéticos" },
              { codigo: "PILA", descripcion: "Planilla Integrada de Liquidación de Aportes" },
            ],
            especiales: [
              { codigo: "RUT", descripcion: "Registro Único Tributario" },
              { codigo: "DIAN Registration", descripcion: "Registro ante la DIAN" },
              { codigo: "Firma Digital", descripcion: "Firma digital para facturación electrónica" },
            ],
          },
        },
        {
          nombre: "Perú",
          codigo: "PE",
          obligaciones: {
            mensuales: [
              { codigo: "IGV Mensual", descripcion: "Impuesto General a las Ventas" },
              { codigo: "Retenciones", descripcion: "Retenciones de IGV e IR" },
              { codigo: "PLAME", descripcion: "Planilla Mensual de Pagos" },
              { codigo: "Facturación Electrónica", descripcion: "Comprobantes electrónicos SUNAT" },
            ],
            anuales: [
              { codigo: "IR Anual", descripcion: "Declaración anual de impuesto a la renta" },
              { codigo: "DAOT", descripcion: "Declaración Anual de Operaciones con Terceros" },
              { codigo: "Estados Financieros", descripcion: "Presentación de estados financieros" },
            ],
            especiales: [
              { codigo: "RUC", descripcion: "Registro Único de Contribuyentes" },
              { codigo: "SUNAT Registration", descripcion: "Registro ante SUNAT" },
              { codigo: "Clave SOL", descripcion: "Clave de acceso a servicios en línea" },
            ],
          },
        },
        {
          nombre: "Ecuador",
          codigo: "EC",
          obligaciones: {
            mensuales: [
              { codigo: "IVA Mensual", descripcion: "Declaración mensual de IVA" },
              { codigo: "Retenciones IR", descripcion: "Retenciones de impuesto a la renta" },
              { codigo: "IESS", descripcion: "Instituto Ecuatoriano de Seguridad Social" },
              { codigo: "Facturación Electrónica", descripcion: "Comprobantes electrónicos SRI" },
            ],
            anuales: [
              { codigo: "IR Anual", descripcion: "Declaración anual de impuesto a la renta" },
              { codigo: "APS", descripcion: "Anexo de Precios de Transferencia" },
              { codigo: "Estados Financieros", descripcion: "Presentación de estados financieros" },
            ],
            especiales: [
              { codigo: "RUC", descripcion: "Registro Único de Contribuyentes" },
              { codigo: "SRI Registration", descripcion: "Registro ante el SRI" },
              { codigo: "Firma Electrónica", descripcion: "Firma electrónica para facturación" },
            ],
          },
        },
        {
          nombre: "Chile",
          codigo: "CL",
          obligaciones: {
            mensuales: [
              { codigo: "IVA Mensual", descripcion: "Declaración mensual de IVA" },
              { codigo: "PPM", descripcion: "Pagos Provisionales Mensuales" },
              { codigo: "Retenciones", descripcion: "Retenciones de impuestos" },
              { codigo: "DTE", descripcion: "Documentos Tributarios Electrónicos" },
            ],
            anuales: [
              { codigo: "Renta Anual", descripcion: "Declaración anual de renta" },
              { codigo: "DJ 1879", descripcion: "Declaración jurada anual" },
              { codigo: "Estados Financieros", descripcion: "Presentación de estados financieros" },
            ],
            especiales: [
              { codigo: "RUT", descripcion: "Rol Único Tributario" },
              { codigo: "SII Registration", descripcion: "Registro ante el SII" },
              { codigo: "Certificado Digital", descripcion: "Certificado digital para facturación" },
            ],
          },
        },
        {
          nombre: "Argentina",
          codigo: "AR",
          obligaciones: {
            mensuales: [
              { codigo: "IVA Mensual", descripcion: "Declaración mensual de IVA" },
              { codigo: "Ganancias", descripcion: "Retenciones de ganancias" },
              { codigo: "SUSS", descripcion: "Sistema Único de Seguridad Social" },
              { codigo: "Factura Electrónica", descripcion: "Facturación electrónica AFIP" },
            ],
            anuales: [
              { codigo: "Ganancias Anual", descripcion: "Declaración anual de ganancias" },
              { codigo: "Bienes Personales", descripcion: "Impuesto sobre bienes personales" },
              { codigo: "DDJJ Informativas", descripcion: "Declaraciones juradas informativas" },
            ],
            especiales: [
              { codigo: "CUIT", descripcion: "Clave Única de Identificación Tributaria" },
              { codigo: "AFIP Registration", descripcion: "Registro ante AFIP" },
              { codigo: "Clave Fiscal", descripcion: "Clave fiscal para servicios en línea" },
            ],
          },
        },
        {
          nombre: "Brasil",
          codigo: "BR",
          obligaciones: {
            mensuales: [
              { codigo: "ICMS", descripcion: "Imposto sobre Circulação de Mercadorias" },
              { codigo: "IPI", descripcion: "Imposto sobre Produtos Industrializados" },
              { codigo: "PIS/COFINS", descripcion: "Contribuições sociais" },
              { codigo: "NFe", descripcion: "Nota Fiscal Eletrônica" },
            ],
            anuales: [
              { codigo: "IRPJ", descripcion: "Imposto de Renda Pessoa Jurídica" },
              { codigo: "CSLL", descripcion: "Contribuição Social sobre Lucro Líquido" },
              { codigo: "DIPJ", descripcion: "Declaração de Informações Econômico-Fiscais" },
            ],
            especiales: [
              { codigo: "CNPJ", descripcion: "Cadastro Nacional da Pessoa Jurídica" },
              { codigo: "Receita Federal", descripcion: "Registro ante Receita Federal" },
              { codigo: "Certificado Digital", descripcion: "Certificado digital A1/A3" },
            ],
          },
        },
      ],
    },
  }

  const serviciosAdicionales = [
    {
      titulo: "Asesoría Fiscal Especializada",
      descripcion: "Consultoría experta en normativas tributarias locales",
      icono: Scale,
      beneficios: [
        "Interpretación de leyes fiscales",
        "Planificación tributaria",
        "Optimización de cargas fiscales",
        "Cumplimiento normativo",
      ],
    },
    {
      titulo: "Representación ante Autoridades",
      descripcion: "Representación legal en procesos tributarios",
      icono: Shield,
      beneficios: [
        "Atención de requerimientos",
        "Defensa en auditorías",
        "Gestión de multas y sanciones",
        "Recursos y apelaciones",
      ],
    },
    {
      titulo: "Implementación de Sistemas",
      descripcion: "Configuración de sistemas de facturación electrónica",
      icono: Zap,
      beneficios: [
        "Certificados digitales",
        "Integración con ERP",
        "Capacitación de usuarios",
        "Soporte técnico continuo",
      ],
    },
    {
      titulo: "Monitoreo de Cumplimiento",
      descripcion: "Seguimiento continuo de obligaciones fiscales",
      icono: Target,
      beneficios: [
        "Calendario fiscal personalizado",
        "Alertas automáticas",
        "Reportes de cumplimiento",
        "Auditorías preventivas",
      ],
    },
  ]

  const testimonios = [
    {
      nombre: "María González",
      empresa: "TechCorp Internacional",
      pais: "México",
      testimonio:
        "Karpentter nos ayudó a establecer operaciones en 5 países de América Latina. Su conocimiento de las regulaciones locales fue fundamental para nuestro éxito.",
      resultado: "Reducción del 60% en tiempo de cumplimiento fiscal",
    },
    {
      nombre: "Carlos Rodríguez",
      empresa: "Exportadora del Pacífico",
      pais: "Costa Rica",
      testimonio:
        "La gestión de nuestras obligaciones tributarias en múltiples países ahora es completamente automatizada gracias a Karpentter.",
      resultado: "Eliminación del 100% de multas por incumplimiento",
    },
    {
      nombre: "Ana Silva",
      empresa: "Manufactura Global",
      pais: "Colombia",
      testimonio:
        "El equipo de Karpentter maneja todas nuestras declaraciones fiscales con precisión absoluta. Nunca hemos tenido problemas con las autoridades.",
      resultado: "Ahorro del 40% en costos de asesoría fiscal",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900 fiscal-gradient"
        data-animate
        id="hero"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-purple-950/40 to-green-950/40"></div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-32 h-32 bg-slate-800/30 rounded-full tribute-float"></div>
          <div
            className="absolute top-40 right-32 w-24 h-24 bg-emerald-900/30 rounded-full tribute-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-32 left-40 w-40 h-40 bg-indigo-950/30 rounded-full tribute-float"
            style={{ animationDelay: "4s" }}
          ></div>
          <div
            className="absolute bottom-20 right-20 w-28 h-28 bg-gray-900/30 rounded-full tribute-float"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="container mx-auto text-center relative z-10 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <Badge className="mb-6 bg-white/20 text-white border-white/30 px-6 py-2 text-lg">
              <Globe className="w-5 h-5 mr-2" />
              Cumplimiento Fiscal en toda América
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Obligaciones Tributarias
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                & Asesoría Fiscal
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
              Servicios especializados de cumplimiento fiscal y asesoría tributaria en Norteamérica, Centroamérica y
              Sudamérica. Mantenemos tu empresa en total cumplimiento con las regulaciones locales de cada país.
            </p>

            {/* Estadísticas */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-yellow-300 mb-2">18+</div>
                <div className="text-white/80 text-sm md:text-base">Países Cubiertos</div>
              </motion.div>
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-green-300 mb-2">500+</div>
                <div className="text-white/80 text-sm md:text-base">Empresas Atendidas</div>
              </motion.div>
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-300 mb-2">99.8%</div>
                <div className="text-white/80 text-sm md:text-base">Precisión Fiscal</div>
              </motion.div>
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-purple-300 mb-2">24/7</div>
                <div className="text-white/80 text-sm md:text-base">Soporte Disponible</div>
              </motion.div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                asChild
              >
                <Link href="/contact">
                  <Phone className="w-5 h-5 mr-2" />
                  Contáctenos
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sección de Complejidad Fiscal */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-red-100 text-red-600 border-red-200">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Complejidad Fiscal
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              La Realidad del Cumplimiento Fiscal
              <span className="block text-blue-600">en América</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Cada país tiene sus propias regulaciones, formularios, fechas de vencimiento y sistemas de facturación
              electrónica. La complejidad aumenta exponencialmente cuando operas en múltiples jurisdicciones.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Múltiples Regulaciones</h3>
              <p className="text-gray-600">
                Cada país tiene diferentes códigos fiscales, formularios específicos y fechas de vencimiento únicas que
                deben cumplirse sin excepción.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cambios Constantes</h3>
              <p className="text-gray-600">
                Las leyes fiscales cambian frecuentemente. Mantenerse actualizado requiere monitoreo constante y
                adaptación inmediata.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Costos de Incumplimiento</h3>
              <p className="text-gray-600">
                Las multas y sanciones por incumplimiento pueden ser devastadoras para el flujo de caja y la reputación
                de tu empresa.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sección de Obligaciones por Región */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-600 border-blue-200">
              <Globe className="w-4 h-4 mr-2" />
              Cobertura Regional
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Obligaciones Tributarias
              <span className="block text-blue-600">por Región</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Conoce las obligaciones fiscales específicas de cada país donde operamos. Nuestro equipo especializado
              maneja todos los requisitos locales.
            </p>
          </motion.div>

          <Tabs value={activeRegion} onValueChange={setActiveRegion} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-12 bg-white shadow-lg rounded-xl p-2">
              <TabsTrigger
                value="norteamerica"
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-lg py-4 flex items-center justify-center font-medium"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Norteamérica
              </TabsTrigger>
              <TabsTrigger
                value="centroamerica"
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-lg py-4 flex items-center justify-center font-medium"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Centroamérica
              </TabsTrigger>
              <TabsTrigger
                value="suramerica"
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-lg py-4 flex items-center justify-center font-medium"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Sudamérica
              </TabsTrigger>
            </TabsList>

            {Object.entries(regiones).map(([key, region]) => (
              <TabsContent key={key} value={key} className="space-y-8">
                <div className="grid gap-8">
                  {region.paises.map((pais, index) => (
                    <motion.div
                      key={pais.codigo}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Card className="country-card bg-white shadow-xl hover:shadow-2xl transition-all duration-300">
                        <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
                          <CardTitle className="text-2xl flex items-center">
                            <Building className="w-6 h-6 mr-3" />
                            {pais.nombre}
                          </CardTitle>
                          <CardDescription className="text-blue-100">
                            Obligaciones fiscales y tributarias específicas
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-8">
                          <div className="grid md:grid-cols-3 gap-8">
                            {/* Obligaciones Mensuales */}
                            <div>
                              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                                Obligaciones Mensuales
                              </h4>
                              <div className="space-y-3">
                                {pais.obligaciones.mensuales.map((obligacion, idx) => (
                                  <div key={idx} className="obligation-item p-3 rounded-lg bg-gray-50">
                                    <div className="font-semibold text-blue-600 text-sm">{obligacion.codigo}</div>
                                    <div className="text-gray-700 text-sm">{obligacion.descripcion}</div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Obligaciones Anuales */}
                            <div>
                              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                <BarChart3 className="w-5 h-5 mr-2 text-green-600" />
                                Obligaciones Anuales
                              </h4>
                              <div className="space-y-3">
                                {pais.obligaciones.anuales.map((obligacion, idx) => (
                                  <div key={idx} className="obligation-item p-3 rounded-lg bg-gray-50">
                                    <div className="font-semibold text-green-600 text-sm">{obligacion.codigo}</div>
                                    <div className="text-gray-700 text-sm">{obligacion.descripcion}</div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Procesos Especiales */}
                            <div>
                              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                <Award className="w-5 h-5 mr-2 text-purple-600" />
                                Procesos Especiales
                              </h4>
                              <div className="space-y-3">
                                {pais.obligaciones.especiales.map((obligacion, idx) => (
                                  <div key={idx} className="obligation-item p-3 rounded-lg bg-gray-50">
                                    <div className="font-semibold text-purple-600 text-sm">{obligacion.codigo}</div>
                                    <div className="text-gray-700 text-sm">{obligacion.descripcion}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Servicios Adicionales */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-green-100 text-green-600 border-green-200">
              <CheckCircle className="w-4 h-4 mr-2" />
              Servicios Especializados
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Más Allá del Cumplimiento
              <span className="block text-green-600">Básico</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Ofrecemos servicios adicionales que van más allá del simple cumplimiento, ayudándote a optimizar tu
              estrategia fiscal y minimizar riesgos.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviciosAdicionales.map((servicio, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-white to-gray-50">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <servicio.icono className="w-8 h-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl text-gray-900">{servicio.titulo}</CardTitle>
                    <CardDescription className="text-gray-600">{servicio.descripcion}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {servicio.beneficios.map((beneficio, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {beneficio}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-600 border-blue-200">
              <Users className="w-4 h-4 mr-2" />
              Casos de Éxito
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Lo Que Dicen Nuestros
              <span className="block text-blue-600">Clientes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Empresas de toda América confían en Karpentter para manejar sus obligaciones fiscales con precisión y
              eficiencia.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonios.map((testimonio, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-white shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                          <Building className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">{testimonio.nombre}</div>
                          <div className="text-sm text-gray-600">{testimonio.empresa}</div>
                          <Badge variant="outline" className="mt-1">
                            {testimonio.pais}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-gray-700 italic mb-4">"{testimonio.testimonio}"</p>
                      <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                        <div className="text-sm font-semibold text-green-800">Resultado:</div>
                        <div className="text-sm text-green-700">{testimonio.resultado}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              ¿Listo para Simplificar tu
              <span className="block text-yellow-300">Cumplimiento Fiscal?</span>
            </h2>
            <p className="text-xl mb-8 text-white/90 leading-relaxed">
              Deja que nuestros expertos manejen todas tus obligaciones tributarias mientras tú te enfocas en hacer
              crecer tu negocio.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="text-center">
                <CheckCircle className="w-12 h-12 text-green-300 mx-auto mb-4" />
                <div className="font-semibold">Cumplimiento Garantizado</div>
                <div className="text-white/80 text-sm">100% de precisión en declaraciones</div>
              </div>
              <div className="text-center">
                <Shield className="w-12 h-12 text-blue-300 mx-auto mb-4" />
                <div className="font-semibold">Protección Total</div>
                <div className="text-white/80 text-sm">Cobertura ante auditorías</div>
              </div>
              <div className="text-center">
                <Clock className="w-12 h-12 text-purple-300 mx-auto mb-4" />
                <div className="font-semibold">Soporte 24/7</div>
                <div className="text-white/80 text-sm">Asistencia cuando la necesites</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                asChild
              >
                <Link href="/contact">
                  <Phone className="w-5 h-5 mr-2" />
                  Contáctenos Ahora
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
