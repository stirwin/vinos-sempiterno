import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Product from "@/components/product"
import Gallery from "@/components/gallery"
import Tasting from "@/components/tasting"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Product />
      <Gallery />
      <Tasting />
      <Contact />
      <Footer />
    </main>
  )
}
