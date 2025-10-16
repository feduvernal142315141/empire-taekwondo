import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react"
import { academyInfo } from "@/lib/data/academy-data"

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/EmpireTaekwondoNicaragua", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
]

const quickLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#programas", label: "Programas" },
  { href: "#instructores", label: "Instructores" },
  { href: "#galeria", label: "Galería" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#horarios", label: "Horarios" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
]

const scheduleInfo = [
  { day: "Lunes - Viernes", hours: "4:00 PM - 9:00 PM" },
  { day: "Sábados", hours: "9:00 AM - 2:00 PM" },
  { day: "Domingos", hours: "Cerrado" },
]

export function Footer() {
  return (
    <footer id="contacto" className="bg-[#121212] border-t border-[#2C2C2C]">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Section */}
          <div className="space-y-4">
            <div className="relative h-16 w-auto mb-2">
              <Image
                src="/logo.png"
                alt="Empire Taekwondo"
                width={200}
                height={64}
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-white font-semibold text-base leading-relaxed italic">
              "Disciplina, respeto y energía en cada movimiento"
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">{academyInfo.description}</p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#2C2C2C] hover:bg-[#E53935] text-gray-400 hover:text-white transition-all flex items-center justify-center group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display text-xl text-white">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#E53935] transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#E53935] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-display text-xl text-white">Contacto</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${academyInfo.contact.phone}`}
                  className="text-gray-400 hover:text-[#E53935] transition-colors text-sm flex items-start gap-3 group"
                >
                  <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>{academyInfo.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${academyInfo.contact.email}`}
                  className="text-gray-400 hover:text-[#E53935] transition-colors text-sm flex items-start gap-3 group"
                >
                  <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span className="break-all">{academyInfo.contact.email}</span>
                </a>
              </li>
              <li className="text-gray-400 text-sm flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>{academyInfo.contact.address}</span>
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div className="space-y-4">
            <h3 className="font-display text-xl text-white">Horario de Atención</h3>
            <ul className="space-y-3">
              {scheduleInfo.map((schedule) => (
                <li key={schedule.day} className="text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#E53935]" />
                    <div>
                      <div className="text-white font-medium">{schedule.day}</div>
                      <div className="text-gray-400">{schedule.hours}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#2C2C2C]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} {academyInfo.name}. Todos los derechos reservados.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
              <Link href="/privacidad" className="text-gray-400 hover:text-[#E53935] transition-colors">
                Política de Privacidad
              </Link>
              <Link href="/terminos" className="text-gray-400 hover:text-[#E53935] transition-colors">
                Términos y Condiciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
