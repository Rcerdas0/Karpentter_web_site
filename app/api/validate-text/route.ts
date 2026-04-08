import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json()

    // Aquí normalmente se haría una llamada a un servicio de IA
    // Por ahora, implementamos una validación simple
    const isValid = validateTextLocally(prompt)

    return NextResponse.json({ isValid })
  } catch (error) {
    console.error("Error validating text:", error)
    return NextResponse.json({ error: "Error validating text" }, { status: 500 })
  }
}

function validateTextLocally(prompt: string): boolean {
  // Extraer el texto a validar
  const match = prompt.match(/"([^"]*)"/)
  if (!match || !match[1]) return false

  const text = match[1]

  // Validaciones básicas
  if (text.length < 3) return false

  // Detectar patrones repetitivos
  const repeatedPattern = /(.)\1{3,}/
  if (repeatedPattern.test(text)) return false

  // Detectar caracteres no deseados
  const unwantedChars = /[<>{}[\]]/
  if (unwantedChars.test(text)) return false

  // Detectar texto sin sentido (secuencias aleatorias de letras)
  const randomLetterSequence = /[bcdfghjklmnpqrstvwxz]{5,}|[aeiou]{5,}/i
  if (randomLetterSequence.test(text)) return false

  return true
}
