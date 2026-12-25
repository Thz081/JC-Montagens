import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, User } from 'lucide-react'
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

const postsData: Record<string, {
  titulo: string
  resumo: string
  conteudo: string
  autorNome: string
  publicadoEm: string
  palavrasChave: string
}> = {
  'como-montar-guarda-roupa': {
    titulo: 'Como montar um guarda-roupa: dicas profissionais',
    resumo: 'Aprenda as melhores técnicas para montar um guarda-roupa com segurança e qualidade.',
    conteudo: `Montar um guarda-roupa pode parecer simples, mas requer atenção e técnica para garantir segurança e durabilidade. Neste artigo, os profissionais da JC Montagem compartilham as melhores práticas.

**1. Organize todas as peças antes de começar**

Antes de iniciar a montagem, separe e identifique todas as peças, parafusos e ferramentas necessárias. Isso evita interrupções e facilita o processo.

**2. Leia as instruções com atenção**

Cada guarda-roupa tem suas especificidades. Leia o manual completo antes de começar para entender a sequência correta de montagem.

**3. Use as ferramentas certas**

Uma chave de fenda elétrica facilita muito o trabalho, mas cuidado com o torque excessivo que pode danificar as peças.

**4. Fixe na parede quando necessário**

Guarda-roupas altos devem ser fixados na parede para evitar tombamento. Use buchas e parafusos adequados para o tipo de parede.

**5. Verifique o nivelamento**

Use um nível para garantir que o móvel está perfeitamente nivelado. Isso evita problemas com portas e gavetas.

Precisa de ajuda profissional? A JC Montagem atende em Jaboatão dos Guararapes, Recife e Cabo de Santo Agostinho.`,
    autorNome: 'JC Montagem',
    publicadoEm: '2026-01-10',
    palavrasChave: 'como montar guarda-roupa, dicas montagem móveis, montador profissional Recife',
  },
  'erros-comuns-montagem-moveis': {
    titulo: '5 erros comuns na montagem de móveis e como evitá-los',
    resumo: 'Conheça os erros mais frequentes e saiba como evitá-los.',
    conteudo: `A montagem de móveis parece simples, mas muitos erros comuns podem comprometer a segurança e durabilidade. Confira os 5 principais:

**1. Apertar os parafusos com força excessiva**

Isso pode danificar o MDF e comprometer a estrutura. Aperte com firmeza, mas sem exagero.

**2. Não verificar o nivelamento**

Um móvel desnivelado causa problemas nas portas, gavetas e pode até tombar.

**3. Montar na sequência errada**

Cada móvel tem uma sequência específica. Pular etapas pode tornar impossível completar a montagem corretamente.

**4. Não fixar na parede**

Guarda-roupas e estantes altas devem ser fixados para segurança, especialmente em casas com crianças.

**5. Ignorar as instruções**

As instruções do fabricante contêm informações importantes sobre a montagem correta.

Evite esses erros contratando a JC Montagem para uma montagem profissional e garantida.`,
    autorNome: 'JC Montagem',
    publicadoEm: '2026-01-25',
    palavrasChave: 'erros montagem móveis, dicas montagem, montador profissional',
  },
  'quando-contratar-montador-profissional': {
    titulo: 'Quando vale a pena contratar um montador profissional?',
    resumo: 'Descubra quando é mais vantajoso contratar um profissional.',
    conteudo: `Muitas pessoas tentam montar seus próprios móveis para economizar, mas em alguns casos contratar um profissional é mais vantajoso.

**Quando contratar um profissional:**

- Móveis grandes e complexos (guarda-roupas, cozinhas planejadas)
- Quando não tem tempo ou ferramentas adequadas
- Móveis que precisam ser fixados na parede
- Quando a montagem anterior ficou errada
- Para garantir a validade da garantia do fabricante

**Benefícios de contratar a JC Montagem:**

- Profissionais experientes e uniformizados
- Ferramentas adequadas para cada tipo de móvel
- Pontualidade garantida
- Preço justo e orçamento sem compromisso
- 107 avaliações 5 estrelas no Google

Atendemos em Jaboatão dos Guararapes, Recife e Cabo de Santo Agostinho.`,
    autorNome: 'JC Montagem',
    publicadoEm: '2026-02-05',
    palavrasChave: 'contratar montador profissional, montagem móveis Recife, JC Montagem',
  },
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = postsData[slug]
  if (!post) return {}
  return {
    title: post.titulo,
    description: post.resumo,
    keywords: post.palavrasChave,
    openGraph: {
      type: 'article',
      title: post.titulo,
      description: post.resumo,
    },
  }
}

export async function generateStaticParams() {
  return Object.keys(postsData).map((slug) => ({ slug }))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = postsData[slug]
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.titulo,
    description: post.resumo,
    author: { '@type': 'Organization', name: post.autorNome },
    datePublished: post.publicadoEm,
    publisher: {
      '@type': 'Organization',
      name: 'JC Montagem',
      url: 'https://jcmontagemdemoveis.com',
    },
    keywords: post.palavrasChave,
  }

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-preto py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="flex items-center gap-2 text-gray-400 hover:text-amarelo mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao blog
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">{post.titulo}</h1>
          <div className="flex items-center gap-4 text-gray-400 text-sm">
            <span className="flex items-center gap-1"><User className="w-4 h-4" /> {post.autorNome}</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(post.publicadoEm).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
            </span>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray max-w-none">
            {post.conteudo.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return <h2 key={i} className="text-xl font-bold text-preto dark:text-white mt-6 mb-3">{paragraph.replace(/\*\*/g, '')}</h2>
              }
              return <p key={i} className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{paragraph}</p>
            })}
          </div>

          {/* CTA */}
          <div className="mt-10 bg-amarelo-claro dark:bg-amarelo/10 border border-amarelo/30 rounded-xl p-6 text-center">
            <h3 className="font-bold text-preto dark:text-white text-lg mb-2">Precisa de ajuda profissional?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">A JC Montagem atende em Jaboatão, Recife e Cabo de Santo Agostinho.</p>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Solicitar orçamento via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
