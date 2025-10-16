// app/layout.tsx
import type React from "react"
import type { Metadata } from "next"
import { Poppins, Bebas_Neue } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// ✅ Carga de fuentes optimizada (manejo SSR automático)
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
})

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
})

// ✅ Metadatos SEO y descripción
export const metadata: Metadata = {
  title: "Empire Taekwondo - Academia de Taekwondo y Entrenamientos Deportivos",
  description:
    "Descubre la energía del Taekwondo. Clases para todas las edades. Disciplina, comunidad y beneficios físicos y mentales.",
  generator: "Empire.app",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Empire Taekwondo",
    description:
      "Entrena con instructores certificados. Programas para niños, adultos y competidores de élite.",
    url: "https://empire.app",
    siteName: "Empire Taekwondo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Empire Taekwondo",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
}

// ✅ Layout principal optimizado para SSR + componentes cliente
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${poppins.variable} ${bebasNeue.variable}`}>
      {/* 
        suppressHydrationWarning evita errores por diferencias menores entre SSR y cliente
        (útil cuando el cliente o extensiones modifican el HTML)
      */}
      <body className="font-sans antialiased" suppressHydrationWarning>
        {/* 
          Si tus componentes cliente (Sidebar, Tooltip, etc.) están dentro de children,
          Next los aislará automáticamente si están marcados con "use client".
        */}
        {children}

        {/* Analítica de Vercel */}
        <Analytics />
      </body>
    </html>
  )
}
