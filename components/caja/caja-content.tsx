"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Shield,
  Clock,
  CheckCircle,
  Star,
  Wallet,
  Receipt,
  Calculator,
  Lock,
  Eye,
  AlertTriangle,
  Zap,
  Sparkles,
  Calendar,
  RefreshCw,
  ArrowRight,
  Users,
  Target,
  Award,
  Building,
  CreditCard,
  FileText,
  Globe,
  TrendingUpIcon,
  ShieldCheck,
  UserCheck,
  Settings,
  Download,
} from "lucide-react"

// Datos completos del módulo
const cajaModules = [
  {
    id: "caja-general",
    name: "Caja General",
    icon: DollarSign,
    color: "from-green-500 via-emerald-500 to-teal-500",
    description: "Control completo de ingresos y egresos principales del negocio con trazabilidad total",
    fullDescription:
      "Sistema integral de gestión de caja general que controla todos los movimientos de efectivo principales de la empresa. Incluye registro automatizado de ingresos por ventas, control de egresos operativos, conciliación bancaria en tiempo real y arqueos programados con validación automática.",
    features: [
      "Registro automático de ingresos por ventas y servicios",
      "Control detallado de egresos operativos y administrativos",
      "Conciliación bancaria automática con múltiples cuentas",
      "Arqueos de caja programados con validación automática",
      "Soporte para múltiples formas de pago (efectivo, tarjetas, transferencias)",
      "Reportes de flujo diario, semanal y mensual en tiempo real",
      "Control de diferencias y ajustes con justificación automática",
      "Integración con sistemas bancarios para validación instantánea",
      "Alertas automáticas por límites excedidos o movimientos inusuales",
      "Respaldo automático y sincronización en la nube",
    ],
    benefits: [
      "Reduce errores humanos en 95% con automatización inteligente",
      "Ahorra 12 horas semanales en procesos de caja y conciliación",
      "Mejora la precisión del control de efectivo a 99.8%",
      "Elimina diferencias no justificadas en arqueos de caja",
    ],
    image: "/placeholder.svg?height=500&width=700&text=Sistema+Caja+General+Dashboard",
    stats: {
      transactions: "15,000+",
      accuracy: "99.8%",
      time_saved: "12h",
      companies: "850+",
      daily_amount: "₡25M+",
    },
    useCases: [
      "Empresas retail con múltiples puntos de venta",
      "Restaurantes y servicios de alimentación",
      "Clínicas y centros médicos",
      "Empresas de servicios profesionales",
      "Distribuidoras y mayoristas",
    ],
  },
  {
    id: "caja-chica",
    name: "Caja Chica",
    icon: Wallet,
    color: "from-blue-500 via-cyan-500 to-indigo-500",
    description: "Gestión eficiente de gastos menores y petty cash con aprobaciones automáticas",
    fullDescription:
      "Sistema especializado para la gestión de caja chica que automatiza solicitudes de gastos menores, controla límites por usuario y departamento, y gestiona aprobaciones según políticas empresariales. Incluye captura digital de comprobantes y reposición automática.",
    features: [
      "Solicitudes digitales de gastos menores con workflow automático",
      "Control de límites por usuario, departamento y categoría de gasto",
      "Aprobaciones automáticas basadas en políticas empresariales",
      "Captura digital de comprobantes con validación OCR",
      "Reposición automática desde caja general según políticas",
      "Reportes detallados de gastos por centro de costo",
      "Control de anticipos y liquidaciones de empleados",
      "Integración con sistema de nómina para descuentos automáticos",
      "Notificaciones automáticas de vencimientos y pendientes",
      "Auditoría completa de todos los movimientos de caja chica",
    ],
    benefits: [
      "Reduce tiempo de aprobación de gastos de días a minutos",
      "Elimina el papeleo y digitaliza 100% del proceso",
      "Mejora el control de gastos menores en 40%",
      "Automatiza la reposición y reduce errores manuales",
    ],
    image: "/placeholder.svg?height=500&width=700&text=Sistema+Caja+Chica+Flujo",
    stats: {
      requests: "2,500+",
      approval_time: "2min",
      savings: "35%",
      users: "5,000+",
      digital_receipts: "98%",
    },
    useCases: [
      "Empresas con múltiples departamentos y centros de costo",
      "Organizaciones con empleados en campo o viajando",
      "Empresas de construcción con gastos en obras",
      "Compañías de servicios con gastos operativos frecuentes",
      "Instituciones educativas y organizaciones sin fines de lucro",
    ],
  },
  {
    id: "reportes-avanzados",
    name: "Reportes e Inteligencia",
    icon: BarChart3,
    color: "from-purple-500 via-violet-500 to-indigo-500",
    description: "Dashboards interactivos y análisis predictivo con inteligencia artificial",
    fullDescription:
      "Centro de inteligencia empresarial que transforma datos de caja en insights accionables. Incluye dashboards en tiempo real, análisis predictivo con IA, reportes personalizables y alertas inteligentes para optimizar la gestión de efectivo.",
    features: [
      "Dashboard ejecutivo en tiempo real con KPIs clave",
      "Análisis predictivo de flujo de efectivo con machine learning",
      "Reportes personalizables por usuario, departamento y período",
      "Comparativos automáticos vs presupuestos y períodos anteriores",
      "Alertas inteligentes por patrones inusuales o tendencias",
      "Exportación automática a Excel, PDF y sistemas contables",
      "Análisis de rentabilidad por producto, servicio o cliente",
      "Proyecciones de cash flow basadas en patrones históricos",
      "Reportes regulatorios pre-configurados para auditorías",
      "Integración con herramientas de BI (Power BI, Tableau)",
    ],
    benefits: [
      "Mejora la toma de decisiones con datos en tiempo real",
      "Predice problemas de flujo de efectivo con 96% de precisión",
      "Ahorra 8 horas semanales en generación de reportes",
      "Identifica oportunidades de optimización automáticamente",
    ],
    image: "/placeholder.svg?height=500&width=700&text=Dashboard+Inteligencia+Caja",
    stats: {
      reports: "50+",
      insights: "Real-time",
      accuracy: "96%",
      predictions: "30 días",
      export_formats: "15+",
    },
    useCases: [
      "Gerentes financieros que necesitan visibilidad total",
      "CFOs que requieren análisis predictivo para planificación",
      "Contadores que preparan reportes regulatorios",
      "Auditores internos y externos",
      "Empresas con múltiples sucursales o ubicaciones",
    ],
  },
  {
    id: "seguridad-auditoria",
    name: "Seguridad y Auditoría",
    icon: Shield,
    color: "from-orange-500 via-red-500 to-pink-500",
    description: "Sistema avanzado de seguridad, auditoría y cumplimiento normativo",
    fullDescription:
      "Módulo especializado en seguridad y auditoría que garantiza el cumplimiento normativo y la integridad de todas las operaciones de caja. Incluye trazabilidad completa, controles de acceso granulares y reportes de auditoría automatizados.",
    features: [
      "Trazabilidad completa de todas las transacciones con timestamp",
      "Control de accesos granular por usuario, función y horario",
      "Auditoría automática de cambios y modificaciones",
      "Detección de patrones fraudulentos con machine learning",
      "Backup automático encriptado en múltiples ubicaciones",
      "Cumplimiento de normativas SOX, PCI-DSS y regulaciones locales",
      "Reportes de auditoría pre-configurados para entes reguladores",
      "Monitoreo 24/7 con alertas de seguridad en tiempo real",
      "Certificación digital de documentos con blockchain",
      "Recuperación de desastres con RTO menor a 2 horas",
    ],
    benefits: [
      "Garantiza 100% de cumplimiento normativo y regulatorio",
      "Reduce riesgos de fraude interno en 90%",
      "Acelera procesos de auditoría externa en 60%",
      "Protege contra pérdida de datos con 99.9% de disponibilidad",
    ],
    image: "/placeholder.svg?height=500&width=700&text=Sistema+Seguridad+Auditoria",
    stats: {
      security: "100%",
      audits: "24/7",
      compliance: "SOX/PCI",
      uptime: "99.9%",
      encryption: "AES-256",
    },
    useCases: [
      "Empresas cotizadas en bolsa con requisitos SOX",
      "Instituciones financieras y cooperativas",
      "Empresas de gran escala con alto volumen de transacciones",
      "Organizaciones que manejan datos sensibles",
      "Empresas multinacionales con regulaciones estrictas",
    ],
  },
]

