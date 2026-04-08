"use client"

import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function CentroSeguridadSection() {
  return (
    <Card className="w-full">
      <CardContent className="flex flex-col items-center justify-center gap-4 p-4">
        <h2 className="text-2xl font-bold mb-4">Centro de Seguridad</h2>
        <p className="text-gray-700 text-center text-justify">
          Conozca cómo Karpentter Cloud Solutions protege su privacidad y gestiona sus datos personales. Información
          sobre nuestras prácticas de seguridad y consejos para mantener su cuenta segura.
        </p>
        <Link href="/privacidad/centro-de-seguridad" className="text-blue-600 hover:underline">
          Visitar Centro de Seguridad
        </Link>
      </CardContent>
    </Card>
  )
}
