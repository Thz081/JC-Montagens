import { Calendar, Users, MessageSquare, Star, Package } from 'lucide-react'
import { db } from '@/lib/db'
import { agendamentos, contatos, avaliacoes, moveis } from '@/lib/db/schema'
import { eq, gte, and, sql } from 'drizzle-orm'
import Link from 'next/link'

export default async function AdminDashboard() {
  const hoje = new Date().toISOString().split('T')[0]

  // Início da semana (segunda-feira)
  const agora = new Date()
  const diaSemana = agora.getDay()
  const diff = diaSemana === 0 ? -6 : 1 - diaSemana
  const segunda = new Date(agora)
  segunda.setDate(agora.getDate() + diff)
  const inicioSemana = segunda.toISOString().split('T')[0]

  const [
    agendamentosHoje,
    agendamentosSemana,
    totalAgendamentos,
    contatosNaoLidos,
    avaliacoesPendentes,
    totalMoveis,
    proximosAgendamentos,
    contatosRecentes,
  ] = await Promise.all([
    db
      .select({ count: sql<number>`cast(count(*) as int)` })
      .from(agendamentos)
      .where(eq(agendamentos.dataServico, hoje))
      .then((r) => r[0]?.count ?? 0),

    db
      .select({ count: sql<number>`cast(count(*) as int)` })
      .from(agendamentos)
      .where(gte(agendamentos.dataServico, inicioSemana))
      .then((r) => r[0]?.count ?? 0),

    db
      .select({ count: sql<number>`cast(count(*) as int)` })
      .from(agendamentos)
      .then((r) => r[0]?.count ?? 0),

    db
      .select({ count: sql<number>`cast(count(*) as int)` })
      .from(contatos)
      .where(eq(contatos.lido, false))
      .then((r) => r[0]?.count ?? 0),

    db
      .select({ count: sql<number>`cast(count(*) as int)` })
      .from(avaliacoes)
      .where(eq(avaliacoes.aprovada, false))
      .then((r) => r[0]?.count ?? 0),

    db
      .select({ count: sql<number>`cast(count(*) as int)` })
      .from(moveis)
      .where(eq(moveis.ativo, true))
      .then((r) => r[0]?.count ?? 0),

    db
      .select()
      .from(agendamentos)
      .where(gte(agendamentos.dataServico, hoje))
      .orderBy(agendamentos.dataServico, agendamentos.horaInicio)
      .limit(5),

    db
      .select()
      .from(contatos)
      .orderBy(sql`${contatos.criadoEm} desc`)
      .limit(5),
  ])

  const cards = [
    {
      icon: Calendar,
      label: 'Agendamentos hoje',
      value: agendamentosHoje,
      color: 'bg-blue-100 text-blue-600',
      href: '/admin/agendamentos',
    },
    {
      icon: Calendar,
      label: 'Agendamentos na semana',
      value: agendamentosSemana,
      color: 'bg-purple-100 text-purple-600',
      href: '/admin/agendamentos',
    },
    {
      icon: Users,
      label: 'Total de agendamentos',
      value: totalAgendamentos,
      color: 'bg-green-100 text-green-600',
      href: '/admin/agendamentos',
    },
    {
      icon: MessageSquare,
      label: 'Contatos não lidos',
      value: contatosNaoLidos,
      color: 'bg-orange-100 text-orange-600',
      href: '/admin/contatos',
    },
    {
      icon: Star,
      label: 'Avaliações pendentes',
      value: avaliacoesPendentes,
      color: 'bg-yellow-100 text-yellow-600',
      href: '/admin/avaliacoes',
    },
    {
      icon: Package,
      label: 'Móveis cadastrados',
      value: totalMoveis,
      color: 'bg-gray-100 text-gray-600',
      href: '/admin/moveis',
    },
  ]

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Visão geral da JC Montagem
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {cards.map((card, i) => {
          const Icon = card.icon
          return (
            <Link
              key={i}
              href={card.href}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-white">
                {card.value}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                {card.label}
              </p>
            </Link>
          )
        })}
      </div>

      {/* Listas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Próximos agendamentos */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900 dark:text-white">Próximos agendamentos</h2>
            <Link href="/admin/agendamentos" className="text-xs text-amarelo hover:underline">
              Ver todos
            </Link>
          </div>
          {proximosAgendamentos.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Nenhum agendamento próximo</p>
            </div>
          ) : (
            <div className="space-y-3">
              {proximosAgendamentos.map((ag) => (
                <div
                  key={ag.id}
                  className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0"
                >
                  <div>
                    <p className="font-medium text-sm text-gray-900 dark:text-white">
                      {ag.clienteNome}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {ag.dataServico} às {ag.horaInicio}
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      ag.status === 'confirmado'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                        : ag.status === 'concluido'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                        : ag.status === 'cancelado'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                    }`}
                  >
                    {ag.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Contatos recentes */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900 dark:text-white">Contatos recentes</h2>
            <Link href="/admin/contatos" className="text-xs text-amarelo hover:underline">
              Ver todos
            </Link>
          </div>
          {contatosRecentes.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Nenhum contato recente</p>
            </div>
          ) : (
            <div className="space-y-3">
              {contatosRecentes.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0"
                >
                  <div>
                    <p className="font-medium text-sm text-gray-900 dark:text-white">
                      {c.nome}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{c.telefone}</p>
                  </div>
                  {!c.lido && (
                    <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 font-medium">
                      Novo
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