const advancedFeatures = [
  {
    icon: DollarSign,
    title: "Control Total de Efectivo",
    description:
      "Gestiona todos los movimientos de dinero con precisión absoluta y trazabilidad completa en tiempo real.",
    details: [
      "Registro automático de todas las transacciones",
      "Validación cruzada con sistemas bancarios",
      "Control de múltiples monedas y tipos de cambio",
      "Conciliación automática diaria",
    ],
    color: "from-green-500 to-emerald-500",
    benefit: "99.8% de precisión en control de efectivo",
  },
  {
    icon: Calculator,
    title: "Automatización Inteligente",
    description:
      "Automatiza cálculos complejos, conciliaciones y balances para eliminar errores humanos completamente.",
    details: [
      "Cálculos automáticos de diferencias y ajustes",
      "Conciliación bancaria sin intervención manual",
      "Generación automática de asientos contables",
      "Validación cruzada de datos en tiempo real",
    ],
    color: "from-blue-500 to-cyan-500",
    benefit: "95% reducción en errores manuales",
  },
  {
    icon: Receipt,
    title: "Documentación Digital",
    description:
      "Genera y almacena comprobantes digitales con validez legal y acceso instantáneo desde cualquier dispositivo.",
    details: [
      "Comprobantes digitales con firma electrónica",
      "Almacenamiento seguro en la nube",
      "Búsqueda avanzada por múltiples criterios",
      "Exportación en formatos estándar",
    ],
    color: "from-purple-500 to-pink-500",
    benefit: "100% digitalización de documentos",
  },
  {
    icon: Lock,
    title: "Seguridad Empresarial",
    description: "Protección multicapa con encriptación avanzada, auditoría completa y control de accesos granular.",
    details: [
      "Encriptación AES-256 en tránsito y reposo",
      "Autenticación multifactor obligatoria",
      "Control de accesos basado en roles",
      "Auditoría completa de actividades",
    ],
    color: "from-orange-500 to-red-500",
    benefit: "100% seguridad y cumplimiento",
  },
  {
    icon: Eye,
    title: "Visibilidad Completa",
    description: "Monitorea en tiempo real todos los movimientos con dashboards interactivos y reportes automatizados.",
    details: [
      "Dashboards personalizables por rol",
      "Alertas proactivas por excepciones",
      "Reportes automáticos programados",
      "KPIs en tiempo real",
    ],
    color: "from-indigo-500 to-purple-500",
    benefit: "Visibilidad 24/7 en tiempo real",
  },
  {
    icon: RefreshCw,
    title: "Integración Total",
    description: "Sincroniza automáticamente con bancos, sistemas contables y todos los módulos de Karpentter.",
    details: [
      "API REST para integraciones personalizadas",
      "Conectores nativos con principales bancos",
      "Sincronización bidireccional con ERP",
      "Webhooks para notificaciones en tiempo real",
    ],
    color: "from-teal-500 to-blue-500",
    benefit: "Integración sin fricciones",
  },
]

const companyBenefits = [
  {
    icon: TrendingUp,
    title: "Reduce Errores Humanos",
    description:
      "Eliminación casi total de errores en el manejo de efectivo mediante automatización inteligente y validaciones cruzadas.",
    stat: "95% menos errores",
    details: [
      "Validación automática de transacciones",
      "Control de consistencia en tiempo real",
      "Alertas proactivas por inconsistencias",
      "Corrección automática de errores comunes",
    ],
    color: "from-green-500 to-emerald-500",
    roi: "ROI del 340% en primer año",
  },
  {
    icon: Clock,
    title: "Optimiza Tiempo Operativo",
    description:
      "Automatización de procesos manuales que libera tiempo valioso para actividades estratégicas de mayor valor.",
    stat: "15h ahorradas/semana",
    details: [
      "Automatización de arqueos y conciliaciones",
      "Generación automática de reportes",
      "Eliminación de procesos manuales repetitivos",
      "Workflows optimizados por IA",
    ],
    color: "from-blue-500 to-cyan-500",
    roi: "Ahorro de ₡2.4M anuales en costos operativos",
  },
  {
    icon: Shield,
    title: "Fortalece Seguridad",
    description:
      "Protección integral contra fraudes internos y externos con tecnología de seguridad bancaria y trazabilidad total.",
    stat: "100% trazabilidad",
    details: [
      "Monitoreo continuo 24/7",
      "Detección automática de anomalías",
      "Controles de segregación de funciones",
      "Auditoría forense completa",
    ],
    color: "from-purple-500 to-pink-500",
    roi: "Prevención de pérdidas por ₡5M+ anuales",
  },
  {
    icon: BarChart3,
    title: "Mejora Flujo de Caja",
    description:
      "Optimización del flujo de efectivo mediante análisis predictivo y recomendaciones automáticas basadas en IA.",
    stat: "40% mejor control",
    details: [
      "Predicción de flujo de efectivo",
      "Optimización automática de saldos",
      "Recomendaciones de inversión temporal",
      "Análisis de tendencias y patrones",
    ],
    color: "from-orange-500 to-red-500",
    roi: "Optimización de ₡15M en flujo mensual",
  },
]

