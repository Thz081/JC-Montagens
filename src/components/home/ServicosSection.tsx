import Link from 'next/link'
import { ArrowRight, Hammer, PackageOpen, Wrench, Settings, Blinds, Tv } from 'lucide-react'
import { EMPRESA, WHATSAPP_MESSAGES } from '@/lib/constants'

const servicos = [
  {
    slug: 'montagem-de-moveis',
    icon: Hammer,
    nome: 'Montagem de Móveis',
    descricao: 'Montagem profissional de qualquer tipo de móvel com qualidade e pontualidade.',
    precoDe: 50,
  },
  {
    slug: 'desmontagem-de-moveis',
    icon: PackageOpen,
    nome: 'Desmontagem de Móveis',
    descricao: 'Desmontagem cuidadosa para mudanças ou reparos, sem danificar suas peças.',
    precoDe: 30,
  },
  {
    slug: 'conserto-de-moveis',
    icon: Wrench,
    nome: 'Conserto de Móveis',
    descricao: 'Reparo de gavetas, dobradiças, puxadores, cadeiras e móveis mal montados.',
    precoDe: 50,
  },
  {
    slug: 'regulagem-de-moveis',
    icon: Settings,
    nome: 'Regulagem de Móveis',
    descricao: 'Ajuste e nivelamento de portas, gavetas e dobradiças para perfeito funcionamento.',
    precoDe: 40,
  },
  {
    slug: 'instalacao-de-cortinas',
    icon: Blinds,
    nome: 'Instalação de Cortinas',
    descricao: 'Instalação de varões, trilhos e cortinas com acabamento profissional.',
    precoDe: 30,
  },
  {
    slug: 'fixacao-tv-parede',
    icon: Tv,
    nome: 'Fixação de TV na Parede',
    descricao: 'Instalação de suporte e fixação de TV na parede com segurança e precisão.',
    precoDe: 80,
  },
]

export default function ServicosSection() {
  return (
    <section id="servicos" className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-amarelo-escuro dark:text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» O que fazemos</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-preto dark:text-white mb-4">Nossos Serviços</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Soluções completas para montagem, desmontagem e conserto de móveis em Pernambuco.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {servicos.map((servico) => {
            const Icon = servico.icon
            return (
              <div
                key={servico.slug}
                className="card-service group hover:border-l-4 hover:border-l-amarelo"
              >
                <div className="w-12 h-12 bg-amarelo/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amarelo transition-colors duration-200">
                  <Icon className="w-6 h-6 text-amarelo group-hover:text-preto transition-colors duration-200" />
                </div>
                <h3 className="font-bold text-preto dark:text-white text-lg mb-2">{servico.nome}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">{servico.descricao}</p>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                  <span className="text-sm font-semibold text-preto dark:text-white">
                    A partir de{' '}
                    <span className="text-amarelo-escuro dark:text-amarelo font-bold text-base">
                      R${servico.precoDe.toFixed(2).replace('.', ',')}
                    </span>
                  </span>
                  <div className="flex items-center gap-4 whitespace-nowrap">

                    <a
                      href={`https://wa.me/${EMPRESA.whatsapp1}?text=${encodeURIComponent(
                        WHATSAPP_MESSAGES.porServico[servico.slug] || WHATSAPP_MESSAGES.padrao
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-green-700 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition-colors flex items-center gap-1"
                    >
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Consultar
                    </a>
                    <Link
                      href={`/servicos/${servico.slug}`}
                      className="text-sm font-medium text-preto dark:text-white hover:text-amarelo transition-colors flex items-center gap-1"
                    >
                      Saiba mais <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/servicos"
            className="btn-secondary inline-flex items-center gap-2"
          >
            Ver todos os serviços <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section >
  )
}
