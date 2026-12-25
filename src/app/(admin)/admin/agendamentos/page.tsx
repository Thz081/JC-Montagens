'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, User, Phone, MapPin, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface Agendamento {
  id: number
  clienteNome: string
  clienteTelefone: string
  clienteEmail?: string
  clienteCidade: string
  clienteEndereco: string
  tipoServico: string
  dataServico: string
  horaInicio: string
  horaFim: string
  duracaoMin: number
  status: string
  observacoes?: string
  createdAt: string
}

const statusColors: Record<string, string> = {
  pendente: 'bg-yellow-100 text-yellow-800',
  confirmado: 'bg-blue-100 text-blue-800',
  concluido: 'bg-green-100 text-green-800',
  cancelado: 'bg-red-100 text-red-800',
}

const statusLabels: Record<string, string> = {
  pendente: 'Pendente',
  confirmado: 'Confirmado',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
}

export default function AdminAgendamentosPage() {
  const [tab, setTab] = useState<'lista' | 'calendario'>('lista')
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([])
  const [loading, setLoading] = useState(true)
  const [erroAgenda, setErroAgenda] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('todos')
  const [search, setSearch] = useState('')
  const [mesSelecionado, setMesSelecionado] = useState(new Date())

  useEffect(() => {
    fetchAgendamentos()
  }, [])

  const fetchAgendamentos = async () => {
    try {
      const res = await fetch('/api/agendamentos')
      const data = await res.json()
      setAgendamentos(data.data || [])
    } catch (error) {
      console.error('Erro ao buscar agendamentos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (id: number, novoStatus: string) => {
    try {
      setErroAgenda('')
      const res = await fetch(`/api/agendamentos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: novoStatus }),
      })
      if (!res.ok) {
        const resposta = await res.json().catch(() => null)
        setErroAgenda(resposta?.error || 'Não foi possível atualizar o agendamento.')
      }
      fetchAgendamentos()
    } catch (error) {
      setErroAgenda('Não foi possível atualizar o agendamento.')
      console.error('Erro ao atualizar:', error)
    }
  }

  const handleDelete = async (id: number) => {
    if (confirm('Tem certeza que deseja deletar?')) {
      try {
        await fetch(`/api/agendamentos/${id}`, { method: 'DELETE' })
        fetchAgendamentos()
      } catch (error) {
        console.error('Erro ao deletar:', error)
      }
    }
  }

  const agendamentosFiltrados = agendamentos.filter((ag) => {
    const matchStatus = filtroStatus === 'todos' || ag.status === filtroStatus
    const matchSearch =
      ag.clienteNome.toLowerCase().includes(search.toLowerCase()) ||
      ag.clienteTelefone.includes(search) ||
      ag.clienteEndereco.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const agendamentosDoMes = agendamentos.filter((ag) => {
    const data = new Date(ag.dataServico + 'T00:00:00')
    return (
      data.getFullYear() === mesSelecionado.getFullYear() &&
      data.getMonth() === mesSelecionado.getMonth()
    )
  })

  const diasComAgendamentos = new Set(
    agendamentosDoMes.map((ag) => new Date(ag.dataServico + 'T00:00:00').getDate())
  )

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const dias = []
  const primeiroDia = getFirstDayOfMonth(mesSelecionado)
  const diasNoMes = getDaysInMonth(mesSelecionado)

  for (let i = 0; i < primeiroDia; i++) {
    dias.push(null)
  }
  for (let i = 1; i <= diasNoMes; i++) {
    dias.push(i)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Agendamentos</h1>
          <p className="text-gray-600 text-sm mt-1">Gerencie os agendamentos de serviços</p>
        </div>
        <div className="flex gap-2">
          <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">
            {agendamentos.filter((a) => a.status === 'pendente').length} pendentes
          </span>
        </div>
      </div>

      {erroAgenda && <p role="alert" className="mb-4 rounded-lg border border-red-400 p-3 text-red-700">{erroAgenda}</p>}

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        {['lista', 'calendario'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t as 'lista' | 'calendario')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-700'
            }`}
          >
            {t === 'lista' ? 'Lista' : 'Calendário'}
          </button>
        ))}
      </div>

      {/* Vista Lista */}
      {tab === 'lista' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          {/* Filtros */}
          <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="search"
                aria-label="Buscar por nome, telefone ou endereço"
                placeholder="Buscar por nome, telefone ou endereço..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amarelo"
              />
              <select
                aria-label="Filtrar por situação"
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value)}
                className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amarelo"
              >
                <option value="todos">Todos os status</option>
                <option value="pendente">Pendente</option>
                <option value="confirmado">Confirmado</option>
                <option value="concluido">Concluído</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>
          </div>

          {/* Tabela */}
          {loading ? (
            <div className="text-center py-8">Carregando...</div>
          ) : agendamentosFiltrados.length === 0 ? (
            <div className="bg-white p-12 rounded-lg text-center">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="font-semibold text-gray-700">Nenhum agendamento encontrado</h3>
            </div>
          ) : (
            <div className="space-y-3">
              {agendamentosFiltrados.map((ag) => (
                <motion.div
                  key={ag.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-all"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-gray-600 uppercase">Cliente</p>
                      <p className="font-semibold text-gray-900">{ag.clienteNome}</p>
                      <p className="text-sm text-gray-600">{ag.clienteTelefone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 uppercase">Data e Hora</p>
                      <p className="font-semibold text-gray-900">
                        {format(new Date(ag.dataServico + 'T00:00:00'), 'dd/MM/yyyy', { locale: ptBR })}
                      </p>
                      <p className="text-sm text-gray-600">{ag.horaInicio} - {ag.horaFim}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 uppercase">Serviço</p>
                      <p className="font-semibold text-gray-900 capitalize">{ag.tipoServico}</p>
                      <p className="text-sm text-gray-600">{ag.duracaoMin} minutos</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 uppercase">Status</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusColors[ag.status]}`}>
                        {statusLabels[ag.status]}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      {ag.clienteEndereco}
                    </div>
                    <div className="flex gap-2">
                      <select
                        aria-label={`Situação do agendamento de ${ag.clienteNome}`}
                        value={ag.status}
                        onChange={(e) => handleStatusChange(ag.id, e.target.value)}
                        className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:border-amarelo"
                      >
                        {Object.entries(statusLabels).map(([key, label]) => (
                          <option key={key} value={key}>
                            {label}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => handleDelete(ag.id)}
                        aria-label={`Apagar agendamento de ${ag.clienteNome}`}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* Vista Calendário */}
      {tab === 'calendario' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendário */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-gray-900">
                {format(mesSelecionado, 'MMMM yyyy', { locale: ptBR })}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setMesSelecionado(new Date(mesSelecionado.getFullYear(), mesSelecionado.getMonth() - 1))}
                  aria-label="Mês anterior"
                  className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                >
                  ←
                </button>
                <button
                  onClick={() => setMesSelecionado(new Date(mesSelecionado.getFullYear(), mesSelecionado.getMonth() + 1))}
                  aria-label="Próximo mês"
                  className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                >
                  →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'].map((dia) => (
                <div key={dia} className="text-center font-semibold text-gray-600 text-sm py-2">
                  {dia}
                </div>
              ))}
              {dias.map((dia, idx) => (
                <div
                  key={`day-${idx}`}
                  className={`p-2 rounded text-sm font-semibold text-center ${
                    dia === null
                      ? ''
                      : diasComAgendamentos.has(dia)
                      ? 'bg-amarelo text-black'
                      : 'border border-gray-300 text-gray-900'
                  }`}
                >
                  {dia}
                </div>
              ))}
            </div>
          </div>

          {/* Agendamentos do mês */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Agendamentos do Mês</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {agendamentosDoMes.length === 0 ? (
                <p className="text-gray-600 text-sm">Nenhum agendamento neste mês</p>
              ) : (
                agendamentosDoMes.map((ag) => (
                  <div key={ag.id} className="p-3 bg-gray-50 rounded-lg text-sm">
                    <p className="font-semibold text-gray-900">{ag.clienteNome}</p>
                    <p className="text-xs text-gray-600">
                      {format(new Date(ag.dataServico + 'T00:00:00'), 'dd/MM')} às {ag.horaInicio}
                    </p>
                    <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-semibold ${statusColors[ag.status]}`}>
                      {statusLabels[ag.status]}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
