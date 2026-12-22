import type { Metadata } from 'next'
import Link from 'next/link'
import { Camera } from 'lucide-react'
import PageHero from '@/components/layout/PageHero'
import GaleriaPortfolio from '@/components/portfolio/GaleriaPortfolio'
import { EMPRESA, getWhatsAppUrl } from '@/lib/constants'
import { listarTrabalhos } from '@/lib/portfolio'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Portfólio de Trabalhos',
  description: 'Veja nossos trabalhos de montagem de móveis realizados em Jaboatão dos Guararapes, Recife e Cabo de Santo Agostinho.',
}

export default async function PortfolioPage() {
  const trabalhos = await listarTrabalhos()

  return (
    <div className="min-h-screen">
      <PageHero
        etiqueta="Nossos trabalhos"
        titulo="Portfólio"
        descricao="Serviços realizados para nossos clientes em Pernambuco."
      />

      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {trabalhos.length > 0 ? (
            <GaleriaPortfolio trabalhos={trabalhos} />
          ) : (
            <div className="max-w-xl mx-auto text-center">
              <Camera aria-hidden="true" className="w-12 h-12 mx-auto mb-4 text-amarelo-escuro dark:text-amarelo" />
              <h2 className="text-2xl font-bold text-preto dark:text-white mb-3">Estamos organizando as fotos</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Enquanto isso, veja nossos serviços recentes no Instagram.
              </p>
              <a href={EMPRESA.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Abrir o Instagram
              </a>
            </div>
          )}

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
            <Link href="/agendamento" className="btn-primary justify-center">Agendar um serviço</Link>
            <a
              href={getWhatsAppUrl('Olá! Vi o portfólio da JC Montagem e gostaria de um orçamento.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary justify-center"
            >
              Pedir orçamento no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
