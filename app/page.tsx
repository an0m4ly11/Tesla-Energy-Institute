import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { MissionSection } from "@/components/home/mission-section"
import { PillarsSection } from "@/components/home/pillars-section"
import { ProgramsSection } from "@/components/home/programs-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <MissionSection />
        <PillarsSection />
        <ProgramsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
