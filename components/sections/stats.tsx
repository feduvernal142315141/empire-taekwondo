"use client"

import { motion } from "framer-motion"
import { Trophy, Users, Medal, Calendar } from "lucide-react"
import { stats } from "@/lib/data/academy-data"
import { useCounter } from "@/hooks/use-counter"

const iconMap = {
  trophy: Trophy,
  users: Users,
  medal: Medal,
  calendar: Calendar,
}

function StatCard({ stat, index }: { stat: (typeof stats)[0]; index: number }) {
  const { count, ref } = useCounter(stat.value, 2500)
  const Icon = iconMap[stat.icon as keyof typeof iconMap]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center gap-4 rounded-xl bg-[#1A1A1A] p-8 shadow-lg border border-gray-800"
    >
      <div className="rounded-full bg-gradient-to-br from-[#3B82F6] to-[#2563EB] p-4">
        <Icon className="h-8 w-8 text-white" />
      </div>
      <div className="text-center">
        <motion.div
          className="font-display text-5xl font-bold text-[#E53935]"
          initial={{ scale: 0.5 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
        >
          {count}
          {stat.suffix}
        </motion.div>
        <div className="mt-2 text-lg font-medium text-white">{stat.label}</div>
      </div>
    </motion.div>
  )
}

export function Stats() {
  return (
    <section className="bg-[#121212] py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">Nuestra Trayectoria</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            Años de experiencia formando campeones y transformando vidas
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
