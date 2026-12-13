import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import InnovativeServices from "@/components/innovative-services"
import AdvancedServices from "@/components/advanced-services"
import HowItWorks from "@/components/how-it-works"
import ROICalculatorHome from "@/components/roi-calculator-home"
import Footer from "@/components/footer"
import ScrollWords from "@/components/motion/scroll-words"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <section className="u-container py-24 md:py-40">
        <ScrollWords
          className="t-h1 mx-auto max-w-5xl text-center text-balance"
          text="You find the clients. We do the work. You keep the profit."
        />
      </section>
      <InnovativeServices />
      <AdvancedServices />
      <HowItWorks />
      <ROICalculatorHome />
      <Footer />
    </main>
  )
}
