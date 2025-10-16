"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/taekwondo-athlete-performing-powerful-kick-in-acti.jpg"
          alt="Taekwondo en acción"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(18,18,18,0.7)]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 md:py-0 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#E53935]/20 backdrop-blur-sm border border-[#E53935]/30 rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-[#E53935] rounded-full animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold text-white">Abierto a Matrícula</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white mb-4 md:mb-6 leading-tight"
          >
            <span className="text-[#E53935] drop-shadow-[0_0_30px_rgba(229,57,53,0.5)]">¡Prepárate,</span>
            <br />
            <span className="text-[#E53935] drop-shadow-[0_0_30px_rgba(229,57,53,0.5)]">aprende</span> y{" "}
            <span className="text-[#E53935] drop-shadow-[0_0_30px_rgba(229,57,53,0.5)]">disfruta!</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 max-w-3xl mx-auto mb-8 md:mb-10 leading-relaxed px-4"
          >
            Entrena con instructores cubanos especializados en
            <br />
            <span className="text-white font-semibold">Taekwondo • Taebo • Salsa Cubana</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
          >
            <Button
              size="lg"
              className="w-full sm:w-auto bg-[#E53935] hover:bg-[#D32F2F] text-white font-bold text-base md:text-lg px-6 md:px-8 py-5 md:py-6 rounded-lg shadow-lg hover:shadow-[#E53935]/50 transition-all duration-300 hover:scale-105 group"
            >
              Abierto a Matrícula
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-[#3B82F6] hover:bg-[#2563EB] border-2 border-[#3B82F6] text-white font-semibold text-base md:text-lg px-6 md:px-8 py-5 md:py-6 rounded-lg transition-all duration-300 hover:scale-105 group"
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Ver Video
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto px-4"
          >
            {[
              { number: "500+", label: "Alumnos Activos" },
              { number: "15+", label: "Años de Experiencia" },
              { number: "50+", label: "Medallas Ganadas" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="font-display text-2xl sm:text-3xl md:text-4xl text-[#E53935] mb-1 md:mb-2">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-white/70"
        >
          <span className="text-sm font-medium">Descubre más</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
