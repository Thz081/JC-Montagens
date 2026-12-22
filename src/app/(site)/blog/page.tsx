import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calendar, User } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog — Dicas de Montagem de Móveis',
  description: 'Dicas e informações sobre montagem de móveis, organização da casa e serviços em Pernambuco.',
}

const posts = [
  {
    slug: 'como-montar-guarda-roupa',
    titulo: 'Como montar um guarda-roupa: dicas profissionais',
    resumo: 'Aprenda as melhores técnicas para montar um guarda-roupa com segurança e qualidade. Dicas dos profissionais da JC Montagem.',
    fotoCapaUrl: null,
    autorNome: 'JC Montagem',
    publicadoEm: '2026-01-10',
    palavrasChave: 'montagem guarda-roupa, dicas montagem móveis',
  },
  {
    slug: 'erros-comuns-montagem-moveis',
    titulo: '5 erros comuns na montagem de móveis e como evitá-los',
    resumo: 'Conheça os erros mais frequentes na montagem de móveis e saiba como evitá-los para garantir durabilidade e segurança.',
    fotoCapaUrl: null,
    autorNome: 'JC Montagem',
    publicadoEm: '2026-01-25',
    palavrasChave: 'erros montagem móveis, dicas montagem',
  },
  {
    slug: 'quando-contratar-montador-profissional',
    titulo: 'Quando vale a pena contratar um montador profissional?',
    resumo: 'Descubra em quais situações é mais vantajoso contratar um profissional para montar seus móveis em vez de fazer você mesmo.',
    fotoCapaUrl: null,
    autorNome: 'JC Montagem',
    publicadoEm: '2026-02-05',
    palavrasChave: 'montador profissional, contratar montagem móveis',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-preto py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» Dicas e informações</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Blog</h1>
          <p className="text-gray-400 text-lg">Dicas sobre montagem de móveis e organização da casa.</p>
        </div>
      </section>

      {/* Posts */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.slug} className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                {/* Cover image placeholder */}
                <div className="aspect-video bg-gradient-to-br from-gray-200 dark:from-gray-700 to-gray-300 dark:to-gray-800 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Imagem em breve</span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" /> {post.autorNome}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.publicadoEm).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>

                  <h2 className="font-bold text-preto dark:text-white text-lg mb-3 leading-tight hover:text-amarelo transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.titulo}</Link>
                  </h2>

                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">{post.resumo}</p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-medium text-preto dark:text-white hover:text-amarelo transition-colors flex items-center gap-1"
                  >
                    Ler artigo <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
