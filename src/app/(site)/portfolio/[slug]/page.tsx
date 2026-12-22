import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, MapPin, Calendar } from 'lucide-react'
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Projeto de Montagem',
  description: 'Veja os detalhes deste projeto de montagem de móveis realizado pela JC Montagem.',
}

interface Props {
  params: { slug: string }
}

export default function PortfolioItemPage({ params }: Props) {
  return (
    <div className="min-h-screen">
      <section className="bg-preto py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/portfolio" className="flex items-center gap-2 text-gray-400 hover:text-amarelo mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao portfólio
          </Link>
          <h1 className="text-3xl font-extrabold text-white mb-2">Projeto de Montagem</h1>
          <div className="flex items-center gap-4 text-gray-400 text-sm">
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Jaboatão dos Guararapes</span>
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Janeiro 2026</span>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Photo gallery placeholder */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-gradient-to-br from-gray-200 dark:from-gray-700 to-gray-300 dark:to-gray-800 rounded-lg flex items-center justify-center"
              >
                <span className="text-gray-400 text-sm">Foto {i + 1}</span>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 mb-8">
            <h2 className="font-bold text-preto dark:text-white text-xl mb-3">Sobre este projeto</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Serviço de montagem realizado com qualidade e pontualidade. O cliente ficou muito satisfeito com o resultado final.
            </p>
          </div>

          <div className="text-center">
            <a
              href={getWhatsAppUrl('Olá! Vi o portfólio da JC Montagem e gostaria de um serviço igual. Podem me ajudar?')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg px-8 py-4"
            >
              Quero um serviço igual → WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
