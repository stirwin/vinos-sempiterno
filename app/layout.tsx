import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Vinos Sempiterno — Vinos artesanales del Caribe Colombiano",
  description:
    "Vinos Sempiterno S.A.S. produce vinos artesanales de corozo, 100% naturales y sin conservantes. Descubre su sabor único y sostenible.",
  openGraph: {
    title: "Vinos Sempiterno — Vinos artesanales del Caribe Colombiano",
    description:
      "Vinos Sempiterno S.A.S. produce vinos artesanales de corozo, 100% naturales y sin conservantes. Descubre su sabor único y sostenible.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
