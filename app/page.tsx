import { HeroSection } from "@/components/hero-section"
import { TechnologiesSection } from "@/components/technologies-section"
import { PhilosophySection } from "@/components/philosophy-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <HeroSection />
      <TechnologiesSection />
      <PhilosophySection />
      <ContactSection />
      <Footer />
    </main>
  )
}
