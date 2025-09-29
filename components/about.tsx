"use client"

import { Leaf, Users, Award } from "lucide-react"
import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary text-balance">Quiénes Somos</h2>

            <div className="h-1 w-24 bg-secondary" />

            <p className="text-lg leading-relaxed text-foreground">
              Vinos Sempiterno S.A.S. es una empresa colombiana dedicada a la elaboración de vinos artesanales de la más
              alta calidad. Nuestra pasión por la tradición vinícola se fusiona con los sabores únicos del Caribe
              colombiano, creando experiencias sensoriales inolvidables.
            </p>

            <p className="text-lg leading-relaxed text-foreground">
              Utilizamos el corozo, una fruta autóctona de nuestra región, para crear vinos que capturan la esencia de
              nuestra tierra. Cada botella es el resultado de un proceso artesanal cuidadoso que respeta tanto la
              tradición como la naturaleza.
            </p>

            <div className="space-y-4 pt-4">
              {[
                {
                  icon: Leaf,
                  title: "100% Natural",
                  description: "Métodos tradicionales sin químicos ni conservantes artificiales",
                },
                {
                  icon: Users,
                  title: "Compromiso Local",
                  description: "Trabajamos directamente con productores locales de corozo",
                },
                {
                  icon: Award,
                  title: "Sostenibilidad",
                  description: "Prácticas responsables que protegen nuestro ecosistema",
                },
              ].map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground mb-1">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[500px] md:h-[600px] rounded-lg overflow-hidden shadow-2xl"
          >
            <img
              src="/artisanal-winery-process-corozo-fruit-caribbean-co.jpg"
              alt="Proceso artesanal de elaboración"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
