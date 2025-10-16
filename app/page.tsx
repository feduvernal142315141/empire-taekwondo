import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Programs } from "@/components/sections/programs"
import { Instructors } from "@/components/sections/instructors"
import { Stats } from "@/components/sections/stats"
import { Gallery } from "@/components/sections/gallery"
import { Testimonials } from "@/components/sections/testimonials"
import { Schedule } from "@/components/sections/schedule"
import { Location } from "@/components/sections/location"
import { ContactForm } from "@/components/sections/contact-form"
import { FAQ } from "@/components/sections/faq"
import { Footer } from "@/components/sections/footer"
import { WhatsAppButton } from "@/components/ui-custom/whatsapp-button"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <Stats />
        <Programs />
        <Instructors />
        <Gallery />
        <Testimonials />
        <Schedule />
        <Location />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