const realTestimonials = [
  {
    name: "Carlos Roberto Méndez",
    position: "Gerente General",
    business: "Supermercados La Familia",
    industry: "Retail y Comercio",
    employees: "450 empleados",
    locations: "12 sucursales",
    quote:
      "El módulo de caja de Karpentter revolucionó completamente nuestro control de efectivo. Antes teníamos diferencias diarias de hasta ₡50,000 en arqueos, ahora llevamos 8 meses con cero diferencias no justificadas. La conciliación bancaria que nos tomaba 4 horas diarias, ahora es automática.",
    results: [
      "Eliminación total de diferencias en arqueos",
      "Reducción de 4 horas a 15 minutos en conciliación",
      "Ahorro de ₡850,000 mensuales en costos operativos",
      "Mejora del 60% en tiempo de cierre diario",
    ],
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=CRM",
    savings: "₡850K/mes",
    timeReduction: "60%",
    before: "4 horas diarias en conciliación manual",
    after: "15 minutos automáticos con validación",
    challenge: "Diferencias constantes en arqueos y procesos manuales lentos",
    solution: "Automatización completa del proceso de caja y conciliación bancaria",
  },
  {
    name: "Dra. Patricia Solano Vega",
    position: "Directora Administrativa",
    business: "Clínica Dental Sonrisa Perfecta",
    industry: "Servicios de Salud",
    employees: "85 empleados",
    locations: "3 clínicas",
    quote:
      "La gestión de caja chica era nuestro dolor de cabeza diario. Los doctores necesitaban materiales urgentes y los reembolsos tomaban semanas. Ahora con Karpentter, las solicitudes se aprueban automáticamente en 2 minutos si cumplen las políticas. Nuestros doctores están felices y nosotros tenemos control total.",
    results: [
      "Reducción de tiempo de aprobación de semanas a 2 minutos",
      "100% digitalización de comprobantes y solicitudes",
      "Ahorro de ₡420,000 mensuales en procesos administrativos",
      "Mejora del 75% en satisfacción del personal médico",
    ],
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=PSV",
    savings: "₡420K/mes",
    timeReduction: "75%",
    before: "Semanas para aprobar gastos menores",
    after: "Aprobación automática en 2 minutos",
    challenge: "Procesos lentos de caja chica afectando operaciones médicas",
    solution: "Workflow automático con políticas inteligentes de aprobación",
  },
  {
    name: "Miguel Vargas Espinoza",
    position: "Socio Propietario",
    business: "Restaurante El Buen Sabor",
    industry: "Gastronomía y Entretenimiento",
    employees: "120 empleados",
    locations: "2 restaurantes",
    quote:
      "En el negocio de restaurantes, el control de propinas y efectivo es crítico. Antes perdíamos dinero por falta de control y los meseros tenían quejas constantes. Ahora cada propina está registrada automáticamente, las liquidaciones son transparentes y hemos recuperado más de ₡1.2 millones que se 'perdían' antes.",
    results: [
      "Recuperación de ₡1.2M mensuales previamente no registrados",
      "Transparencia total en manejo de propinas",
      "Reducción del 50% en quejas de personal",
      "Control perfecto de múltiples formas de pago",
    ],
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=MVE",
    savings: "₡1.2M/mes",
    timeReduction: "50%",
    before: "Pérdidas constantes de efectivo sin explicación",
    after: "Control total con trazabilidad completa",
    challenge: "Pérdidas de efectivo y problemas con control de propinas",
    solution: "Sistema integral de control de efectivo y propinas automatizado",
  },
  {
    name: "Ing. Ana Sofía Ramírez",
    position: "CFO",
    business: "Grupo Constructor Ramírez & Asociados",
    industry: "Construcción e Infraestructura",
    employees: "320 empleados",
    locations: "15 proyectos activos",
    quote:
      "Manejar caja chica en 15 proyectos de construcción diferentes era una pesadilla logística. Los encargados de obra necesitaban materiales urgentes y el proceso de aprobación era caótico. Karpentter nos permitió descentralizar las aprobaciones manteniendo el control central. Ahora cada proyecto tiene autonomía pero con supervisión total desde oficina central.",
    results: [
      "Control centralizado de 15 proyectos simultáneos",
      "Reducción del 80% en tiempo de aprobaciones urgentes",
      "Ahorro de ₡2.1M mensuales en eficiencias operativas",
      "Mejora del 90% en satisfacción de jefes de proyecto",
    ],
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=ASR",
    savings: "₡2.1M/mes",
    timeReduction: "80%",
    before: "Caos en aprobaciones de múltiples proyectos",
    after: "Control centralizado con autonomía descentralizada",
    challenge: "Gestión compleja de caja chica en múltiples ubicaciones",
    solution: "Plataforma unificada con controles descentralizados inteligentes",
  },
]

const integrations = [
  {
    name: "Bancos Nacionales",
    description: "Conexión directa con más de 15 bancos para conciliación automática",
    icon: Building,
    partners: ["BCR", "BN", "BAC", "Scotiabank", "BNCR", "Promerica", "Improsa"],
    features: ["Conciliación automática", "Transferencias en línea", "Consulta de saldos", "Estados de cuenta"],
  },
  {
    name: "Sistemas Contables",
    description: "Integración bidireccional con principales sistemas ERP y contables",
    icon: Calculator,
    partners: ["SAP", "Oracle", "QuickBooks", "Exact", "Tango", "sistemas propios"],
    features: ["Sincronización de asientos", "Transferencia de saldos", "Reportes unificados", "API personalizada"],
  },
  {
    name: "Plataformas de Pago",
    description: "Conectores con procesadores de pagos electrónicos y POS",
    icon: CreditCard,
    partners: ["Visa", "Mastercard", "BAC Credomatic", "SINPE", "PayPal", "Stripe"],
    features: ["Registro automático", "Conciliación de tarjetas", "Control de comisiones", "Reportes detallados"],
  },
  {
    name: "Herramientas de BI",
    description: "Exportación de datos para análisis avanzado en herramientas especializadas",
    icon: BarChart3,
    partners: ["Power BI", "Tableau", "QlikView", "Excel avanzado", "Google Analytics"],
    features: ["Dashboards personalizados", "Análisis predictivo", "KPIs avanzados", "Reportes ejecutivos"],
  },
]

const pricingPlans = [
  {
    name: "Empresas Pequeñas",
    subtitle: "Ideal para empresas de 1-50 empleados",
    price: "Desde ₡45,000",
    period: "/mes",
    description: "Control básico de caja general y caja chica con funcionalidades esenciales",
    features: [
      "Caja general con hasta 3 usuarios",
      "Caja chica básica",
      "Reportes estándar (10 tipos)",
      "Conciliación bancaria (2 cuentas)",
      "Soporte técnico por email",
      "Respaldo diario automático",
      "Acceso web y móvil",
      "Capacitación inicial incluida",
    ],
    limitations: ["Máximo 1,000 transacciones/mes", "2 cuentas bancarias", "Reportes predefinidos únicamente"],
    highlighted: false,
    ctaText: "Solicitar Cotización",
    ideal: "Pequeñas empresas, consultorios, comercios locales",
  },
  {
    name: "Empresas Medianas",
    subtitle: "Para empresas de 51-200 empleados",
    price: "Desde ₡125,000",
    period: "/mes",
    description: "Solución completa con automatización avanzada y reportes inteligentes",
    features: [
      "Caja general con hasta 15 usuarios",
      "Caja chica avanzada con workflows",
      "Reportes avanzados (25 tipos)",
      "Conciliación bancaria (5 cuentas)",
      "Dashboard ejecutivo en tiempo real",
      "Análisis predictivo básico",
      "Integraciones con ERP",
      "Soporte técnico prioritario",
      "Capacitación avanzada incluida",
      "API REST incluida",
    ],
    limitations: ["Máximo 10,000 transacciones/mes", "5 cuentas bancarias", "Reportes personalizables limitados"],
    highlighted: true,
    ctaText: "Comenzar Prueba Gratuita",
    ideal: "Empresas en crecimiento, múltiples departamentos, cadenas locales",
  },
  {
    name: "Empresas Grandes",
    subtitle: "Para empresas de 200+ empleados",
    price: "Desde ₡285,000",
    period: "/mes",
    description: "Plataforma empresarial completa con IA y máxima personalización",
    features: [
      "Usuarios ilimitados",
      "Todos los módulos incluidos",
      "Reportes ilimitados y personalizables",
      "Cuentas bancarias ilimitadas",
      "IA y machine learning completo",
      "Integraciones personalizadas",
      "Soporte 24/7 dedicado",
      "Implementación especializada",
      "Capacitación certificada",
      "SLA garantizado 99.9%",
      "Consultor dedicado",
      "Desarrollo personalizado",
    ],
    limitations: ["Sin límites de transacciones", "Personalización completa disponible"],
    highlighted: false,
    ctaText: "Contactar Especialista",
    ideal: "Corporaciones, multinacionales, empresas complejas",
  },
]

