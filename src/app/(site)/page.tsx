import HeroSectionAnimated from '@/components/home/HeroSectionAnimated'
import StatsSection from '@/components/home/StatsSection'
import ServicosSection from '@/components/home/ServicosSection'
import ComoFunciona from '@/components/home/ComoFunciona'
import PortfolioCarousel from '@/components/home/PortfolioCarousel'
import AvaliacoesSection from '@/components/home/AvaliacoesSection'
import DiferenciaisSection from '@/components/home/DiferenciaisSection'
import CTASection from '@/components/home/CTASection'
import { listarTrabalhos } from '@/lib/portfolio'

export const revalidate = 300

export default async function HomePage() {
  const trabalhos = await listarTrabalhos(6)

  return (
    <>
      <HeroSectionAnimated />
      <StatsSection />
      <ServicosSection />
      <ComoFunciona />
      {trabalhos.length > 0 && <PortfolioCarousel trabalhos={trabalhos} />}
      <AvaliacoesSection />
      <DiferenciaisSection />
      <CTASection />
    </>
  )
}
