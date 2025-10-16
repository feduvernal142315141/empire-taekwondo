"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { testimonialsEnhanced } from "@/lib/data/academy-data"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination } from "swiper/modules"

import "swiper/css"
import "swiper/css/pagination"

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-5 w-5 ${i < rating ? "fill-[#1976D2] text-[#1976D2]" : "text-gray-300"}`} />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="testimonios" className="bg-[#E0E0E0] py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-4xl font-bold text-[#121212] md:text-5xl">Lo Que Dicen Nuestros Alumnos</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">Historias reales de transformación y éxito</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            loop
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="testimonials-swiper pb-12"
          >
            {testimonialsEnhanced.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="flex h-full flex-col rounded-xl bg-white p-8 shadow-lg">
                  <StarRating rating={testimonial.rating} />
                  <p className="my-6 flex-1 text-lg leading-relaxed text-[#121212]">{testimonial.content}</p>
                  <div className="flex items-center gap-4">
                    <div className="relative h-14 w-14 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-[#E53935]">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
