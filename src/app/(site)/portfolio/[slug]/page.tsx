import type { Metadata } from 'next'
import { cache } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, MapPin } from 'lucide-react'
import { CATEGORIAS, getWhatsAppUrl } from '@/lib/constants'
import { buscarTrabalho } from '@/lib/portfolio'
import { formatDate } from '@/lib/utils'

export const dynamic = 'force-dynamic'

const carregar = cache(buscarTrabalho)

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const trabalho = await carregar(slug)
  if (!trabalho) return { title: 'Trabalho não encontrado' }
  return {
    title: trabalho.titulo,
    description: trabalho.descricao ?? `Serviço da JC Montagem em ${trabalho.clienteCidade ?? 'Pernambuco'}.`,
  }
}

export default async function PortfolioItemPage({ params }: Props) {
  const { slug } = await params
  const trabalho = await carregar(slug)
  if (!trabalho) notFound()

  const fotos = [trabalho.fotoDestaque, ...(trabalho.fotos ?? [])].filter((foto): foto is string => Boolean(foto))

  return (
    <div className="min-h-screen">
      <section className="bg-preto border-b-4 border-amarelo py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/portfolio" className="flex items-center gap-2 text-gray-300 hover:text-amarelo mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao portfólio
          </Link>
          {trabalho.categoria && (
            <p className="text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» {CATEGORIAS[trabalho.categoria]}</p>
          )}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">{trabalho.titulo}</h1>
          <div className="flex flex-wrap items-center gap-4 text-gray-300 text-sm">
            {trabalho.clienteCidade && (
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {trabalho.clienteCidade}</span>
            )}
            {trabalho.dataServico && (
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {formatDate(trabalho.dataServico)}</span>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {fotos.map((foto, i) => (
            <img
              key={foto}
              src={foto}
              alt={`${trabalho.titulo}, foto ${i + 1}`}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-gray-100 dark:bg-gray-800"
            />
          ))}

          {trabalho.descricao && (
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed whitespace-pre-line">{trabalho.descricao}</p>
          )}

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/agendamento" className="btn-primary justify-center">Agendar um serviço</Link>
            <a
              href={getWhatsAppUrl(`Olá! Vi "${trabalho.titulo}" no portfólio e gostaria de um serviço parecido.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary justify-center"
            >
              Quero um serviço parecido
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
