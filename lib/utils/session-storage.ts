/**
 * Utilidades para manejar el almacenamiento de sesión
 * Usado para prevenir spam y abuso en formularios
 */

// Incrementa y devuelve el contador de intentos para una acción específica
export function incrementAttemptCounter(action: string): number {
  if (typeof window === "undefined") return 0

  try {
    const key = `${action}_attempts`
    const currentValue = sessionStorage.getItem(key)
    const attempts = currentValue ? Number.parseInt(currentValue, 10) + 1 : 1

    sessionStorage.setItem(key, attempts.toString())
    return attempts
  } catch (error) {
    console.error("Error al acceder a sessionStorage:", error)
    return 0
  }
}

// Obtiene el contador de intentos actual
export function getAttemptCounter(action: string): number {
  if (typeof window === "undefined") return 0

  try {
    const key = `${action}_attempts`
    const currentValue = sessionStorage.getItem(key)
    return currentValue ? Number.parseInt(currentValue, 10) : 0
  } catch (error) {
    console.error("Error al acceder a sessionStorage:", error)
    return 0
  }
}

// Registra el tiempo de inicio para una acción
export function setStartTime(action: string): void {
  if (typeof window === "undefined") return

  try {
    const key = `${action}_start_time`
    sessionStorage.setItem(key, Date.now().toString())
  } catch (error) {
    console.error("Error al acceder a sessionStorage:", error)
  }
}

// Obtiene el tiempo transcurrido desde el inicio de una acción en milisegundos
export function getElapsedTime(action: string): number {
  if (typeof window === "undefined") return 0

  try {
    const key = `${action}_start_time`
    const startTime = sessionStorage.getItem(key)

    if (!startTime) return 0

    return Date.now() - Number.parseInt(startTime, 10)
  } catch (error) {
    console.error("Error al acceder a sessionStorage:", error)
    return 0
  }
}

// Limpia todos los contadores y tiempos para una acción
export function resetActionTracking(action: string): void {
  if (typeof window === "undefined") return

  try {
    sessionStorage.removeItem(`${action}_attempts`)
    sessionStorage.removeItem(`${action}_start_time`)
  } catch (error) {
    console.error("Error al acceder a sessionStorage:", error)
  }
}
