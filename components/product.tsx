"use client"

import type React from "react"
import { Wine, Droplet, Palette, Bold as Bottle, Tag, FlaskConical } from "lucide-react"
import { motion } from "framer-motion"

function Leaf(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  )
}

function Award(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  )
}

function Sparkles(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  )
}

export default function Product() {
  const specifications = [
    {
      icon: Wine,
      label: "Variedad",
      value: "Corozo (Spondias mombin)",
    },
    {
      icon: Tag,
      label: "Origen",
      value: "Costa Colombiana",
    },
    {
      icon: Droplet,
      label: "Alcohol",
      value: "Entre 6% y 12%",
    },
    {
      icon: FlaskConical,
      label: "pH",
      value: "Alto (acidez natural)",
    },
    {
      icon: Palette,
      label: "Color",
      value: "Rojo intenso",
    },
    {
      icon: Bottle,
      label: "Embotellado",
      value: "750 ml, vidrio",
    },
  ]

  return (
    <section id="product" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">Nuestro Producto</h2>
          <div className="h-1 w-24 bg-secondary mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Vino Artesanal de Corozo — Una experiencia única del Caribe colombiano
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
          >
            <img
              src="/elegant-wine-bottle-750ml-red-wine-corozo-artisana.jpg"
              alt="Botella de Vino Sempiterno"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Specifications Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {specifications.map((spec, index) => {
              const Icon = spec.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-background rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">{spec.label}</h3>
                  </div>
                  <p className="text-muted-foreground pl-13">{spec.value}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Additional Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-primary/5 rounded-lg p-8 md:p-12 border border-primary/10"
        >
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-6 text-center">
            Características Especiales
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: "100% Natural",
                description: "Sin conservantes ni aditivos químicos",
              },
              {
                icon: Award,
                title: "Proceso Artesanal",
                description: "Elaborado con métodos tradicionales",
              },
              {
                icon: Sparkles,
                title: "Sabor Único",
                description: "Perfil aromático distintivo del corozo",
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-secondary" />
                  </div>
                  <h4 className="font-semibold text-lg text-foreground mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
