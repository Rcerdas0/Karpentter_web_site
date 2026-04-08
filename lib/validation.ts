// Funciones de validación para el formulario de contacto

export function sanitizeInput(input: string): string {
  // Eliminar caracteres potencialmente peligrosos
  return input.replace(/<[^>]*>/g, "").trim()
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePhone(phone: string): boolean {
  // Permitir solo números y algunos caracteres especiales como + - ()
  const phoneRegex = /^[0-9+\-() ]*$/
  return phoneRegex.test(phone)
}

export function validateIdNumber(id: string): boolean {
  // Validación básica para números de identificación
  return /^[0-9]*$/.test(id)
}

export function validateMessage(message: string): boolean {
  // Mensaje debe tener al menos 10 caracteres
  return message.length >= 10
}
