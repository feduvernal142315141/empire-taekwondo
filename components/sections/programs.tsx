"use client"

import { motion } from "framer-motion"
import { programs } from "@/lib/data/academy-data"
import { ArrowRight, Check, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Programs() {
  return (
    <section id="programas" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold text-[#121212] mb-4">
            Nuestras <span className="text-[#E53935]">Clases</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Entrena con instructores cubanos especializados. Elige la clase perfecta para ti.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-[#E0E0E0] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#E53935]/20 transition-all duration-300 h-full flex flex-col border-2 border-transparent hover:border-[#E53935]">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={program.image || "/placeholder.svg"}
                    alt={program.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  <div className="absolute top-4 right-4 w-14 h-14 bg-white rounded-full flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 group-hover:bg-[#E53935] transition-all duration-300">
                    {program.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col bg-white">
                  <h3 className="font-display text-2xl font-bold text-[#121212] mb-3 group-hover:text-[#E53935] transition-colors duration-300">
                    {program.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed">{program.description}</p>

                  {/* Benefits */}
                  <div className="space-y-2 mb-4 flex-1">
                    {program.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-[#E53935] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-start gap-2 mb-4 p-3 bg-gray-50 rounded-lg">
                    <Clock className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 font-medium">{program.schedule}</span>
                  </div>

                  {/* CTA Button */}
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-[#E53935] group-hover:text-white group-hover:border-[#E53935] transition-all duration-300 bg-transparent border-[#121212] text-[#121212]"
                  >
                    Más información
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">¿No estás seguro cuál programa es para ti?</p>
          <Button size="lg" className="bg-[#E53935] hover:bg-[#D32F2F] text-white px-8">
            Agenda una Consulta Gratuita
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
