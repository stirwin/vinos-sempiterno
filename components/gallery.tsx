"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { motion } from "framer-motion"

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const images = [
    {
      src: "/corozo-fruit-tree-caribbean-colombia.jpg",
      alt: "Fruta de Corozo en el árbol",
    },
    {
      src: "/artisanal-wine-making-process-fermentation.jpg",
      alt: "Proceso de elaboración artesanal",
    },
    {
      src: "/wine-bottle-750ml-elegant-label-red-wine.jpg",
      alt: "Botella de Vino Sempiterno",
    },
    {
      src: "/wine-glass-red-wine-elegant-setting.jpg",
      alt: "Copa de vino de corozo",
    },
    {
      src: "/wine-tasting-caribbean-setting-elegant.jpg",
      alt: "Degustación de vino",
    },
    {
      src: "/corozo-fruit-harvest-colombia.jpg",
      alt: "Cosecha de corozo",
    },
  ]

  return (
    <section id="gallery" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">Galería</h2>
          <div className="h-1 w-24 bg-secondary mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Un vistazo a nuestro proceso artesanal y la belleza del corozo
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedImage(index)}
              className="relative h-80 rounded-lg overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-shadow"
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-sm font-medium">{image.alt}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-secondary transition-colors"
              onClick={() => setSelectedImage(null)}
              aria-label="Close"
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={images[selectedImage].src || "/placeholder.svg"}
              alt={images[selectedImage].alt}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        )}
      </div>
    </section>
  )
}
