"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    phone: "",
    email: "",
    classType: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        firstName: "",
        lastName: "",
        age: "",
        phone: "",
        email: "",
        classType: "",
        message: "",
      })
    }, 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="inscripcion" className="py-20 bg-gradient-to-b from-white to-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#121212] mb-4">Agenda tu Clase Gratis</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Completa el formulario y nos pondremos en contacto contigo para agendar tu primera clase sin compromiso
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          {isSubmitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl p-12 shadow-xl border border-gray-200 text-center"
            >
              <CheckCircle className="w-20 h-20 text-[#1976D2] mx-auto mb-6" />
              <h3 className="font-display text-3xl font-bold text-[#121212] mb-4">¡Gracias por tu interés!</h3>
              <p className="text-gray-600 text-lg">
                Hemos recibido tu solicitud. Nos pondremos en contacto contigo muy pronto para agendar tu clase de
                prueba gratuita.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-semibold text-[#121212] mb-2">
                    Nombre *
                  </label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className="w-full border-gray-300 focus:border-[#1976D2] focus:ring-[#1976D2]"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-semibold text-[#121212] mb-2">
                    Apellido *
                  </label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Tu apellido"
                    className="w-full border-gray-300 focus:border-[#1976D2] focus:ring-[#1976D2]"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="age" className="block text-sm font-semibold text-[#121212] mb-2">
                    Edad *
                  </label>
                  <Input
                    id="age"
                    name="age"
                    type="number"
                    required
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Tu edad"
                    className="w-full border-gray-300 focus:border-[#1976D2] focus:ring-[#1976D2]"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#121212] mb-2">
                    Teléfono / WhatsApp *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+505 8653-2931"
                    className="w-full border-gray-300 focus:border-[#1976D2] focus:ring-[#1976D2]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#121212] mb-2">
                  Correo Electrónico *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  className="w-full border-gray-300 focus:border-[#1976D2] focus:ring-[#1976D2]"
                />
              </div>

              <div>
                <label htmlFor="classType" className="block text-sm font-semibold text-[#121212] mb-2">
                  Tipo de Clase que te Interesa *
                </label>
                <select
                  id="classType"
                  name="classType"
                  required
                  value={formData.classType}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-[#121212] focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-[#1976D2]"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="ninos">Clases para Niños (5-12 años)</option>
                  <option value="adolescentes">Clases para Adolescentes (13-17 años)</option>
                  <option value="adultos">Clases para Adultos (18+ años)</option>
                  <option value="defensa">Defensa Personal</option>
                  <option value="personalizado">Entrenamiento Personalizado</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#121212] mb-2">
                  Mensaje (Opcional)
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Cuéntanos más sobre tus objetivos o preguntas..."
                  rows={4}
                  className="w-full border-gray-300 focus:border-[#1976D2] focus:ring-[#1976D2]"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-[#E53935] hover:bg-[#D32F2F] text-white font-semibold"
              >
                <Send className="w-5 h-5 mr-2" />
                Enviar Solicitud
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