const faqItems = [
  {
    question: "¿Qué incluye el módulo de caja de Karpentter?",
    answer:
      "El módulo incluye cuatro componentes principales: Caja General para control de efectivo principal, Caja Chica para gastos menores, Reportes e Inteligencia con análisis predictivo, y Seguridad y Auditoría para cumplimiento normativo. Cada componente está diseñado para funcionar de manera integrada y automatizada.",
  },
  {
    question: "¿Cómo se integra con mi sistema bancario actual?",
    answer:
      "Karpentter se conecta directamente con más de 15 bancos nacionales a través de APIs seguras. La integración permite conciliación automática diaria, consulta de saldos en tiempo real, y descarga automática de estados de cuenta. No requiere cambios en sus cuentas bancarias actuales.",
  },
  {
    question: "¿Qué tan seguro es el sistema para manejar dinero?",
    answer:
      "Utilizamos seguridad bancaria con encriptación AES-256, autenticación multifactor, y cumplimos con estándares SOX y PCI-DSS. Todos los datos están respaldados en múltiples ubicaciones geográficas con recuperación de desastres garantizada en menos de 2 horas.",
  },
  {
    question: "¿Puedo controlar múltiples sucursales desde un solo lugar?",
    answer:
      "Sí, el sistema permite control centralizado de múltiples ubicaciones con autonomía local. Cada sucursal puede operar independientemente mientras mantiene visibilidad y control total desde la oficina central. Incluye consolidación automática de reportes.",
  },
  {
    question: "¿Qu�� tipo de reportes puedo generar?",
    answer:
      "El sistema incluye más de 50 tipos de reportes predefinidos: flujo de efectivo, arqueos, conciliaciones, análisis de tendencias, reportes regulatorios, y dashboards ejecutivos. También permite crear reportes completamente personalizados según sus necesidades específicas.",
  },
  {
    question: "¿Cómo funciona la aprobación automática de caja chica?",
    answer:
      "El sistema utiliza reglas inteligentes basadas en montos, categorías, usuarios y políticas empresariales. Las solicitudes que cumplen criterios predefinidos se aprueban automáticamente en menos de 2 minutos. Las que requieren revisión se envían al flujo de aprobación correspondiente.",
  },
  {
    question: "¿Qué pasa si hay diferencias en los arqueos?",
    answer:
      "El sistema detecta automáticamente cualquier diferencia entre el conteo físico y el saldo del sistema. Genera alertas inmediatas, solicita justificación, y mantiene registro completo para auditoría. Incluye herramientas de investigación para identificar la causa de las diferencias.",
  },
  {
    question: "¿Incluye soporte técnico y capacitación?",
    answer:
      "Todos los planes incluyen capacitación inicial completa para su equipo. El soporte técnico varía según el plan: email para empresas pequeñas, prioritario para medianas, y 24/7 dedicado para empresas grandes. También incluimos documentación completa y videos tutoriales.",
  },
  {
    question: "¿Puedo probar el sistema antes de comprarlo?",
    answer:
      "Sí, ofrecemos una prueba gratuita de 30 días con datos de demostración y acceso completo a todas las funcionalidades. También incluye sesiones de capacitación y soporte durante el período de prueba para garantizar que experimente el valor completo del sistema.",
  },
  {
    question: "¿Cómo se maneja el cumplimiento regulatorio?",
    answer:
      "El sistema está diseñado para cumplir con todas las regulaciones locales e internacionales. Incluye reportes pre-configurados para auditorías, trazabilidad completa de transacciones, controles de segregación de funciones, y documentación automática para entes reguladores.",
  },
]

// Componentes de animación (mantener los existentes)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

// Floating cash particles component
function FloatingCashParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-green-400/20 rounded-full"
          initial={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
            y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
            scale: 0,
          }}
          animate={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
            y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}

// Counter animation component
function AnimatedCounter({
  end,
  duration = 2,
  suffix = "",
  prefix = "",
}: {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView) {
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [inView, end, duration])

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  )
}

