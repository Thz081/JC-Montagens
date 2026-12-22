import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Hammer, PackageOpen, Wrench, Settings, Blinds, Tv } from 'lucide-react'
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Serviços de Montagem de Móveis',
  description: 'Montagem, desmontagem, conserto e regulagem de móveis em Jaboatão dos Guararapes, Recife e Cabo de Santo Agostinho. Orçamento sem compromisso.',
}

const servicos = [
  {
    slug: 'montagem-de-moveis',
    icon: Hammer,
    nome: 'Montagem de Móveis',
    tipo: 'montagem',
    descricao: 'Montagem profissional de qualquer tipo de móvel com qualidade e pontualidade.',
    descricaoLonga: 'Realizamos a montagem de todos os tipos de móveis: guarda-roupas, camas, armários, estantes, racks, mesas, cadeiras, sofás e muito mais. Trabalhamos com todas as marcas: Tok&Stok, MadeiraMadeira, Leroy Merlin, Casas Bahia, Magazine Luiza e outras. Nossos profissionais são treinados e utilizam ferramentas adequadas para garantir a segurança e durabilidade do seu móvel.',
    precoDe: 50,
    tempoEstimado: '1-3 horas',
  },
  {
    slug: 'desmontagem-de-moveis',
    icon: PackageOpen,
    nome: 'Desmontagem de Móveis',
    tipo: 'desmontagem',
    descricao: 'Desmontagem cuidadosa para mudanças ou reparos, sem danificar suas peças.',
    descricaoLonga: 'Desmontamos seus móveis com cuidado para facilitar mudanças, reformas ou transporte. Identificamos e organizamos todas as peças e parafusos para facilitar a remontagem posterior.',
    precoDe: 30,
    tempoEstimado: '30min-2 horas',
  },
  {
    slug: 'conserto-de-moveis',
    icon: Wrench,
    nome: 'Conserto de Móveis',
    tipo: 'conserto',
    descricao: 'Reparo de gavetas, dobradiças, puxadores, cadeiras e móveis mal montados.',
    descricaoLonga: 'Consertamos móveis com problemas: gavetas que não deslizam, dobradiças quebradas, puxadores soltos, cadeiras moles, portas desalinhadas e móveis mal montados. Recuperamos seus móveis sem necessidade de comprar novos.',
    precoDe: 50,
    tempoEstimado: '30min-2 horas',
  },
  {
    slug: 'regulagem-de-moveis',
    icon: Settings,
    nome: 'Regulagem de Móveis',
    tipo: 'regulagem',
    descricao: 'Ajuste e nivelamento de portas, gavetas e dobradiças para perfeito funcionamento.',
    descricaoLonga: 'Realizamos a regulagem completa de móveis: nivelamento de portas, ajuste de gavetas, regulagem de dobradiças e alinhamento de estruturas. Seu móvel voltará a funcionar perfeitamente.',
    precoDe: 40,
    tempoEstimado: '30min-1 hora',
  },
  {
    slug: 'instalacao-de-cortinas',
    icon: Blinds,
    nome: 'Instalação de Cortinas',
    tipo: 'instalacao',
    descricao: 'Instalação de varões, trilhos e cortinas com acabamento profissional.',
    descricaoLonga: 'Instalamos varões, trilhos simples e duplos, suportes e cortinas de todos os tipos. Trabalhamos com paredes de alvenaria, drywall e madeira. Acabamento perfeito e seguro.',
    precoDe: 30,
    tempoEstimado: '30min-1 hora',
  },
  {
    slug: 'fixacao-tv-parede',
    icon: Tv,
    nome: 'Fixação de TV na Parede',
    tipo: 'instalacao',
    descricao: 'Instalação de suporte e fixação de TV na parede com segurança e precisão.',
    descricaoLonga: 'Instalamos suportes de TV em qualquer tipo de parede: alvenaria, drywall ou madeira. Trabalhamos com TVs de todos os tamanhos e marcas. Passagem de cabos e acabamento perfeito.',
    precoDe: 80,
    tempoEstimado: '1-2 horas',
  },
]

export default function ServicosPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-preto py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» O que fazemos</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Nossos Serviços
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Soluções completas para montagem, desmontagem e conserto de móveis em Pernambuco.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicos.map((servico) => {
              const Icon = servico.icon
              return (
                <div key={servico.slug} className="card-service">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-amarelo/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-amarelo" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-bold text-preto dark:text-white text-xl mb-2">{servico.nome}</h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-3 leading-relaxed">{servico.descricaoLonga}</p>
                      <div className="flex flex-wrap gap-3 items-center justify-between">
                        <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
                          <span>⏱ {servico.tempoEstimado}</span>
                          <span className="font-semibold text-preto dark:text-white">
                            A partir de R${servico.precoDe.toFixed(2).replace('.', ',')}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <a
                            href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-sm py-2 px-4"
                          >
                            Orçamento
                          </a>
                          <Link
                            href={`/servicos/${servico.slug}`}
                            className="btn-secondary text-sm py-2 px-4"
                          >
                            Detalhes <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-amarelo">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-preto mb-4">
            Não encontrou o que precisa?
          </h2>
          <p className="text-preto/70 mb-6">
            Entre em contato e descreva o serviço. Atendemos qualquer demanda de montagem.
          </p>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-preto text-white font-bold px-8 py-4 rounded-lg hover:bg-gray-900 transition-colors inline-flex items-center gap-2"
          >
            Falar com especialista
          </a>
        </div>
      </section>
    </div>
  )
}
