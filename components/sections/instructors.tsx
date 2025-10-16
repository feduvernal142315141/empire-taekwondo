"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { instructors } from "@/lib/data/academy-data"
import { Facebook, Instagram, Youtube } from "lucide-react"

export function Instructors() {
  return (
    <section id="instructores" className="py-20 bg-[#2C2C2C]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white">
            Nuestros <span className="text-[#E53935]">Instructores</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Conoce a los maestros que te guiarán en tu camino hacia la excelencia marcial
          </p>
        </motion.div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor, index) => (
            <motion.div
              key={instructor.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-[#1A1A1A] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#3B82F6]/30 transition-all duration-300 border-2 border-transparent hover:border-[#3B82F6]">
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden bg-[#121212]">
                  <Image
                    src={instructor.image || "/placeholder.svg"}
                    alt={instructor.name}
                    fill
                   className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Belt Badge */}
                  <div className="absolute top-4 right-4 bg-[#E53935] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    {instructor.belt.split(" ")[2]} {/* Muestra solo "6º Dan" */}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold mb-2 text-[#E53935]">{instructor.name}</h3>

                  {/* Belt & Certification */}
                  <div className="mb-4 space-y-1">
                    <p className="text-white font-semibold">{instructor.belt}</p>
                    <p className="text-sm text-gray-400">{instructor.certification}</p>
                    <p className="text-sm text-gray-300 font-medium">{instructor.experience}</p>
                  </div>

                  <p className="text-sm text-gray-400 mb-4 leading-relaxed italic">"{instructor.philosophy}"</p>

                  {/* Specialties */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-white mb-2">Especialidades:</p>
                    <div className="flex flex-wrap gap-2">
                      {instructor.specialties.map((specialty, idx) => (
                        <span key={idx} className="text-xs bg-[#3B82F6] text-white px-2 py-1 rounded-full">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3 pt-4 border-t border-gray-700">
                    {instructor.social.instagram && (
                      <a
                        href={instructor.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#E53935] transition-colors"
                        aria-label="Instagram"
                      >
                        <Instagram className="w-5 h-5" />
                      </a>
                    )}
                    {instructor.social.facebook && (
                      <a
                        href={instructor.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#E53935] transition-colors"
                        aria-label="Facebook"
                      >
                        <Facebook className="w-5 h-5" />
                      </a>
                    )}
                    {instructor.social.youtube && (
                      <a
                        href={instructor.social.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#E53935] transition-colors"
                        aria-label="YouTube"
                      >
                        <Youtube className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
