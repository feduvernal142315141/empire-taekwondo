"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react"
import { location, academyInfo } from "@/lib/data/academy-data"

export function Location() {
  return (
    <section id="ubicacion" className="py-20 bg-[#2C2C2C]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Visítanos</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Estamos ubicados en el corazón de la ciudad. Ven a conocer nuestras instalaciones
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl h-[400px] lg:h-[500px]"
          >
            <iframe
              src={location.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Empire Taekwondo"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-[#1a1a1a] rounded-2xl p-8 shadow-lg border border-gray-700">
              <h3 className="font-display text-2xl font-bold text-white mb-6">Información de Contacto</h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/20 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Dirección</h4>
                    <p className="text-gray-300">{location.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/20 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Teléfono</h4>
                    <a href={`tel:${location.phone}`} className="text-gray-300 hover:text-[#E53935] transition-colors">
                      {location.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/20 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Email</h4>
                    <a
                      href={`mailto:${location.email}`}
                      className="text-gray-300 hover:text-[#E53935] transition-colors"
                    >
                      {location.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/20 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Horario de Atención</h4>
                    <div className="space-y-1 text-gray-300">
                      <p>{location.hours.weekdays}</p>
                      <p>{location.hours.saturday}</p>
                      <p>{location.hours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-[#1a1a1a] rounded-2xl p-8 shadow-lg border border-gray-700">
              <h3 className="font-display text-2xl font-bold text-white mb-6">Síguenos en Redes Sociales</h3>
              <div className="flex gap-4">
                <a
                  href={academyInfo.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#E53935]/20 hover:bg-[#E53935] p-4 rounded-lg transition-all duration-300 group"
                >
                  <Facebook className="w-6 h-6 text-[#E53935] group-hover:text-white" />
                </a>
                <a
                  href={academyInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#E53935]/20 hover:bg-[#E53935] p-4 rounded-lg transition-all duration-300 group"
                >
                  <Instagram className="w-6 h-6 text-[#E53935] group-hover:text-white" />
                </a>
                <a
                  href={academyInfo.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#E53935]/20 hover:bg-[#E53935] p-4 rounded-lg transition-all duration-300 group"
                >
                  <Youtube className="w-6 h-6 text-[#E53935] group-hover:text-white" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
