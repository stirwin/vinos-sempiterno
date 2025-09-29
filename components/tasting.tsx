"use client"

import { Grape, Utensils, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

export default function Tasting() {
  return (
    <section className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">Notas de Cata</h2>
          <div className="h-1 w-24 bg-secondary mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Una experiencia sensorial única del Caribe colombiano
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: Grape,
              title: "Aroma",
              description:
                "Notas frutales intensas con toques tropicales característicos del corozo. Aromas frescos y vibrantes que evocan la exuberancia del Caribe colombiano.",
            },
            {
              icon: Sparkles,
              title: "Sabor",
              description:
                "Perfil equilibrado con acidez natural pronunciada. Sabores frutales complejos con un final persistente y refrescante que refleja la autenticidad del corozo.",
            },
            {
              icon: Utensils,
              title: "Maridaje",
              description:
                "Ideal con platos caribeños, pescados frescos, mariscos, quesos suaves y postres frutales. Perfecto para acompañar la gastronomía costeña colombiana.",
            },
          ].map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="bg-background rounded-lg p-8 shadow-md"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-primary text-center mb-4">{item.title}</h3>
                <p className="text-muted-foreground text-center leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 max-w-3xl mx-auto bg-primary/5 rounded-lg p-8 border border-primary/10"
        >
          <p className="text-center text-foreground leading-relaxed text-lg">
            <span className="font-semibold text-primary">Temperatura de servicio:</span> Se recomienda servir entre
            8-12°C para apreciar plenamente sus cualidades organolépticas y disfrutar de la experiencia completa que
            ofrece este vino artesanal único.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
