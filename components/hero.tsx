"use client"

import { Button } from "@/components/ui/button"
import { Wine } from "lucide-react"
import { motion } from "framer-motion"

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1], // Custom easing for smooth, elegant motion
      },
    },
  }

  const iconVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/elegant-wine-glass-with-deep-red-wine-in-sophistic.jpg"
          alt="Vinos Sempiterno"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          className="max-w-4xl mx-auto space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="flex justify-center mb-6" variants={iconVariants}>
            <Wine className="h-16 w-16 text-secondary" />
          </motion.div>

          <motion.h1
            className="font-serif text-5xl md:text-7xl font-bold text-primary-foreground text-balance leading-tight"
            variants={itemVariants}
          >
            Vinos Sempiterno
          </motion.h1>

          <motion.p
            className="font-serif text-2xl md:text-3xl text-primary-foreground/90 text-balance"
            variants={itemVariants}
          >
            Sabores artesanales del Caribe Colombiano
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto text-pretty"
            variants={itemVariants}
          >
            Vinos artesanales, 100% naturales — Sin conservantes, elaborados con corozo
          </motion.p>

          <motion.div className="pt-4" variants={itemVariants}>
            <p className="text-base md:text-lg text-primary-foreground/90 italic max-w-3xl mx-auto leading-relaxed text-pretty">
              "Desde la copa de los más altos árboles, hasta los más llanos terrenos, atravesando años de historia, se
              deleitan en una botella de vino los exóticos sabores del caribe Colombiano."
            </p>
          </motion.div>

          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center pt-6" variants={itemVariants}>
            <Button
              size="lg"
              onClick={() => scrollToSection("product")}
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold text-lg px-8"
            >
              Descubrir producto
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="border-2 border-primary-foreground text-primary bg-primary-foreground hover:bg-primary-foreground/90 hover:text-primary font-semibold text-lg px-8"
            >
              Contactar
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
