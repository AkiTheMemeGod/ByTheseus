import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { FeaturedProjects } from "@/components/featured-projects"
import { CategoriesSection } from "@/components/categories-section"
import { TechnologiesSection } from "@/components/technologies-section"
import { PhilosophySection } from "@/components/philosophy-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <FeaturedProjects />
      <CategoriesSection />
      <TechnologiesSection />
      <PhilosophySection />
      <Footer />
    </main>
  )
}
