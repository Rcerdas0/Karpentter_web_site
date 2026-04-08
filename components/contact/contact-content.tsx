"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin } from "lucide-react"
import { traducciones } from "@/utils/translations"
import { sanitizeInput, validateEmail, validateMessage } from "@/lib/validation"
import dynamic from "next/dynamic"
import { motion } from "framer-motion"

// Importar CryptoJS y ReCAPTCHA de forma dinámica para evitar errores de SSR
const CryptoJS = dynamic(() => import("crypto-js"), { ssr: false })
const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), { ssr: false })

export default function ContactContent() {
  const [idioma, setIdioma] = useState("es")
  const [isCostaRica, setIsCostaRica] = useState(false)
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    correo: "",
    telefono: "",
    tipoProyecto: "",
    direccion: "",
    mensaje: "",
    cedula: "",
    razonSocial: "",
    tipoPersona: "",
    actividadPrincipal: "",
  })
  const [contribuyenteInfo, setContribuyenteInfo] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [recaptchaValue, setRecaptchaValue] = useState(null)
  const t = traducciones[idioma] || traducciones.es

  const mailtoLink = `mailto:info@karpentter.com?subject=Solicitud de información - Cliente desde Página Web&body=Hola equipo de Karpentter,%0D%0A%0D%0AEstoy interesado en saber más sobre sus servicios. Me encantaría que me contactaran para conversar sobre cómo podemos trabajar juntos.%0D%0A%0D%0A¡Espero su mensaje!%0D%0A%0D%0ASaludos,`

  useEffect(() => {
    setIsCostaRica(true)
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    const sanitizedValue = sanitizeInput(value)

    let isValid = true
    switch (name) {
      case "nombre":
      case "apellidos":
        isValid = /^[a-zA-Z\s]*$/.test(sanitizedValue)
        break
      case "correo":
        isValid = validateEmail(sanitizedValue)
        break
      case "telefono":
        isValid = /^[0-9]*$/.test(sanitizedValue) // Allow only numbers
        break
      case "cedula":
        isValid = /^[0-9]*$/.test(sanitizedValue) // Allow only numbers
        break
      case "mensaje":
        isValid = validateMessage(sanitizedValue)
        break
      default:
        break
    }

    if (isValid) {
      setFormData((prevState) => ({
        ...prevState,
        [name]: sanitizedValue,
      }))

      if (name === "cedula" && sanitizedValue.length >= 9) {
        fetchContribuyenteInfo(sanitizedValue)
      }
    } else {
      alert(`Entrada inválida para el campo ${name}`)
    }
  }

  const handleSelectChange = (value) => {
    setFormData((prevState) => ({
      ...prevState,
      tipoProyecto: value,
    }))
  }

  const fetchContribuyenteInfo = async (cedula) => {
    try {
      const response = await fetch(`https://api.hacienda.go.cr/fe/ae?identificacion=${cedula}`)
      if (response.ok) {
        const data = await response.json()
        setContribuyenteInfo(data)
        setFormData((prevState) => ({
          ...prevState,
          razonSocial: data.nombre,
          tipoPersona: data.tipoIdentificacion === "01" ? "Física" : "Jurídica",
          actividadPrincipal: data.actividades[0]?.descripcion || "",
        }))
      } else {
        console.error("Error fetching contribuyente info")
      }
    } catch (error) {
      console.error("Error:", error)
    }
  }

  const encryptData = (data) => {
    if (typeof CryptoJS === "undefined") return null

    const secretKey = process.env.NEXT_PUBLIC_SECRET_KEY
    if (!secretKey) {
      console.error("Secret key is not defined")
      return null
    }
    return CryptoJS.AES.encrypt(JSON.stringify(data), secretKey).toString()
  }

  const handleCaptchaChange = (value) => {
    setRecaptchaValue(value)
  }

  const validateWithAI = async (text, field) => {
    try {
      const response = await fetch("/api/validate-text", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: `Por favor, revisa si el siguiente texto es coherente y tiene sentido. Este es un ${field}: "${text}". Responde solo con "true" o "false".`,
        }),
      })

      if (!response.ok) {
        throw new Error("AI validation failed")
      }

      const data = await response.json()
      return data.isValid
    } catch (error) {
      console.error("Error en la validación con IA:", error)
      return false // Si falla la IA, no permitir la solicitud
    }
  }

  const isMeaningfulText = (text) => {
    const repeatedPattern = /(.)\1{3,}/ // Detecta 4 o más caracteres repetidos
    return text.length > 3 && !repeatedPattern.test(text)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!recaptchaValue) {
      alert("Por favor, complete el reCAPTCHA")
      return
    }

    setIsSubmitting(true)

    // Validación básica para evitar texto incoherente
    if (
      formData.nombre.length < 3 ||
      formData.apellidos.length < 3 ||
      !/^[a-zA-Z\s]*$/.test(formData.nombre) ||
      !/^[a-zA-Z\s]*$/.test(formData.apellidos)
    ) {
      alert(t.contacto.formulario.errorNombre)
      setIsSubmitting(false)
      return
    }

    if (formData.mensaje.length < 10 || !isMeaningfulText(formData.mensaje)) {
      alert(t.contacto.formulario.errorMensaje)
      setIsSubmitting(false)
      return
    }

    // Validación con IA
    const nameIsValid = await validateWithAI(formData.nombre, "nombre")
    const lastNameIsValid = await validateWithAI(formData.apellidos, "apellidos")
    const messageIsValid = await validateWithAI(formData.mensaje, "mensaje")

    if (!nameIsValid || !lastNameIsValid || !messageIsValid) {
      alert(t.contacto.formulario.errorAI)
      setIsSubmitting(false)
      return
    }

    const encryptedData = encryptData(formData)
    if (!encryptedData) {
      alert("Error: Unable to encrypt form data. Please try again.")
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ encryptedData, recaptchaValue }),
      })

      if (response.ok) {
        alert(t.contacto.formulario.exitoEnvio)
        setFormData({
          nombre: "",
          apellidos: "",
          correo: "",
          telefono: "",
          tipoProyecto: "",
          direccion: "",
          mensaje: "",
          cedula: "",
          razonSocial: "",
          tipoPersona: "",
          actividadPrincipal: "",
        })
        setRecaptchaValue(null)
        if (window.grecaptcha) {
          window.grecaptcha.reset()
        }
      } else {
        const errorData = await response.json()
        throw new Error(errorData.error || "Error al enviar el formulario")
      }
    } catch (error) {
      console.error("Error:", error)
      alert(t.contacto.formulario.errorEnvio + " " + error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      className="flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="w-full"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <motion.div
          className="relative w-full overflow-hidden h-[350px] md:h-auto"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Animated overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-transparent z-10"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          />

          {/* Floating particles */}
          <div className="absolute inset-0 z-5 opacity-50 md:opacity-100">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 md:w-2 md:h-2 bg-blue-400/20 md:bg-blue-400/30 rounded-full"
                style={{
                  left: `${20 + i * 30}%`,
                  top: `${20 + i * 20}%`,
                }}
                animate={{
                  y: [-10, 10, -10],
                  x: [-5, 5, -5],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: Math.random() * 1,
                }}
              />
            ))}
            {/* Estas partículas solo se muestran en pantallas más grandes */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i + 3}
                className="hidden md:block absolute w-2 h-2 bg-blue-400/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-20, 20, -20],
                  x: [-10, 10, -10],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Contador_publico_Autorizado_Costa_Rica.jpg-Z45S2sLkmmjSIxagmdWmcHHmPKrbYw.jpeg"
            alt="Professional Business Communication - Karpentter Contact"
            width={2560}
            height={400}
            quality={100}
            className="w-full h-[350px] object-cover object-right md:object-center"
            priority
          />
        </motion.div>

        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="flex flex-col md:flex-row gap-12 mt-12"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.div
              className="w-full md:w-1/2 bg-blue-900 text-white p-8 rounded-lg relative overflow-hidden"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)",
              }}
            >
              {/* Animated background pattern */}
              <motion.div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.3) 1px, transparent 0)`,
                  backgroundSize: "20px 20px",
                }}
                animate={{
                  backgroundPosition: ["0px 0px", "20px 20px", "0px 0px"],
                }}
                transition={{
                  duration: 10,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />

              <motion.h2
                className="text-3xl font-bold mb-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                {t.contacto?.titulo || "Contacto"}
              </motion.h2>

              <motion.p
                className="mb-8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.4 }}
              >
                {t.contacto?.descripcion ||
                  "Aumente la eficiencia de su negocio con nuestras soluciones automatizadas y seguras."}
              </motion.p>

              <motion.h3
                className="text-2xl font-semibold mb-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.6 }}
              >
                {t.contacto?.ubicacion || "Costa Rica"}
              </motion.h3>

              <motion.div
                className="space-y-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.8 }}
              >
                <motion.div
                  className="flex items-center"
                  whileHover={{ x: 10, color: "#60A5FA" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Mail className="mr-2" />
                  <a href={mailtoLink} className="hover:underline">
                    {t.pieDePagina?.email || "info@karpentter.com"}
                  </a>
                </motion.div>
                <motion.div
                  className="flex items-center"
                  whileHover={{ x: 10, color: "#60A5FA" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Phone className="mr-2" />
                  <span>{t.pieDePagina?.telefono || "+506 4070-0955"}</span>
                </motion.div>
                <motion.div
                  className="flex items-center"
                  whileHover={{ x: 10, color: "#60A5FA" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <MapPin className="mr-2" />
                  <span>{t.contacto?.direccion || "San José de Costa Rica."}</span>
                </motion.div>
              </motion.div>

              <motion.div
                className="mt-8 center-text"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 2 }}
                whileHover={{ scale: 1.05 }}
              >
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/istockphoto-1479669298-612x612.jpg-vQF4wDj6rdDXw5RfJhvFgx1E58ueJK.jpeg"
                  alt="RPA Automation - Karpentter Digital Solutions"
                  width={2560}
                  height={300}
                  className="rounded-lg object-cover"
                  quality={100}
                />
              </motion.div>
            </motion.div>

            <motion.div
              className="w-full md:w-1/2"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              <motion.h2
                className="text-3xl font-bold mb-6 text-blue-900"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.4 }}
              >
                {t.contacto?.formulario?.titulo || "Escríbanos"}
              </motion.h2>

              <motion.form
                onSubmit={handleSubmit}
                className="space-y-4"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 1.6 }}
              >
                <motion.div
                  className="flex space-x-4"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.8 }}
                >
                  <motion.div whileFocus={{ scale: 1.02 }} className="flex-1">
                    <Input
                      type="text"
                      name="nombre"
                      placeholder={t.contacto?.formulario?.nombre || "Nombre *"}
                      value={formData.nombre}
                      onChange={handleInputChange}
                      required
                    />
                  </motion.div>
                  <motion.div whileFocus={{ scale: 1.02 }} className="flex-1">
                    <Input
                      type="text"
                      name="apellidos"
                      placeholder={t.contacto?.formulario?.apellidos || "Apellidos *"}
                      value={formData.apellidos}
                      onChange={handleInputChange}
                      required
                    />
                  </motion.div>
                </motion.div>

                <motion.div
                  className="flex space-x-4"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 2 }}
                >
                  <motion.div whileFocus={{ scale: 1.02 }} className="flex-1">
                    <Input
                      type="email"
                      name="correo"
                      placeholder={t.contacto?.formulario?.correo || "Correo Electrónico *"}
                      value={formData.correo}
                      onChange={handleInputChange}
                      required
                    />
                  </motion.div>
                  <motion.div whileFocus={{ scale: 1.02 }} className="flex-1">
                    <Input
                      type="tel"
                      name="telefono"
                      placeholder={t.contacto?.formulario?.telefono || "Número de teléfono *"}
                      value={formData.telefono}
                      onChange={handleInputChange}
                      required
                      pattern="[0-9]*"
                      inputMode="numeric"
                    />
                  </motion.div>
                </motion.div>

                <motion.div
                  className="relative z-0 space-y-2"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 2.2 }}
                  whileFocus={{ scale: 1.02 }}
                >
                  <Label htmlFor="tipoProyecto">
                    {t.contacto?.formulario?.tipoProyecto || "Tipo de Servicio que requiere :"}
                  </Label>
                  <Select name="tipoProyecto" onValueChange={handleSelectChange} value={formData.tipoProyecto}>
                    <SelectTrigger className="w-full border border-gray-300 rounded-md shadow-sm px-4 py-2 text-gray-400">
                      <SelectValue placeholder="Seleccione *" />
                    </SelectTrigger>
                    <SelectContent className="z-[9998] bg-white">
                      <SelectItem value="facturaelectronica">Factura Electronica</SelectItem>
                      <SelectItem value="contabilidadautomatizada">Contabilidad Automatizada</SelectItem>
                      <SelectItem value="VPN">Soluciones de VPN (Red Privada Virtual)</SelectItem>
                      <SelectItem value="Cloud">Servicios de Backup y Almacenamiento en la Nube)</SelectItem>
                      <SelectItem value="Chats">Chatbots y Asistentes Virtuales</SelectItem>
                      <SelectItem value="CloudIa">Servicios en la Nube con IA Integrada</SelectItem>
                      <SelectItem value="Vigilance">Videovigilancia Inteligente</SelectItem>
                      <SelectItem value="Payroll">Plataformas de Gestión de Nómina</SelectItem>
                      <SelectItem value="Antivirus">Servicios de Seguridad Informática y Antivirus</SelectItem>
                    </SelectContent>
                  </Select>
                </motion.div>

                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 2.4 }}
                  whileFocus={{ scale: 1.02 }}
                >
                  <Input
                    type="text"
                    name="direccion"
                    placeholder={t.contacto?.formulario?.direccion || "Dirección*"}
                    value={formData.direccion}
                    onChange={handleInputChange}
                    required
                  />
                </motion.div>

                {isCostaRica && (
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 2.6 }}
                  >
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <Input
                        type="text"
                        name="cedula"
                        placeholder={t.contacto?.formulario?.cedula || "Número de Cédula *"}
                        value={formData.cedula}
                        onChange={handleInputChange}
                        required
                        pattern="[0-9]+"
                        title="Solo se permiten números"
                      />
                    </motion.div>
                    {contribuyenteInfo && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-4 mt-4"
                      >
                        <motion.div whileFocus={{ scale: 1.02 }}>
                          <Input
                            type="text"
                            name="razonSocial"
                            placeholder={t.contacto?.formulario?.razonSocial || "Razón Social *"}
                            value={formData.razonSocial}
                            onChange={handleInputChange}
                            required
                          />
                        </motion.div>
                        <motion.div whileFocus={{ scale: 1.02 }}>
                          <Input
                            type="text"
                            name="tipoPersona"
                            placeholder={t.contacto?.formulario?.tipoPersona || "Tipo de Persona *"}
                            value={formData.tipoPersona}
                            onChange={handleInputChange}
                            required
                          />
                        </motion.div>
                        <motion.div whileFocus={{ scale: 1.02 }}>
                          <Input
                            type="text"
                            name="actividadPrincipal"
                            placeholder={t.contacto?.formulario?.actividadPrincipal || "Actividad Principal *"}
                            value={formData.actividadPrincipal}
                            onChange={handleInputChange}
                            required
                          />
                        </motion.div>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 2.8 }}
                  whileFocus={{ scale: 1.02 }}
                >
                  <Textarea
                    name="mensaje"
                    placeholder={t.contacto?.formulario?.mensaje || "Mensaje..."}
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    rows={4}
                  />
                </motion.div>

                <motion.div
                  className="flex left-center mb-4"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 3 }}
                >
                  {typeof window !== "undefined" && (
                    <ReCAPTCHA
                      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LeoMV0qAAAAAA9rZS1dQFVLgmjbAGYkEDoCVHgo"}
                      onChange={handleCaptchaChange}
                    />
                  )}
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 3.2 }}
                >
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      type="submit"
                      className="w-full bg-blue-900 hover:bg-blue-800 text-white relative overflow-hidden"
                      disabled={isSubmitting || !recaptchaValue}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                      <span className="relative z-10">
                        {isSubmitting ? "Enviando..." : t.contacto?.formulario?.enviar || "Enviar Cotización"}
                      </span>
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.form>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
