'use client'

import { useState } from 'react'
import { ExternalLink, Send } from 'lucide-react'
import StarRating from '@/components/shared/StarRating'
import { EMPRESA } from '@/lib/constants'
import { getInitials } from '@/lib/utils'

const avaliacoes = [
  { id: 1, autorNome: 'c', nota: 5, texto: 'Excelente serviço! Muito profissional e pontual.', data: '2026-01-15', fonte: 'google' },
  { id: 2, autorNome: 'João Santos', nota: 5, texto: 'Montou meu guarda-roupa em menos de 2 horas. Ótimo trabalho!', data: '2026-02-03', fonte: 'google' },
  { id: 3, autorNome: 'Ana Oliveira', nota: 5, texto: 'Serviço impecável, pontual e com preço justo. Já indiquei para vários amigos.', data: '2026-02-20', fonte: 'google' },
  { id: 4, autorNome: 'Carlos Ferreira', nota: 5, texto: 'Profissional excelente. Montou toda a cozinha planejada com perfeição.', data: '2026-01-08', fonte: 'google' },
  { id: 5, autorNome: 'Patrícia Lima', nota: 5, texto: 'Muito satisfeita com o serviço. Chegou no horário e fez tudo certinho.', data: '2026-02-14', fonte: 'google' },
  { id: 6, autorNome: 'Roberto Costa', nota: 5, texto: 'Recomendo muito! Serviço de qualidade e preço acessível.', data: '2026-03-01', fonte: 'google' },
]

export default function AvaliacoesPage() {
  const [form, setForm] = useState({ nome: '', nota: 5, texto: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [erro, setErro] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErro('')
    try {
      const res = await fetch('/api/avaliacoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ autorNome: form.nome, nota: form.nota, texto: form.texto }),
      })
      if (res.ok) {
        setSuccess(true)
      } else {
        const data = await res.json().catch(() => null)
        setErro(data?.error || 'Não foi possível enviar a avaliação. Tente novamente.')
      }
    } catch {
      setErro('Erro de conexão. Tente novamente.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-preto py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» Clientes satisfeitos</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Avaliações</h1>

          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-full px-6 py-3 mt-4">
            <div className="flex">
              {'★★★★★'.split('').map((s, i) => <span key={i} className="text-amarelo text-xl">{s}</span>)}
            </div>
            <div className="text-left">
              <p className="font-bold text-white text-lg leading-none">5,0 no Google</p>
              <p className="text-gray-400 text-sm">{EMPRESA.avaliacoesGoogle} avaliações</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Distribution */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 mb-8 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center gap-8">
              <div className="text-center">
                <p className="text-6xl font-extrabold text-preto dark:text-white">5,0</p>
                <StarRating rating={5} size="lg" />
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{EMPRESA.avaliacoesGoogle} avaliações</p>
              </div>
              <div className="flex-1 w-full">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400 w-4">{star}</span>
                    <span className="text-amarelo text-sm">★</span>
                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-amarelo rounded-full h-2"
                        style={{ width: star === 5 ? '97%' : star === 4 ? '3%' : '0%' }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 w-8">{star === 5 ? '104' : star === 4 ? '3' : '0'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {avaliacoes.map((av) => (
              <div key={av.id} className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-amarelo rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-preto font-bold text-sm">{getInitials(av.autorNome)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-preto dark:text-white text-sm">{av.autorNome}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-xs">{new Date(av.data).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</p>
                  </div>
                </div>
                <StarRating rating={av.nota} size="sm" />
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-3 leading-relaxed">&ldquo;{av.texto}&rdquo;</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-16">
            <a
              href={EMPRESA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              Ver todas as avaliações no Google <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Review form */}
          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-preto dark:text-white mb-6 text-center">Deixe sua avaliação</h2>
            {success ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <p className="text-green-700 font-medium">Obrigado! Sua avaliação foi enviada e será aprovada em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm space-y-4">
                <div>
                  <label htmlFor="avaliacao-nome" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Seu nome</label>
                  <input
                    type="text"
                    required
                    id="avaliacao-nome"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo dark:bg-gray-800 dark:text-white"
                    placeholder="Nome completo"
                  />
                </div>
                <div>
                  <p id="avaliacao-nota" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nota</p>
                  <div role="group" aria-labelledby="avaliacao-nota" className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setForm({ ...form, nota: n })}
                        aria-label={`${n} ${n === 1 ? 'estrela' : 'estrelas'}`}
                        aria-pressed={form.nota === n}
                        className={`text-2xl transition-transform hover:scale-110 ${n <= form.nota ? 'text-amarelo' : 'text-gray-300'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="avaliacao-texto" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Comentário</label>
                  <textarea
                    rows={3}
                    id="avaliacao-texto"
                    value={form.texto}
                    onChange={(e) => setForm({ ...form, texto: e.target.value })}
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo resize-none dark:bg-gray-800 dark:text-white"
                    placeholder="Conte sua experiência..."
                  />
                </div>
                {erro && (
                  <p role="alert" className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
                    {erro}
                  </p>
                )}
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
                  <Send className="w-4 h-4" /> {loading ? 'Enviando...' : 'Enviar avaliação'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
