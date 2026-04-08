import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import CryptoJS from "crypto-js"

export async function POST(request: Request) {
  try {
    const { encryptedData, recaptchaValue } = await request.json()

    // Verificar reCAPTCHA
    const recaptchaVerified = await verifyRecaptcha(recaptchaValue)
    if (!recaptchaVerified) {
      return NextResponse.json({ error: "reCAPTCHA verification failed" }, { status: 400 })
    }

    // Desencriptar datos
    const secretKey = process.env.SECRET_KEY
    if (!secretKey) {
      return NextResponse.json({ error: "Secret key is not defined" }, { status: 500 })
    }

    const decryptedBytes = CryptoJS.AES.decrypt(encryptedData, secretKey)
    const formData = JSON.parse(decryptedBytes.toString(CryptoJS.enc.Utf8))

    // Configurar transporte de correo
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
      },
    })

    // Construir el cuerpo del correo
    const mailOptions = {
      from: process.env.EMAIL_USERNAME,
      to: "info@karpentter.com", // Puedes cambiar esto al correo de destino deseado
      subject: "Nueva solicitud de contacto desde la página web",
      html: `
        <h1>Nueva solicitud de contacto</h1>
        <p><strong>Nombre:</strong> ${formData.nombre} ${formData.apellidos}</p>
        <p><strong>Correo:</strong> ${formData.correo}</p>
        <p><strong>Teléfono:</strong> ${formData.telefono}</p>
        <p><strong>Tipo de Proyecto:</strong> ${formData.tipoProyecto}</p>
        <p><strong>Dirección:</strong> ${formData.direccion}</p>
        ${formData.cedula ? `<p><strong>Cédula:</strong> ${formData.cedula}</p>` : ""}
        ${formData.razonSocial ? `<p><strong>Razón Social:</strong> ${formData.razonSocial}</p>` : ""}
        ${formData.tipoPersona ? `<p><strong>Tipo de Persona:</strong> ${formData.tipoPersona}</p>` : ""}
        ${formData.actividadPrincipal ? `<p><strong>Actividad Principal:</strong> ${formData.actividadPrincipal}</p>` : ""}
        <p><strong>Mensaje:</strong></p>
        <p>${formData.mensaje}</p>
      `,
    }

    // Enviar correo
    await transporter.sendMail(mailOptions)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending email:", error)
    return NextResponse.json({ error: "Error sending email" }, { status: 500 })
  }
}

async function verifyRecaptcha(token: string): Promise<boolean> {
  if (!token) return false

  try {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY
    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `secret=${secretKey}&response=${token}`,
    })

    const data = await response.json()
    return data.success
  } catch (error) {
    console.error("Error verifying reCAPTCHA:", error)
    return false
  }
}
