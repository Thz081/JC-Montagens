
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import StarRating from '@/components/shared/StarRating'
import { EMPRESA } from '@/lib/constants'
import { getInitials } from '@/lib/utils'

// Static initial reviews (will be replaced by DB data)
const avaliacoesDestaque = [
  {
    id: 1,
    autorNome: 'Maria Silva',
    nota: 5,
    texto: 'Excelente serviço! O montador chegou no horário combinado, foi muito profissional e deixou tudo perfeito. Super recomendo!',
    data: '2026-01-15',
  },
  {
    id: 2,
    autorNome: 'João Santos',
    nota: 5,
    texto: 'Montou meu guarda-roupa de casal em menos de 2 horas. Muito cuidadoso com as peças e deixou o quarto limpo. Ótimo trabalho!',
    data: '2026-02-03',
  },
  {
    id: 3,
    autorNome: 'Ana Oliveira',
    nota: 5,
    texto: 'Contratei para montar toda a cozinha planejada. Serviço impecável, pontual e com preço justo. Já indiquei para vários amigos.',
    data: '2026-02-20',
  },
]

export default function AvaliacoesSection() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-amarelo-escuro dark:text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» Clientes satisfeitos</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-preto dark:text-white mb-4">
            O que nossos clientes dizem
          </h2>

          {/* Rating badge */}
          <div className="inline-flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 rounded-full px-6 py-3 shadow-sm">
            <StarRating rating={5} size="lg" />
            <div className="text-left">
              <p className="font-bold text-preto dark:text-white text-lg leading-none">5,0 no Google</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{EMPRESA.avaliacoesGoogle} avaliações</p>
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {avaliacoesDestaque.map((avaliacao) => (
            <div
              key={avaliacao.id}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              {/* Author */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-amarelo rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-preto font-bold text-sm">
                    {getInitials(avaliacao.autorNome)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-preto dark:text-white text-sm">{avaliacao.autorNome}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    {new Date(avaliacao.data).toLocaleDateString('pt-BR', {
                      month: 'long',
                      year: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </p>
                </div>
              </div>

              <StarRating rating={avaliacao.nota} size="sm" />

              <p className="text-gray-600 dark:text-gray-400 text-sm mt-3 leading-relaxed">
                &ldquo;{avaliacao.texto}&rdquo;
              </p>

              {/* Google icon */}
              <div className="flex items-center gap-1 mt-4">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-gray-500 dark:text-gray-400 text-xs">Google</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={EMPRESA.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            Ver todas as avaliações no Google <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
