import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, DollarSign, CheckCircle } from 'lucide-react'
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

const servicosData: Record<string, {
  nome: string
  descricao: string
  descricaoLonga: string
  precoDe: number
  precoAte?: number
  tempoEstimado: string
  tipo: string
  faq: { pergunta: string; resposta: string }[]
  palavrasChave: string[]
}> = {
  'montagem-de-moveis': {
    nome: 'Montagem de Móveis',
    descricao: 'Montagem profissional de qualquer tipo de móvel em Jaboatão dos Guararapes, Recife e Cabo de Santo Agostinho.',
    descricaoLonga: `A JC Montagem oferece serviço profissional de montagem de móveis em Pernambuco. Nossos técnicos são especializados na montagem de todos os tipos de móveis, incluindo guarda-roupas, camas box, armários de cozinha, estantes, racks, mesas, cadeiras e muito mais.

Trabalhamos com todas as marcas e lojas: Tok&Stok, MadeiraMadeira, Leroy Merlin, Casas Bahia, Magazine Luiza, Americanas, Ikea, Henn, Politorno, Favorita e outras. Independente de onde você comprou, montamos com qualidade e segurança.

Nosso processo de montagem inclui: verificação de todas as peças e parafusos, montagem seguindo as instruções do fabricante, fixação segura na parede quando necessário, e limpeza do local ao finalizar.`,
    precoDe: 50,
    tempoEstimado: '1-3 horas',
    tipo: 'montagem',
    palavrasChave: [
      'montagem de móveis Jaboatão dos Guararapes',
      'montagem de guarda-roupa Recife',
      'montador de móveis Pernambuco',
      'montagem de cozinha Cabo de Santo Agostinho',
    ],
    faq: [
      {
        pergunta: 'Quais tipos de móveis vocês montam?',
        resposta: 'Montamos todos os tipos: guarda-roupas, camas, armários, estantes, racks, mesas, cadeiras, sofás, cozinhas planejadas e muito mais.',
      },
      {
        pergunta: 'Quanto tempo leva a montagem?',
        resposta: 'Depende do móvel. Um guarda-roupa simples leva cerca de 1-2 horas. Móveis maiores ou mais complexos podem levar 3-4 horas.',
      },
      {
        pergunta: 'Vocês trabalham com quais marcas?',
        resposta: 'Trabalhamos com todas as marcas: Tok&Stok, MadeiraMadeira, Leroy Merlin, Casas Bahia, Magazine Luiza e qualquer outra.',
      },
    ],
  },
  'desmontagem-de-moveis': {
    nome: 'Desmontagem de Móveis',
    descricao: 'Desmontagem profissional e cuidadosa para mudanças ou reparos em Pernambuco.',
    descricaoLonga: `Precisa desmontar seus móveis para uma mudança ou reforma? A JC Montagem realiza a desmontagem profissional de qualquer tipo de móvel com cuidado e organização.

Nossa equipe identifica e organiza todas as peças, parafusos e componentes para facilitar a remontagem posterior. Trabalhamos com rapidez e eficiência para minimizar o transtorno da sua mudança.`,
    precoDe: 30,
    tempoEstimado: '30min-2 horas',
    tipo: 'desmontagem',
    palavrasChave: ['desmontagem de móveis Recife', 'desmontar guarda-roupa Jaboatão'],
    faq: [
      {
        pergunta: 'Vocês guardam as peças organizadas?',
        resposta: 'Sim! Organizamos e identificamos todas as peças e parafusos para facilitar a remontagem.',
      },
    ],
  },
  'conserto-de-moveis': {
    nome: 'Conserto de Móveis',
    descricao: 'Reparo de gavetas, dobradiças, puxadores e móveis mal montados em Pernambuco.',
    descricaoLonga: `Seu móvel está com problema? A JC Montagem conserta gavetas emperradas, dobradiças quebradas, puxadores soltos, cadeiras moles e móveis mal montados.

Antes de comprar um móvel novo, consulte nosso serviço de conserto. Na maioria dos casos, conseguimos recuperar o móvel com custo muito menor que a substituição.`,
    precoDe: 50,
    tempoEstimado: '30min-2 horas',
    tipo: 'conserto',
    palavrasChave: ['conserto de móveis Recife', 'reparo de gavetas Jaboatão'],
    faq: [
      {
        pergunta: 'Que tipos de conserto vocês fazem?',
        resposta: 'Consertamos gavetas, dobradiças, puxadores, cadeiras, portas desalinhadas e móveis mal montados.',
      },
    ],
  },
  'regulagem-de-moveis': {
    nome: 'Regulagem de Móveis',
    descricao: 'Ajuste e nivelamento de portas, gavetas e dobradiças em Pernambuco.',
    descricaoLonga: `Com o tempo, móveis podem ficar desregulados: portas que não fecham direito, gavetas que travam, dobradiças desalinhadas. A JC Montagem realiza a regulagem completa para que tudo funcione perfeitamente novamente.`,
    precoDe: 40,
    tempoEstimado: '30min-1 hora',
    tipo: 'regulagem',
    palavrasChave: ['regulagem de móveis Recife', 'ajuste de dobradiças Jaboatão'],
    faq: [
      {
        pergunta: 'Quanto tempo dura a regulagem?',
        resposta: 'A maioria das regulagens é feita em 30 minutos a 1 hora, dependendo da quantidade de itens.',
      },
    ],
  },
  'instalacao-de-cortinas': {
    nome: 'Instalação de Cortinas',
    descricao: 'Instalação profissional de varões, trilhos e cortinas em Pernambuco.',
    descricaoLonga: `Instalamos varões, trilhos simples e duplos, suportes e cortinas de todos os tipos. Trabalhamos com paredes de alvenaria, drywall e madeira, garantindo fixação segura e acabamento perfeito.`,
    precoDe: 30,
    tempoEstimado: '30min-1 hora',
    tipo: 'instalacao',
    palavrasChave: ['instalação de cortinas Recife', 'instalar varão Jaboatão'],
    faq: [
      {
        pergunta: 'Vocês instalam em paredes de drywall?',
        resposta: 'Sim! Trabalhamos com alvenaria, drywall e madeira, usando fixadores adequados para cada tipo.',
      },
    ],
  },
  'fixacao-tv-parede': {
    nome: 'Fixação de TV na Parede',
    descricao: 'Instalação segura de suporte e TV na parede em Jaboatão, Recife e Cabo.',
    descricaoLonga: `Instalamos suportes de TV em qualquer tipo de parede com segurança e precisão. Trabalhamos com TVs de todos os tamanhos (32" a 85"+) e marcas. Realizamos a passagem de cabos para um acabamento limpo e organizado.`,
    precoDe: 80,
    tempoEstimado: '1-2 horas',
    tipo: 'instalacao',
    palavrasChave: ['fixar TV na parede Recife', 'instalar suporte TV Jaboatão'],
    faq: [
      {
        pergunta: 'O suporte está incluído no valor?',
        resposta: 'Não, o suporte é por conta do cliente. Cobramos apenas a mão de obra de instalação.',
      },
      {
        pergunta: 'Vocês passam os cabos pela parede?',
        resposta: 'Sim, realizamos a passagem de cabos para um acabamento mais limpo, quando possível.',
      },
    ],
  },
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const servico = servicosData[slug]
  if (!servico) return {}

  return {
    title: servico.nome,
    description: servico.descricao,
    keywords: servico.palavrasChave,
  }
}

