import HeroSectionAnimated from '@/components/home/HeroSectionAnimated'
import StatsSection from '@/components/home/StatsSection'
import ServicosSection from '@/components/home/ServicosSection'
import ComoFunciona from '@/components/home/ComoFunciona'
import PortfolioCarousel from '@/components/home/PortfolioCarousel'
import AvaliacoesSection from '@/components/home/AvaliacoesSection'
import DiferenciaisSection from '@/components/home/DiferenciaisSection'
import CTASection from '@/components/home/CTASection'

export default function HomePage() {
  return (
    <>
      <HeroSectionAnimated />
      <StatsSection />
      <ServicosSection />
      <ComoFunciona />
      <PortfolioCarousel />
      <AvaliacoesSection />
      <DiferenciaisSection />
      <CTASection />
    </>
  )
}