export function CajaContent() {
  const [activeSection, setActiveSection] = useState("hero")
  const [selectedModule, setSelectedModule] = useState("caja-general")
  const [selectedTestimonial, setSelectedTestimonial] = useState(0)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -50])

  // Forzar scroll al inicio
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  // Scroll spy para navegación
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "modulos", "caracteristicas", "beneficios", "testimonios", "dashboard", "integraciones", "precios", "faq", "cta"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const railSections = [
    { id: "hero", icon: DollarSign, label: "Inicio" },
    { id: "modulos", icon: Wallet, label: "Módulos" },
    { id: "caracteristicas", icon: Zap, label: "Características" },
    { id: "beneficios", icon: TrendingUp, label: "Beneficios" },
    { id: "testimonios", icon: Star, label: "Testimonios" },
    { id: "dashboard", icon: BarChart3, label: "Dashboard" },
    { id: "integraciones", icon: Globe, label: "Integraciones" },
    { id: "precios", icon: Calculator, label: "Precios" },
    { id: "faq", icon: FileText, label: "FAQ" },
    { id: "cta", icon: ArrowRight, label: "Comenzar" },
  ]

  const heroMetrics = [
    { label: "Empresas Activas", value: "2,500+", change: "+25%", trend: "up" },
    { label: "Transacciones/Día", value: "125K+", change: "+18%", trend: "up" },
    { label: "Precisión", value: "99.8%", change: "+0.3%", trend: "up" },
    { label: "Ahorro Promedio", value: "₡1.8M", change: "+12%", trend: "up" },
  ]

  return (
    <>
      <link rel="stylesheet" href="/styles/caja-advanced-animations.css" />
      <div className="flex flex-col min-h-screen bg-gray-50">
        {/* Riel de navegación lateral */}
        <nav className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 space-y-2 shadow-2xl border border-white/20">
            {railSections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`group relative p-3 rounded-xl transition-all duration-300 ${
                    activeSection === section.id
                      ? "bg-green-600 text-white shadow-lg scale-110"
                      : "text-gray-600 hover:bg-white hover:text-green-600 hover:scale-105"
                  }`}
                  title={section.label}
                >
                  <Icon className="w-5 h-5" />
                  <span className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {section.label}
                  </span>
                </button>
              )
            })}
          </div>
        </nav>

        {/* Hero Section */}
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.3),transparent_70%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.2),transparent_70%)]"></div>
          </div>

          <FloatingCashParticles />

          <div className="relative z-10 text-center text-white px-4 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mb-12"
            >
              <Badge className="mb-6 bg-green-600/20 text-green-200 border-green-400/30 px-6 py-3 text-lg">
                <DollarSign className="w-5 h-5 mr-2" />
                Módulo de Caja Empresarial
              </Badge>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
                <span className="bg-gradient-to-r from-white via-green-200 to-emerald-200 bg-clip-text text-transparent">
                  Control Total de
                </span>
                <br />
                <span className="bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent">
                  Flujo de Efectivo
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-green-100 max-w-5xl mx-auto leading-relaxed mb-8">
                Sistema integral de gestión de caja que automatiza el control de efectivo, elimina errores humanos 
                y proporciona visibilidad total en tiempo real. Diseñado para empresas grandes que requieren 
                máxima precisión y cumplimiento normativo.
              </p>
            </motion.div>

            {/* Métricas hero */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
            >
              {heroMetrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl hover:scale-105 transition-transform"
                >
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    <AnimatedCounter 
                      end={Number.parseInt(metric.value.replace(/[^\d]/g, ''))} 
                      suffix={metric.value.replace(/[\d]/g, '')}
                    />
                  </div>
                  <div className="text-green-200 text-sm mb-1">{metric.label}</div>
                  <div className="text-green-300 text-xs">{metric.change} este año</div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-emerald-700 hover:to-teal-700 text-white px-12 py-6 rounded-2xl text-xl font-semibold shadow-2xl hover:shadow-green-500/25 transition-all duration-300 hover:scale-105"
                onClick={() => scrollToSection("modulos")}
              >
                <DollarSign className="w-6 h-6 mr-3" />
                Explorar Módulos
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 text-white hover:bg-white hover:text-green-900 px-12 py-6 rounded-2xl text-xl font-semibold backdrop-blur-sm transition-all duration-300 hover:scale-105"
              >
                <Eye className="w-6 h-6 mr-3" />
                Demo en Vivo
              </Button>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </motion.div>
        </section>

        {/* Módulos Section */}
        <section id="modulos" className="py-24 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-emerald-50/50"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <Badge className="mb-6 bg-green-100 text-green-800 px-6 py-3 text-lg">
                <Wallet className="w-5 h-5 mr-2" />
                Módulos Especializados
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
                Gestión Completa de
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Caja y Efectivo
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Cuatro módulos integrados que cubren todas las necesidades de control de efectivo de tu empresa. 
                Desde la gestión básica hasta análisis predictivo con inteligencia artificial.
              </p>
            </motion.div>

            <Tabs value={selectedModule} onValueChange={setSelectedModule} className="w-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <TabsList className="grid grid-cols-2 lg:grid-cols-4 w-full mb-16 h-auto p-3 bg-gray-100/80 backdrop-blur-sm rounded-3xl">
                  {cajaModules.map((module, index) => {
                    const IconComponent = module.icon
                    return (
                      <motion.div
                        key={module.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <TabsTrigger
                          value={module.id}
                          className="flex flex-col items-center p-8 data-[state=active]:bg-white data-[state=active]:shadow-xl rounded-2xl transition-all duration-300"
                        >
                          <motion.div
                            className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${module.color} flex items-center justify-center mb-4 shadow-lg`}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                          >
                            <IconComponent className="w-8 h-8 text-white" />
                          </motion.div>
                          <span className="text-base font-semibold">{module.name}</span>
                          <span className="text-sm text-gray-600 mt-1 text-center">{module.description}</span>
                        </TabsTrigger>
                      </motion.div>
                    )
                  })}
                </TabsList>
              </motion.div>

              <AnimatePresence mode="wait">
                {cajaModules.map((module) => (
                  <TabsContent key={module.id} value={module.id} className="mt-16">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.6 }}
                      className="grid lg:grid-cols-2 gap-16 items-center"
                    >
                      {/* Contenido del módulo */}
                      <div className="space-y-8">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div className="flex items-center gap-6 mb-6">
                            <div className={`w-20 h-20 rounded-3xl bg-gradient-to-r ${module.color} flex items-center justify-center shadow-xl`}>
                              <module.icon className="w-10 h-10 text-white" />
                            </div>
                            <div>
                              <h3 className="text-3xl font-bold text-gray-900">{module.name}</h3>
                              <p className="text-gray-600 text-lg mt-2">{module.fullDescription}</p>
                            </div>
                          </div>
                        </motion.div>

                        {/* Estadísticas del módulo */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          className="grid grid-cols-2 md:grid-cols-3 gap-4"
                        >
                          {Object.entries(module.stats).map(([key, value], index) => (
                            <div key={key} className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
                              <div className="text-2xl font-bold text-green-600 mb-1">{value}</div>
                              <div className="text-sm text-green-700 capitalize">{key.replace("_", " ")}</div>
                            </div>
                          ))}
                        </motion.div>

                        {/* Características principales */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                          className="space-y-6"
                        >
                          <h4 className="font-bold text-xl text-gray-900 flex items-center gap-3">
                            <Sparkles className="w-6 h-6 text-yellow-500" />
                            Características Principales:
                          </h4>
                          <div className="grid gap-3">
                            {module.features.slice(0, 6).map((feature, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                                whileHover={{ x: 5 }}
                              >
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 leading-relaxed">{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>

                        {/* Beneficios */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 }}
                          className="space-y-4"
                        >
                          <h4 className="font-bold text-xl text-gray-900 flex items-center gap-3">
                            <Target className="w-6 h-6 text-blue-500" />
                            Beneficios Clave:
                          </h4>
                          <div className="grid gap-3">
                            {module.benefits.map((benefit, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 + index * 0.1 }}
                                className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl"
                              >
                                <Award className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                                <span className="text-blue-900 font-medium">{benefit}</span>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>

                        {/* Casos de uso */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8 }}
                          className="space-y-4"
                        >
                          <h4 className="font-bold text-xl text-gray-900 flex items-center gap-3">
                            <Users className="w-6 h-6 text-purple-500" />
                            Ideal Para:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {module.useCases.map((useCase, index) => (
                              <Badge 
                                key={index}
                                className="bg-purple-100 text-purple-800 px-3 py-1 text-sm"
                              >
                                {useCase}
                              </Badge>
                            ))}
                          </div>
                        </motion.div>

                        {/* Botones de acción */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.9 }}
                          className="flex flex-col sm:flex-row gap-4 pt-6"
                        >
                          <Button
                            className={`bg-gradient-to-r ${module.color} text-white px-8 py-3 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
                          >
                            <Eye className="w-5 h-5 mr-2" />
                            Ver Demo de {module.name}
                          </Button>
                          <Button 
                            variant="outline" 
                            className="px-8 py-3 font-semibold rounded-xl border-2 hover:bg-gray-50"
                          >
                            <Download className="w-5 h-5 mr-2" />
                            Descargar Información
                          </Button>
                        </motion.div>
                      </div>

                      {/* Imagen/Preview del módulo */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="relative group"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-r ${module.color} rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                        <motion.div
                          className="relative z-10 bg-white rounded-3xl shadow-2xl overflow-hidden"
                          whileHover={{ scale: 1.02, rotateY: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Image
                            src={module.image || "/placeholder.svg"}
                            alt={`Módulo ${module.name}`}
                            width={700}
                            height={500}
                            className="w-full h-auto"
                          />
                          
                          {/* Overlay con información adicional */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                            <div className="text-white">
                              <h4 className="text-xl font-bold mb-2">{module.name}</h4>
                              <p className="text-sm opacity-90 mb-4">{module.description}</p>
                              <div className="flex flex-wrap gap-2">
                                {Object.entries(module.stats).slice(0, 3).map(([key, value]) => (
                                  <Badge key={key} className="bg-white/20 text-white border-white/30">
                                    {value}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Indicadores de características */}
                          <div className="absolute top-6 right-6 space-y-2">
                            {module.features.slice(0, 3).map((feature, idx) => (
                              <div
                                key={idx}
                                className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full text-xs font-medium text-gray-800 shadow-lg max-w-[200px] truncate"
                              >
                                {feature}
                              </div>
                            ))}
                          </div>

                          {/* Icono del módulo */}
                          <div className="absolute bottom-6 left-6">
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${module.color} flex items-center justify-center shadow-xl`}>
                              <module.icon className="w-8 h-8 text-white" />
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </TabsContent>
                ))}
              </AnimatePresence>
            </Tabs>
          </div>
        </section>

        {/* Características Avanzadas Section */}
        <section id="caracteristicas" className="py-24 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.08),transparent_50%)]"></div>
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.08),transparent_50%)]"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <Badge className="mb-6 bg-green-100 text-green-800 px-6 py-3 text-lg">
                <Zap className="w-5 h-5 mr-2" />
                Características Avanzadas
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
                Tecnología de
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Vanguardia
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Herramientas inteligentes que transforman la gestión de efectivo en tu empresa con automatización 
                avanzada, inteligencia artificial y control total en tiempo real.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {advancedFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-gradient-to-br from-white to-gray-50 overflow-hidden">
                    <CardHeader className="pb-4 relative">
                      <div className="flex items-start justify-between mb-4">
                        <motion.div 
                          className={`p-4 bg-gradient-to-r ${feature.color} rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                          whileHover={{ rotate: 10 }}
                        >
                          <feature.icon className="w-8 h-8" />
                        </motion.div>
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          {feature.benefit}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 mb-3">{feature.title}</CardTitle>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        {feature.details.map((detail, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-600">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Beneficios Empresariales Section */}
        <section id="beneficios" className="py-24 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <Badge className="mb-6 bg-green-500/20 text-green-300 border-green-400/30 px-6 py-3 text-lg">
                <TrendingUp className="w-5 h-5 mr-2" />
                Resultados Comprobados
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
                Impacto Medible en
                <span className="block bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  tu Empresa
                </span>
              </h2>
              <p className="text-xl text-green-100 max-w-4xl mx-auto leading-relaxed">
                Nuestros clientes experimentan mejoras significativas y retorno de inversión desde el primer mes 
                de implementación del módulo de caja.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {companyBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group"
                >
                  <motion.div
                    className={`w-24 h-24 bg-gradient-to-r ${benefit.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-3xl transition-all duration-300`}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <benefit.icon className="w-12 h-12 text-white" />
                  </motion.div>
                  
                  <motion.div
                    className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text mb-4"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.2, type: "spring", stiffness: 200 }}
                  >
                    {benefit.stat}
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold mb-4">{benefit.title}</h3>
                  <p className="text-green-100 leading-relaxed mb-6">{benefit.description}</p>
                  
                  <div className="space-y-2">
                    {benefit.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-green-200">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                    <div className="text-xs text-green-300 mb-1">ROI Promedio</div>
                    <div className="font-bold text-white">{benefit.roi}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonios Detallados Section */}
        <section id="testimonios" className="py-24 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <Badge className="mb-6 bg-green-100 text-green-800 px-6 py-3 text-lg">
                <Star className="w-5 h-5 mr-2" />
                Casos de Éxito Reales
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
                Historias de
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Transformación
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Empresas reales que han transformado su gestión de efectivo con resultados medibles y 
                retorno de inversión comprobado.
              </p>
            </motion.div>

            <div className="space-y-16">
              {realTestimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
                >
                  {/* Contenido del testimonio */}
                  <div className={`space-y-8 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    {/* Header del cliente */}
                    <div className="flex items-start gap-6">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={80}
                        height={80}
                        className="rounded-full border-4 border-green-100"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900">{testimonial.name}</h3>
                        <p className="text-green-600 font-semibold">{testimonial.position}</p>
                        <p className="text-gray-600">{testimonial.business}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {testimonial.employees}
                          </span>
                          <span className="flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            {testimonial.locations}
                          </span>
                          <Badge className="bg-blue-100 text-blue-800">{testimonial.industry}</Badge>
                        </div>
                      </div>
                      <div className="flex text-yellow-400">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                    </div>

                    {/* Cita principal */}
                    <blockquote className="text-lg text-gray-700 leading-relaxed italic border-l-4 border-green-500 pl-6 bg-green-50 p-6 rounded-r-xl">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Problema y Solución */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-red-50 rounded-xl">
                        <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" />
                          Desafío Anterior
                        </h4>
                        <p className="text-red-800 text-sm">{testimonial.challenge}</p>
                        <div className="mt-4 text-xs text-red-600">
                          <span className="font-semibold">Antes:</span> {testimonial.before}
                        </div>
                      </div>
                      <div className="p-6 bg-green-50 rounded-xl">
                        <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Solución Karpentter
                        </h4>
                        <p className="text-green-800 text-sm">{testimonial.solution}</p>
                        <div className="mt-4 text-xs text-green-600">
                          <span className="font-semibold">Ahora:</span> {testimonial.after}
                        </div>
                      </div>
                    </div>

                    {/* Resultados medibles */}
                    <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-6 text-white">
                      <h4 className="font-bold mb-4 flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        Resultados Medibles
                      </h4>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold">{testimonial.savings}</div>
                          <div className="text-sm text-green-200">Ahorro mensual</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold">{testimonial.timeReduction}</div>
                          <div className="text-sm text-green-200">Reducción tiempo</div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {testimonial.results.map((result, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-300 flex-shrink-0 mt-0.5" />
                            <span>{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Imagen/Gráfico del caso */}
                  <motion.div
                    className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-3xl p-8 text-white">
                      <div className="text-center mb-6">
                        <h4 className="text-xl font-bold mb-2">{testimonial.business}</h4>
                        <p className="text-green-200">{testimonial.industry}</p>
                      </div>
                      
                      {/* Métricas visuales */}
                      <div className="space-y-6">
                        <div className="text-center">
                          <div className="text-4xl font-bold mb-2">{testimonial.savings}</div>
                          <div className="text-green-200">Ahorro Mensual Comprobado</div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div className="bg-white/20 rounded-xl p-4">
                            <div className="text-2xl font-bold">{testimonial.timeReduction}</div>
                            <div className="text-xs text-green-200">Menos tiempo</div>
                          </div>
                          <div className="bg-white/20 rounded-xl p-4">
                            <div className="text-2xl font-bold">{testimonial.employees}</div>
                            <div className="text-xs text-green-200">Beneficiados</div>
                          </div>
                        </div>

                        <div className="bg-white/10 rounded-xl p-4">
                          <h5 className="font-semibold mb-3 text-center">Mejoras Principales</h5>
                          <div className="space-y-2">
                            {testimonial.results.slice(0, 3).map((result, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-sm">
                                <div className="w-2 h-2 bg-green-300 rounded-full"></div>
                                <span className="truncate">{result}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Dashboard e Inteligencia Section */}
        <section id="dashboard" className="py-24 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <Badge className="mb-6 bg-green-100 text-green-800 px-6 py-3 text-lg">
                <BarChart3 className="w-5 h-5 mr-2" />
                Dashboard Inteligente
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
                Inteligencia en
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Tiempo Real
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Monitorea todos los movimientos de efectivo con dashboards interactivos, análisis predictivo 
                con IA y reportes automáticos que te ayudan a tomar decisiones informadas.
              </p>
            </motion.div>

            {/* Métricas principales del dashboard */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
            >
              {[
                {
                  title: "Efectivo Total",
                  value: "₡24,567,890",
                  change: "+12.5%",
                  icon: DollarSign,
                  color: "from-green-500 to-emerald-500",
                  trend: "up"
                },
                {
                  title: "Ingresos Hoy",
                  value: "₡8,901,234",
                  change: "+8.2%",
                  icon: TrendingUp,
                  color: "from-blue-500 to-cyan-500",
                  trend: "up"
                },
                {
                  title: "Egresos Hoy",
                  value: "₡2,345,678",
                  change: "-5.1%",
                  icon: TrendingDown,
                  color: "from-orange-500 to-red-500",
                  trend: "down"
                },
                {
                  title: "Transacciones",
                  value: "12,847",
                  change: "+15.3%",
                  icon: Receipt,
                  color: "from-purple-500 to-pink-500",
                  trend: "up"
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                      <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                      <motion.div
                        className={`h-12 w-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <stat.icon className="h-6 w-6 text-white" />
                      </motion.div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <motion.div
                        className="text-2xl font-bold text-gray-900 mb-2"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: index * 0.1, type: "spring" }}
                      >
                        {stat.value}
                      </motion.div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {stat.change}
                        </span>
                        <span className="text-xs text-gray-500">vs ayer</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Preview del dashboard principal */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-16"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Ejecutivo</h3>
                    <p className="text-gray-600">Vista en tiempo real de todas las operaciones de caja</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-green-100 text-green-800">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                      En vivo
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800">
                      <Clock className="w-3 h-3 mr-1" />
                      Actualizado ahora
                    </Badge>
                  </div>
                </div>
                
                <div className="h-96 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-green-200">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Dashboard Interactivo</h4>
                    <p className="text-gray-600 max-w-md">
                      Gráficos en tiempo real, alertas inteligentes, análisis predictivo y KPIs personalizables
                    </p>
                    <Button className="mt-4 bg-green-600 hover:bg-green-700">
                      <Eye className="w-4 h-4 mr-2" />
                      Ver Demo Interactivo
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Características de inteligencia artificial */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-12 text-white"
            >
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold mb-4">Inteligencia Artificial Aplicada</h3>
                <p className="text-green-100 text-lg max-w-3xl mx-auto">
                  Nuestro sistema de IA analiza patrones, predice tendencias y te alerta sobre situaciones 
                  que requieren atención inmediata.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Eye,
                    title: "Detección de Anomalías",
                    description: "Identifica automáticamente patrones inusuales en transacciones y alerta sobre posibles fraudes o errores.",
                    metrics: "99.7% precisión"
                  },
                  {
                    icon: TrendingUpIcon,
                    title: "Predicción de Flujo",
                    description: "Predice el flujo de efectivo futuro basado en patrones históricos y tendencias estacionales.",
                    metrics: "96% precisión"
                  },
                  {
                    icon: AlertTriangle,
                    title: "Alertas Inteligentes",
                    description: "Notificaciones proactivas sobre límites, vencimientos y oportunidades de optimización.",
                    metrics: "24/7 monitoreo"
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-colors"
                  >
                    <motion.div
                      className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h4 className="text-xl font-bold mb-4">{feature.title}</h4>
                    <p className="text-green-100 text-sm mb-4 leading-relaxed">{feature.description}</p>
                    <Badge className="bg-white/20 text-white border-white/30">
                      {feature.metrics}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Integraciones Section */}
        <section id="integraciones" className="py-24 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <Badge className="mb-6 bg-green-100 text-green-800 px-6 py-3 text-lg">
                <Globe className="w-5 h-5 mr-2" />
                Integraciones Nativas
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
                Conecta con Todo
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  tu Ecosistema
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Integraciones nativas con más de 50 sistemas bancarios, contables y de pagos para un 
                funcionamiento sin fricciones con tu infraestructura actual.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {integrations.map((integration, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-gradient-to-br from-white to-gray-50">
                    <CardHeader className="text-center pb-4">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300"
                        whileHover={{ scale: 1.1, rotate: 10 }}
                      >
                        <integration.icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <CardTitle className="text-xl font-bold text-gray-900 mb-2">{integration.name}</CardTitle>
                      <p className="text-gray-600 text-sm leading-relaxed">{integration.description}</p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      {/* Partners principales */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-3 text-sm">Partners Principales:</h4>
                        <div className="flex flex-wrap gap-1">
                          {integration.partners.map((partner, idx) => (
                            <Badge key={idx} className="bg-green-100 text-green-800 text-xs">
                              {partner}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Características */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 text-sm">Características:</h4>
                        <div className="space-y-2">
                          {integration.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-xs text-gray-600">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Sección de API y desarrollo personalizado */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-20 bg-gradient-to-br from-gray-900 to-green-900 rounded-3xl p-12 text-white"
            >
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold mb-4">¿Necesitas una Integración Personalizada?</h3>
                <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                  Nuestro equipo de desarrollo puede crear integraciones personalizadas con cualquier sistema 
                  que uses actualmente en tu empresa.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-8">
                {[
                  {
                    icon: Settings,
                    title: "API REST Completa",
                    description: "Documentación completa y SDK disponibles para desarrolladores",
                  },
                  {
                    icon: Code2,
                    title: "Desarrollo Personalizado",
                    description: "Creamos conectores específicos para tus sistemas internos",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Seguridad Garantizada",
                    description: "Todas las integraciones cumplen estándares bancarios de seguridad",
                  },
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-bold mb-2">{item.title}</h4>
                    <p className="text-gray-300 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Button className="bg-white text-green-900 hover:bg-gray-100 px-8 py-3 font-semibold">
                  <Settings className="w-5 h-5 mr-2" />
                  Consultar Integración Personalizada
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Precios Section */}
        <section id="precios" className="py-24 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <Badge className="mb-6 bg-green-100 text-green-800 px-6 py-3 text-lg">
                <Calculator className="w-5 h-5 mr-2" />
                Planes y Precios
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
                Solución para Cada
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Tamaño de Empresa
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Desde pequeñas empresas hasta corporaciones multinacionales. Encuentra el plan perfecto 
                para tus necesidades específicas de control de efectivo.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative ${plan.highlighted ? 'lg:scale-105' : ''}`}
                >
                  <Card className={`h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white ${
                    plan.highlighted ? 'ring-4 ring-green-500 relative' : ''
                  }`}>
                    {plan.highlighted && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-green-600 text-white px-6 py-2 text-sm font-bold">
                          MÁS POPULAR
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="text-center pb-8">
                      <CardTitle className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</CardTitle>
                      <p className="text-gray-600 mb-6">{plan.subtitle}</p>
                      
                      <div className="mb-6">
                        <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                        <span className="text-gray-600">{plan.period}</span>
                      </div>
                      
                      <p className="text-gray-600 text-sm leading-relaxed">{plan.description}</p>
                    </CardHeader>

                    <CardContent className="pt-0">
                      {/* Características incluidas */}
                      <div className="mb-8">
                        <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          Incluido:
                        </h4>
                        <div className="space-y-3">
                          {plan.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-gray-600">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Limitaciones */}
                      {plan.limitations && plan.limitations.length > 0 && (
                        <div className="mb-8">
                          <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-orange-500" />
                            Limitaciones:
                          </h4>
                          <div className="space-y-2">
                            {plan.limitations.map((limitation, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <div className="w-4 h-4 border border-orange-300 rounded flex-shrink-0 mt-0.5"></div>
                                <span className="text-sm text-gray-500">{limitation}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Ideal para */}
                      <div className="mb-8">
                        <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                          <Target className="w-5 h-5 text-blue-500" />
                          Ideal para:
                        </h4>
                        <p className="text-sm text-gray-600">{plan.ideal}</p>
                      </div>

                      {/* Botón CTA */}
                      <Button 
                        className={`w-full py-4 font-semibold rounded-xl transition-all duration-300 ${
                          plan.highlighted 
                            ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl' 
                            : 'bg-gray-900 hover:bg-gray-800 text-white'
                        }`}
                      >
                        {plan.ctaText}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Garantía y soporte */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center bg-green-600 rounded-3xl p-12 text-white"
            >
              <h3 className="text-2xl font-bold mb-6">Garantía Total de Satisfacción</h3>
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                {[
                  {
                    icon: Shield,
                    title: "30 Días de Prueba",
                    description: "Prueba completa sin compromiso con todos los datos y funcionalidades"
                  },
                  {
                    icon: RefreshCw,
                    title: "Implementación Gratuita",
                    description: "Migración de datos y configuración inicial sin costo adicional"
                  },
                  {
                    icon: UserCheck,
                    title: "Soporte Especializado",
                    description: "Equipo dedicado de consultores en gestión de efectivo"
                  }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <item.icon className="w-12 h-12 mx-auto mb-4 text-green-200" />
                    <h4 className="font-bold mb-2">{item.title}</h4>
                    <p className="text-green-100 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
              <p className="text-green-100 max-w-2xl mx-auto">
                Si no estás completamente satisfecho en los primeros 30 días, te devolvemos el 100% de tu inversión. 
                Sin preguntas, sin complicaciones.
              </p>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-white relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <Badge className="mb-6 bg-green-100 text-green-800 px-6 py-3 text-lg">
                <FileText className="w-5 h-5 mr-2" />
                Preguntas Frecuentes
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
                Resolvemos tus
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Dudas
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Las respuestas a las preguntas más comunes sobre nuestro módulo de caja y su implementación.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Accordion type="single" collapsible className="space-y-4">
                {faqItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <AccordionItem 
                      value={`item-${index}`} 
                      className="bg-gray-50 rounded-xl border-0 overflow-hidden"
                    >
                      <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-100 transition-colors">
                        <span className="text-left font-semibold text-gray-900">{item.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-4">
                        <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </motion.div>

            {/* CTA adicional */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">¿Tienes más preguntas?</h3>
                <p className="text-gray-600 mb-6">
                  Nuestro equipo de especialistas está disponible para resolver cualquier duda específica sobre tu caso.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                    <Users className="w-5 h-5 mr-2" />
                    Hablar con un Especialista
                  </Button>
                  <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-3">
                    <FileText className="w-5 h-5 mr-2" />
                    Descargar Guía Completa
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Final */}
        <section id="cta" className="py-24 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-green-600/20 to-emerald-600/20 animate-pulse"></div>
          </div>

          <FloatingCashParticles />

          <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                Transforma tu Control
                <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  de Efectivo Hoy
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-green-100 mb-12 max-w-3xl mx-auto leading-relaxed">
                Únete a más de 2,500 empresas que ya optimizaron su gestión de caja con nuestro módulo avanzado. 
                Resultados comprobados desde el primer día.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                <Button
                  size="lg"
                  className="bg-white text-green-600 hover:bg-green-50 px-12 py-6 rounded-2xl text-xl font-semibold shadow-2xl hover:shadow-white/25 transition-all duration-300 hover:scale-105"
                >
                  <DollarSign className="w-6 h-6 mr-3" />
                  Comenzar Prueba Gratuita
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white hover:text-green-600 px-12 py-6 rounded-2xl text-xl font-semibold backdrop-blur-sm transition-all duration-300 hover:scale-105"
                >
                  <Calendar className="w-6 h-6 mr-3" />
                  Agendar Demo Personal
                </Button>
              </div>

              {/* Garantías finales */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl">
                  <div className="text-4xl font-bold text-white mb-2">30 días</div>
                  <div className="text-green-200 mb-2">Prueba gratuita completa</div>
                  <div className="text-green-300 text-sm">Sin compromiso ni tarjeta de crédito</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl">
                  <div className="text-4xl font-bold text-white mb-2">24/7</div>
                  <div className="text-green-200 mb-2">Soporte especializado</div>
                  <div className="text-green-300 text-sm">Consultores certificados disponibles</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl">
                  <div className="text-4xl font-bold text-white mb-2">99.9%</div>
                  <div className="text-green-200 mb-2">Disponibilidad garantizada</div>
                  <div className="text-green-300 text-sm">SLA empresarial incluido</div>
                </div>
              </div>

              {/* Testimonios resumidos */}
              <div className="mt-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-6">Resultados Reales de Nuestros Clientes</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-white">₡2.1M</div>
                    <div className="text-green-200 text-sm">Ahorro promedio mensual</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">95%</div>
                    <div className="text-green-200 text-sm">Reducción de errores</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">15h</div>
                    <div className="text-green-200 text-sm">Tiempo ahorrado/semana</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">100%</div>
                    <div className="text-green-200 text-sm">Satisfacción garantizada</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>\
    </>