export async function generateStaticParams() {
  return Object.keys(servicosData).map((slug) => ({ slug }))
}

export default async function ServicoPage({ params }: Props) {
  const { slug } = await params
  const servico = servicosData[slug]
  if (!servico) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: servico.nome,
    description: servico.descricao,
    provider: {
      '@type': 'LocalBusiness',
      name: 'JC Montagem',
      url: 'https://jcmontagemdemoveis.com',
    },
    areaServed: ['Jaboatão dos Guararapes', 'Recife', 'Cabo de Santo Agostinho'],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BRL',
      price: servico.precoDe,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: servico.precoDe,
        priceCurrency: 'BRL',
        description: 'Preço a partir de',
      },
    },
  }

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-preto py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/servicos" className="flex items-center gap-2 text-gray-400 hover:text-amarelo mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar para serviços
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">{servico.nome}</h1>
          <p className="text-gray-400 text-lg">{servico.descricao}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2">
              <div className="prose prose-gray max-w-none">
                {servico.descricaoLonga.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{paragraph}</p>
                ))}
              </div>

              {/* FAQ */}
              {servico.faq.length > 0 && (
                <div className="mt-10">
                  <h2 className="text-2xl font-bold text-preto dark:text-white mb-6">Perguntas frequentes</h2>
                  <div className="space-y-4">
                    {servico.faq.map((item, i) => (
                      <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5">
                        <h3 className="font-semibold text-preto dark:text-white mb-2 flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-amarelo flex-shrink-0 mt-0.5" />
                          {item.pergunta}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm pl-7">{item.resposta}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-amarelo-claro dark:bg-amarelo/10 border border-amarelo/30 rounded-xl p-6 sticky top-24">
                <h3 className="font-bold text-preto dark:text-white text-lg mb-4">Solicitar orçamento</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <DollarSign className="w-4 h-4 text-amarelo" />
                    <span>A partir de <strong>R${servico.precoDe.toFixed(2).replace('.', ',')}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <Clock className="w-4 h-4 text-amarelo" />
                    <span>Tempo estimado: <strong>{servico.tempoEstimado}</strong></span>
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.porServico?.[slug] ?? WHATSAPP_MESSAGES.padrao)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center text-sm"
                >
                  Pedir orçamento via WhatsApp
                </a>
                <Link href="/agendamento" className="btn-secondary w-full justify-center text-sm mt-3">
                  Agendar online
                </Link>

                <p className="text-xs text-gray-700 dark:text-gray-300 mt-3 text-center">
                  Orçamento gratuito e sem compromisso
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
