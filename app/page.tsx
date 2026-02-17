import Header from '@/components/Header'
import Hero from '@/components/Hero'
import PopularCities from '@/components/PopularCities'
import FeaturedProperties from '@/components/FeaturedProperties'
import ProjectLaunches from '@/components/ProjectLaunches'
import MarketTrends from '@/components/MarketTrends'
import Tools from '@/components/Tools'
import CallToAction from '@/components/CallToAction'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <PopularCities />
      <FeaturedProperties />
      <ProjectLaunches />
      <MarketTrends />
      <Tools />
      <CallToAction />
      <Footer />
    </main>
  )
}
