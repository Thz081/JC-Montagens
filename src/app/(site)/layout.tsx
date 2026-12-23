import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { MotionProvider } from '@/components/shared/MotionProvider'
import WhatsAppButton from '@/components/shared/WhatsAppButton'
import { AccessibilityButton } from '@/components/shared/AccessibilityButton'

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <MotionProvider>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-amarelo focus:text-black focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="min-h-screen">{children}</main>
      <Footer />
      <WhatsAppButton />
      <AccessibilityButton />
    </MotionProvider>
  )
}
