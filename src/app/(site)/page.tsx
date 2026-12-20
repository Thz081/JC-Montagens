 import dynamic from 'next/dynamic'
import HeroSectionAnimated from '@/components/home/HeroSectionAnimated'

// Dynamic imports para componentes pesados (performance otimizada)
const PortfolioCarousel = dynamic(
  () => import('@/components/home/PortfolioCarousel'),
  { 
    loading: () => <div className="h-64 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-xl mx-4" />, 
    ssr: false 
  }
)

const AvaliacoesSection = dynamic(
  () => import('@/components/home/AvaliacoesSection'),
  { 
    loading: () => <div className="h-48 bg-gray-50 dark:bg-gray-900 animate-pulse" />, 
    ssr: false 
  }
)

const ServicosSection = dynamic(
  () => import('@/components/home/ServicosSection'),
  { 
    loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse" />, 
    ssr: false 
  }
)

const ComoFunciona = dynamic(
  () => import('@/components/home/ComoFunciona'),
  { 
    loading: () => <div className="h-80 bg-gray-100 dark:bg-gray-800 animate-pulse" />, 
    ssr: false 
  }
)

const DiferenciaisSection = dynamic(
  () => import('@/components/home/DiferenciaisSection'),
  { 
    loading: () => <div className="h-64 bg-preto dark:bg-black animate-pulse" />, 
    ssr: false 
  }
)

const StatsSection = dynamic(
  () => import('@/components/home/StatsSection'),
  { 
    loading: () => <div className="h-32 bg-amarelo animate-pulse" />, 
    ssr: false 
  }
)

const CTASection = dynamic(
  () => import('@/components/home/CTASection'),
  { 
    loading: () => <div className="h-48 bg-gray-50 dark:bg-gray-900 animate-pulse" />, 
    ssr: false 
  }
)

export default function HomePage() {
  return (
    <>
      {/* Hero Section - SSR enabled para melhor performance */}
      <HeroSectionAnimated />
      
      {/* Seções dinâmicas carregadas sob demanda */}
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
