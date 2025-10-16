"use client"

import { motion } from "framer-motion"
import { Clock, Calendar, Users, MessageCircle } from "lucide-react"
import { schedule, academyInfo } from "@/lib/data/academy-data"
import { Button } from "@/components/ui/button"

const colorMap = {
  primary: "border-l-[#E53935] bg-red-50",
  accent: "border-l-[#1976D2] bg-blue-50",
  secondary: "border-l-[#121212] bg-gray-50",
}

export function Schedule() {
  const whatsappMessage = encodeURIComponent(
    "Hola! Me gustaría reservar una clase de prueba gratuita en Empire Taekwondo.",
  )
  const whatsappLink = `https://wa.me/${academyInfo.contact.phone.replace(/\D/g, "")}?text=${whatsappMessage}`

  return (
    <section id="horarios" className="bg-white py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-4xl font-bold text-[#E53935] md:text-5xl">Horarios de Clases</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Encuentra el horario perfecto para ti o tu familia
          </p>
        </motion.div>

        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6">
            {schedule.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`rounded-lg border-l-4 p-6 shadow-md transition-shadow hover:shadow-lg ${colorMap[item.color as keyof typeof colorMap]}`}
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-[#E53935]" />
                      <h3 className="font-display text-xl font-bold text-[#121212]">{item.category}</h3>
                    </div>
                    <div className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-sm font-medium text-[#121212]">
                      {item.level}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 md:text-right">
                    <div className="flex items-center gap-2 md:justify-end">
                      <Calendar className="h-4 w-4 text-gray-600" />
                      <span className="font-medium text-[#121212]">{item.days}</span>
                    </div>
                    <div className="flex items-center gap-2 md:justify-end">
                      <Clock className="h-4 w-4 text-gray-600" />
                      <span className="font-bold text-[#E53935]">{item.time}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 rounded-xl bg-gradient-to-r from-[#E53935] to-[#1976D2] p-8 text-center text-white shadow-xl"
          >
            <h3 className="font-display text-3xl font-bold">¿Listo para comenzar?</h3>
            <p className="mx-auto mt-4 max-w-xl text-lg">
              Reserva tu clase de prueba gratuita y descubre todo lo que el Taekwondo puede hacer por ti
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="gap-2 bg-white text-[#E53935] font-bold hover:bg-gray-100"
                onClick={() => window.open(whatsappLink, "_blank")}
              >
                <MessageCircle className="h-5 w-5" />
                Reservar por WhatsApp
              </Button>
              <Button
                size="lg"
                className="gap-2 border-2 border-white bg-[#1976D2] font-bold text-white hover:bg-[#1565C0]"
              >
                <Calendar className="h-5 w-5" />
                Ver Calendario Completo
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
