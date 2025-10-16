"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { location } from "@/lib/data/academy-data"

export function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${location.whatsapp}?text=Hola,%20me%20gustaría%20información%20sobre%20las%20clases%20de%20Taekwondo`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white p-4 rounded-full shadow-2xl transition-colors group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-secondary text-foreground px-4 py-2 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none font-semibold">
        ¡Chatea con nosotros!
      </span>
    </motion.a>
  )
}
