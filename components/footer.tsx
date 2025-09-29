"use client"

import { Wine, Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Wine className="h-8 w-8 text-secondary" />
              <span className="font-serif text-2xl font-bold">Vinos Sempiterno</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed mb-4">
              Vinos artesanales del Caribe colombiano. Elaborados con pasión, tradición y el sabor único del corozo.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-secondary/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-secondary/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-secondary/20 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navegación</h3>
            <ul className="space-y-2">
              {[
                { label: "Inicio", id: "hero" },
                { label: "Sobre", id: "about" },
                { label: "Producto", id: "product" },
                { label: "Galería", id: "gallery" },
                { label: "Contacto", id: "contact" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Melanie Oñoro</li>
              <li>
                <a href="mailto:vinosartesanalesctg@gmail.com" className="hover:text-secondary transition-colors">
                  vinosartesanalesctg@gmail.com
                </a>
              </li>
              <li className="pt-2 text-sm">Cartagena, Colombia</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
            <p>© {currentYear} Vinos Sempiterno S.A.S. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <button className="hover:text-secondary transition-colors">Política de Privacidad</button>
              <button className="hover:text-secondary transition-colors">Términos y Condiciones</button>
            </div>
          </div>
          <p className="text-center md:text-left text-xs text-primary-foreground/60 mt-4">
            El consumo de alcohol es responsabilidad de quien lo consume. Prohibida su venta a menores de 18 años.
          </p>
        </div>
      </div>
    </footer>
  )
}
