import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Wrench, Users, Award, Heart, MapPin, Star, Zap } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'
import { WHATSAPP_MESSAGES } from '@/lib/constants'
import { db } from '@/lib/db'
import { configuracoes } from '@/lib/db/schema'
import { inArray } from 'drizzle-orm'
export const dynamic = 'force-dynamic'


export const metadata: Metadata = {
  title: 'Nossos Montadores | JC Montagem',
  description: 'Conheça a dupla pai e filho que fundou a JC Montagem. Mais de 15 anos de experiência em montagem de móveis.',
}

const montadores = [
  {
    nome: 'Josinaldo Alves Correia',
    papel: 'Fundador e Pai',
    bio: 'Com mais de 15 anos de experiência, Josinaldo é o fundador da JC Montagem. Sua dedicação e precisão em cada trabalho estabeleceram a reputação da empresa. Especialista em montagem de móveis planejados e estruturas complexas.',
    especialidades: ['Montagem de Cozinhas', 'Guarda-roupas', 'Móveis Planejados'],
    quote: 'Qualidade e pontualidade não são negociáveis.',
    fotoChave: 'montador_josinaldo_foto_url',
  },
  {
    nome: 'Thiago Vinicius De Brito Correia',
    papel: 'Co-fundador e Filho',
    bio: 'Thiago cresceu aprendendo o ofício ao lado de seu pai. Traz inovação e atenção aos detalhes em cada projeto. Especialista em regulagem de móveis e soluções customizadas para espaços únicos.',
    especialidades: ['Regulagem de Móveis', 'Instalação de Suportes', 'Consertos'],
    quote: 'Cada cliente merece o melhor de nós.',
    fotoChave: 'montador_thiago_foto_url',
  },
]

const timeline = [
  {
    ano: '2009',
    titulo: 'Fundação',
    descricao: 'Josinaldo inicia a JC Montagem com foco em qualidade e dedicação.',
  },
  {
    ano: '2012',
    titulo: 'Primeira Expansão',
    descricao: 'Thiago se junta ao negócio, trazendo novas ideias e energia.',
  },
  {
    ano: '2015',
    titulo: 'Crescimento',
    descricao: 'Expansão para Recife e Cabo de Santo Agostinho.',
  },
  {
    ano: '2024',
    titulo: '100+ Avaliações 5⭐',
    descricao: 'Alcançamos a marca de 100 avaliações perfeitas no Google.',
  },
]

const valores = [
  {
    titulo: 'Pontualidade',
    descricao: 'Chegamos no horário combinado e respeitamos seu tempo.',
    icon: Zap,
  },
  {
    titulo: 'Qualidade',
    descricao: 'Cada detalhe é importante. Fazemos certo na primeira vez.',
    icon: Award,
  },
  {
    titulo: 'Respeito',
    descricao: 'Tratamos sua casa como se fosse a nossa.',
    icon: Heart,
  },
  {
    titulo: 'Família',
    descricao: 'Trabalhamos juntos porque nos importamos com o resultado.',
    icon: Users,
  },
]

export default async function MontadoresPage() {
  // Buscar fotos do banco
  const configs = await db
    .select()
    .from(configuracoes)
    .where(
      inArray(configuracoes.chave, [
        'montador_josinaldo_foto_url',
        'montador_thiago_foto_url',
      ])
    ).catch(() => { console.error('Nao foi possivel carregar as fotos dos montadores'); return [] })

  const fotoJosinaldo =
    configs.find((c) => c.chave === 'montador_josinaldo_foto_url')?.valor ?? null
  const fotoThiago =
    configs.find((c) => c.chave === 'montador_thiago_foto_url')?.valor ?? null

  const fotos: Record<string, string | null> = {
    montador_josinaldo_foto_url: fotoJosinaldo,
    montador_thiago_foto_url: fotoThiago,
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-b from-preto to-gray-900 dark:from-black dark:to-gray-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Quem está por trás de cada montagem
          </h1>
          <p className="text-xl text-gray-300">
            Conheça a dupla pai e filho que fundou a JC Montagem
          </p>
        </div>
      </section>

      {/* Intro Stats */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-8">
            <div>
              <div className="text-4xl font-bold text-amarelo-escuro dark:text-amarelo mb-2">107</div>
              <p className="text-gray-600 dark:text-gray-400">Avaliações 5⭐</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-amarelo-escuro dark:text-amarelo mb-2">15+</div>
              <p className="text-gray-600 dark:text-gray-400">Anos de Experiência</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-amarelo-escuro dark:text-amarelo mb-2">3</div>
              <p className="text-gray-600 dark:text-gray-400">Cidades Atendidas</p>
            </div>
          </div>
          <p className="text-center text-gray-700 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Somos uma empresa familiar que acredita que qualidade, pontualidade e respeito ao cliente 
            são a base de um bom negócio. Cada trabalho é feito com dedicação e atenção aos detalhes.
          </p>
        </div>
      </section>

      {/* Montadores Cards */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 dark:text-white">Nossa Dupla</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {montadores.map((montador, idx) => {
              const fotoUrl = fotos[montador.fotoChave]
              return (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-shadow"
                >
                  {/* Foto */}
                  <div className="relative h-64 bg-gradient-to-b from-amarelo/20 to-gray-200 dark:to-gray-600 flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full border-4 border-amarelo bg-gray-300 dark:bg-gray-600 flex items-center justify-center overflow-hidden">
                      {fotoUrl ? (
                        <Image
                          src={fotoUrl}
                          alt={montador.nome}
                          width={160}
                          height={160}
                          className="w-full h-full object-cover"
                          onError={() => {}}
                        />
                      ) : (
                        <Wrench className="w-20 h-20 text-gray-400" />
                      )}
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{montador.nome}</h3>
                    <p className="text-amarelo-escuro dark:text-amarelo font-semibold mb-4">{montador.papel}</p>

                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">{montador.bio}</p>

                    {/* Especialidades */}
                    <div className="mb-6">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Especialidades:</p>
                      <div className="flex flex-wrap gap-2">
                        {montador.especialidades.map((esp, i) => (
                          <span
                            key={i}
                            className="bg-preto dark:bg-gray-700 text-amarelo border border-amarelo/40 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {esp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Quote */}
                    <div className="border-l-4 border-amarelo pl-4 py-4 bg-white dark:bg-gray-800 rounded">
                      <p className="text-gray-700 dark:text-gray-300 italic">"{montador.quote}"</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 dark:text-white">Nossa História</h2>
          <div className="space-y-8">
            {timeline.map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-amarelo text-preto flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {item.ano.slice(-2)}
                  </div>
                  {idx < timeline.length - 1 && (
                    <div className="w-1 h-16 bg-amarelo/30 mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.titulo}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{item.descricao}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 dark:text-white">Nossos Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valores.map((valor, idx) => {
              const Icon = valor.icon
              return (
                <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amarelo/10 mb-4">
                    <Icon className="w-6 h-6 text-amarelo" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">{valor.titulo}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{valor.descricao}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-preto to-gray-900 dark:from-black dark:to-gray-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Fale diretamente com nossos montadores</h2>
          <p className="text-lg text-gray-300 mb-8">
            Tem dúvidas? Quer um orçamento? Estamos prontos para ajudar!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/5581983187475?text=${encodeURIComponent(WHATSAPP_MESSAGES.padrao)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amarelo text-black hover:bg-yellow-400 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Enviar Mensagem
            </a>
            <Link
              href="/agendamento"
              className="bg-white text-preto hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Agendar Serviço
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
