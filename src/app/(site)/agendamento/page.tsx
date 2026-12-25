'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Calendar, Clock, User, CheckCircle2, AlertCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { agendamentoCompleteSchema, type AgendamentoCompleteInput } from '@/lib/validations/agendamento-form'
import { formatarTelefone } from '@/lib/utils'
import { getWhatsAppUrl } from '@/lib/constants'

// Componentes de etapa
const Etapa1Servico = ({ onNext, valor }: any) => {
  const servicos = [
    { id: 'montagem', nome: 'Montagem de Móveis', icon: '🪑' },
    { id: 'desmontagem', nome: 'Desmontagem de Móveis', icon: '📦' },
    { id: 'montagem_desmontagem', nome: 'Montagem + Desmontagem', icon: '🔄' },
    { id: 'conserto', nome: 'Conserto de Móveis', icon: '🔧' },
    { id: 'regulagem', nome: 'Regulagem de Móveis', icon: '⚙️' },
    { id: 'instalacao', nome: 'Instalação de Cortinas', icon: '🪟' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Qual serviço você precisa?</h2>
        <p className="text-gray-600 dark:text-gray-400">Escolha o tipo de serviço que deseja agendar</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {servicos.map((servico) => (
          <button
            key={servico.id}
            onClick={() => onNext(servico.id)}
            className={`p-6 rounded-lg border-2 transition-all text-left ${
              valor === servico.id
                ? 'border-amarelo bg-amarelo/10'
                : 'border-gray-200 dark:border-gray-600 hover:border-amarelo/50'
            }`}
          >
            <div className="text-4xl mb-3">{servico.icon}</div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{servico.nome}</h3>
          </button>
        ))}
      </div>
    </motion.div>
  )
}

const Etapa2Produto = ({ tipoServico, onNext, valor }: any) => {
  const [moveis, setMoveis] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMoveis = async () => {
      try {
        const res = await fetch('/api/moveis?ativo=true')
        const data = await res.json()
        setMoveis(data.data || [])
      } catch (error) {
        console.error('Erro ao buscar móveis:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchMoveis()
  }, [])

  const movelsFiltrados = moveis.filter((m) =>
    m.nome.toLowerCase().includes(search.toLowerCase()) ||
    m.categoria.toLowerCase().includes(search.toLowerCase())
  )

  const precisaDescricao = ['conserto', 'regulagem', 'instalacao', 'fixacao_tv'].includes(tipoServico)

  if (precisaDescricao) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Descreva o serviço</h2>
          <p className="text-gray-600 dark:text-gray-400">Conte-nos mais detalhes sobre o que precisa</p>
        </div>

        <textarea
          value={valor}
          onChange={(e) => onNext(e.target.value)}
          placeholder="Ex: Guarda-roupa com gaveta travada, dobradiça solta..."
          className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-amarelo min-h-32 dark:bg-gray-800 dark:text-white"
        />

        <button
          onClick={() => onNext(valor, true)}
          disabled={!valor || valor.length < 10}
          className="w-full bg-amarelo text-black py-3 rounded-lg font-semibold hover:bg-yellow-400 disabled:opacity-50"
        >
          Próximo →
        </button>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Qual móvel você quer montar?</h2>
        <p className="text-gray-600 dark:text-gray-400">Busque na nossa lista ou descreva o seu móvel</p>
      </div>

      <input
        type="text"
        placeholder="Buscar móvel..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-amarelo dark:bg-gray-800 dark:text-white"
      />

      {loading ? (
        <div className="text-center py-8">Carregando...</div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {movelsFiltrados.map((movel) => (
            <button
              key={movel.id}
              onClick={() => onNext(movel.id, true)}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                valor === movel.id
                  ? 'border-amarelo bg-amarelo/10'
                  : 'border-gray-200 dark:border-gray-600 hover:border-amarelo/50'
              }`}
            >
              <div className="font-semibold text-gray-900 dark:text-white">{movel.nome}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {movel.categoria} • A partir de R${movel.precoMontagemDe} • {movel.tempoMontagemMin}min
              </div>
            </button>
          ))}
        </div>
      )}

      <div className="border-t pt-4">
        <button
          onClick={() => onNext(null, true)}
          className="w-full p-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold text-gray-900 dark:text-white hover:border-amarelo"
        >
          Meu móvel não está na lista
        </button>
      </div>
    </motion.div>
  )
}

const Etapa3Data = ({ onNext, valor }: any) => {
  const [mes, setMes] = useState(new Date())

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const dias = []
  const primeiroDia = getFirstDayOfMonth(mes)
  const diasNoMes = getDaysInMonth(mes)

  for (let i = 0; i < primeiroDia; i++) {
    dias.push(null)
  }
  for (let i = 1; i <= diasNoMes; i++) {
    dias.push(i)
  }

  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Escolha a data</h2>
        <p className="text-gray-600 dark:text-gray-400">Selecione o dia que preferir</p>
      </div>

      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {mes.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Mês anterior"
              disabled={mes.getFullYear() === hoje.getFullYear() && mes.getMonth() === hoje.getMonth()}
              onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() - 1))}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Próximo mês"
              onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() + 1))}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'].map((dia) => (
            <div key={dia} className="text-center font-semibold text-gray-600 dark:text-gray-400 text-sm py-2">
              {dia}
            </div>
          ))}
          {dias.map((dia, idx) => {
            if (dia === null) {
              return <div key={`empty-${idx}`} />
            }

            const data = new Date(mes.getFullYear(), mes.getMonth(), dia)
            const isPassado = data < hoje
            const isDomingo = data.getDay() === 0
            const isSelected = valor === data.toISOString().split('T')[0]

            return (
              <button
                key={dia}
                onClick={() => onNext(data.toISOString().split('T')[0], true)}
                disabled={isPassado}
                aria-label={data.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                aria-pressed={isSelected}
                className={`p-2 rounded text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-amarelo text-black'
                    : isPassado
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'border border-gray-300 dark:border-gray-600 hover:border-amarelo'
                } ${isDomingo && !isPassado ? 'ring-2 ring-yellow-300' : ''}`}
              >
                {dia}
              </button>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}

const Etapa4Horario = ({ data, onNext, valor }: any) => {
  const [horarios, setHorarios] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHorarios = async () => {
      try {
        const res = await fetch(`/api/disponibilidade?data=${data}&duracao=60`)
        const result = await res.json()
        setHorarios(result.slotsDisponiveis || [])
      } catch (error) {
        console.error('Erro ao buscar horários:', error)
      } finally {
        setLoading(false)
      }
    }
    if (data) fetchHorarios()
  }, [data])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Escolha o horário</h2>
        <p className="text-gray-600 dark:text-gray-400">Selecione o melhor horário para você</p>
      </div>

      {loading ? (
        <div className="text-center py-8">Carregando horários...</div>
      ) : horarios.length === 0 ? (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          Nenhum horário disponível neste dia. Escolha outro.
        </div>
      ) : (
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
          {horarios.map((horario) => (
            <button
              key={horario}
              onClick={() => onNext(horario, true)}
              className={`p-3 rounded-lg font-semibold transition-all ${
                valor === horario
                  ? 'bg-amarelo text-black'
                  : 'border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:border-amarelo'
              }`}
            >
              {horario}
            </button>
          ))}
        </div>
      )}
    </motion.div>
  )
}

const Etapa5Dados = ({ onNext, valor }: any) => {
  const {
    register,
    formState: { errors },
    setValue,
    handleSubmit,
  } = useForm({
    resolver: zodResolver(agendamentoCompleteSchema),
    defaultValues: valor,
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Seus dados</h2>
        <p className="text-gray-600 dark:text-gray-400">Precisamos dessas informações para confirmar o agendamento</p>
      </div>

      <form onSubmit={handleSubmit((data) => onNext(data, true))} className="space-y-4">
        <div>
          <label htmlFor="clienteNome" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Nome *</label>
          <input
            id="clienteNome"
            autoComplete="name"
            aria-invalid={!!errors.clienteNome}
            {...register('clienteNome')}
            type="text"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-amarelo dark:bg-gray-800 dark:text-white"
          />
          {errors.clienteNome && <p role="alert" className="text-red-600 text-sm mt-1">{String(errors.clienteNome.message)}</p>}
        </div>

        <div>
          <label htmlFor="clienteTelefone" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Telefone *</label>
          <input
            id="clienteTelefone"
            autoComplete="tel"
            aria-invalid={!!errors.clienteTelefone}
            {...register('clienteTelefone', {
              onChange: (e) => setValue('clienteTelefone', formatarTelefone(e.target.value)),
            })}
            type="tel"
            placeholder="(81) 99999-9999"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-amarelo dark:bg-gray-800 dark:text-white"
          />
          {errors.clienteTelefone && <p role="alert" className="text-red-600 text-sm mt-1">{String(errors.clienteTelefone.message)}</p>}
        </div>

        <div>
          <label htmlFor="clienteEmail" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Email</label>
          <input
            id="clienteEmail"
            autoComplete="email"
            aria-invalid={!!errors.clienteEmail}
            {...register('clienteEmail')}
            type="email"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-amarelo dark:bg-gray-800 dark:text-white"
          />
          {errors.clienteEmail && <p role="alert" className="text-red-600 text-sm mt-1">{String(errors.clienteEmail.message)}</p>}
        </div>

        <div>
          <label htmlFor="clienteCidade" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Cidade *</label>
          <select
            id="clienteCidade"
            aria-invalid={!!errors.clienteCidade}
            {...register('clienteCidade')}
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-amarelo dark:bg-gray-800 dark:text-white"
          >
            <option value="">Selecione...</option>
            <option value="jaboatao">Jaboatão dos Guararapes</option>
            <option value="recife">Recife</option>
            <option value="cabo">Cabo de Santo Agostinho</option>
          </select>
          {errors.clienteCidade && <p role="alert" className="text-red-600 text-sm mt-1">{String(errors.clienteCidade.message)}</p>}
        </div>

        <div>
          <label htmlFor="clienteEndereco" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Endereço *</label>
          <input
            id="clienteEndereco"
            autoComplete="street-address"
            aria-invalid={!!errors.clienteEndereco}
            {...register('clienteEndereco')}
            type="text"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-amarelo dark:bg-gray-800 dark:text-white"
          />
          {errors.clienteEndereco && <p role="alert" className="text-red-600 text-sm mt-1">{String(errors.clienteEndereco.message)}</p>}
        </div>

        <div>
          <label htmlFor="clienteComplemento" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Complemento</label>
          <input
            id="clienteComplemento"
            {...register('clienteComplemento')}
            type="text"
            placeholder="Apto, bloco, etc..."
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-amarelo dark:bg-gray-800 dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="clienteObservacoes" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Observações</label>
          <textarea
            id="clienteObservacoes"
            {...register('clienteObservacoes')}
            placeholder="Algo que devemos saber?"
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-amarelo min-h-24 dark:bg-gray-800 dark:text-white"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-amarelo text-black py-3 rounded-lg font-semibold hover:bg-yellow-400"
        >
          Próximo →
        </button>
      </form>
    </motion.div>
  )
}

const Etapa6Confirmacao = ({ dados, onConfirm, loading }: any) => {
  const formatarData = (data: string) => {
    const d = new Date(data + 'T00:00:00')
    return d.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  }

  const cidadeNomes: any = {
    jaboatao: 'Jaboatão dos Guararapes',
    recife: 'Recife',
    cabo: 'Cabo de Santo Agostinho'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Confirme seu agendamento</h2>
        <p className="text-gray-600 dark:text-gray-400">Verifique os dados antes de confirmar</p>
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg space-y-4">
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Serviço:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{dados.tipoServico}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Data:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{formatarData(dados.dataServico)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Horário:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{dados.horaInicio}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Cidade:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{cidadeNomes[dados.clienteCidade]}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Nome:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{dados.clienteNome}</span>
        </div>
      </div>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3">
        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-yellow-800">
          O valor final será confirmado pelo montador via WhatsApp antes do serviço.
        </p>
      </div>

      <button
        onClick={onConfirm}
        disabled={loading}
        className="w-full bg-amarelo text-black py-3 rounded-lg font-semibold hover:bg-yellow-400 disabled:opacity-50"
      >
        {loading ? 'Confirmando...' : 'Confirmar Agendamento'}
      </button>
    </motion.div>
  )
}

const TelaSuccesso = ({ numeroAgendamento, dados }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-6"
    >
      <div className="flex justify-center">
        <CheckCircle2 className="w-16 h-16 text-green-500" />
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Agendamento recebido!</h1>
        <p className="text-2xl font-semibold text-amarelo">{numeroAgendamento}</p>
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg space-y-3 text-left">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-amarelo" />
          <span>{new Date(dados.dataServico + 'T00:00:00').toLocaleDateString('pt-BR')} às {dados.horaInicio}</span>
        </div>
        <div className="flex items-center gap-3">
          <User className="w-5 h-5 text-amarelo" />
          <span>{dados.clienteNome}</span>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-400">
        Em breve o montador entrará em contato pelo WhatsApp para confirmar o valor e o horário.
      </p>

      <div className="flex gap-3 pt-4">
        <a
          href={getWhatsAppUrl(`Olá! Acabei de fazer o agendamento ${numeroAgendamento} pelo site.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800"
        >
          💬 Avisar pelo WhatsApp
        </a>
        <Link
          href="/"
          className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white py-3 rounded-lg font-semibold hover:bg-gray-300"
        >
          ← Voltar ao início
        </Link>
      </div>
    </motion.div>
  )
}

export default function AgendamentoPage() {
  const [etapa, setEtapa] = useState(1)
  const [loading, setLoading] = useState(false)
  const [numeroAgendamento, setNumeroAgendamento] = useState('')
  const [erro, setErro] = useState('')
  const [formData, setFormData] = useState<any>({
    tipoServico: '',
    movelId: undefined,
    descricaoCustomizada: '',
    dataServico: '',
    horaInicio: '',
    clienteNome: '',
    clienteTelefone: '',
    clienteEmail: '',
    clienteCidade: '',
    clienteEndereco: '',
    clienteComplemento: '',
    clienteObservacoes: '',
  })

  // Cada etapa tem uma altura; sem isso a pessoa pode cair no rodapé
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [etapa])

  const handleEtapa1 = (valor: string) => {
    setFormData({ ...formData, tipoServico: valor })
    setEtapa(2)
  }

  const handleEtapa2 = (valor: any, advance?: boolean) => {
    if (['conserto', 'regulagem', 'instalacao', 'fixacao_tv'].includes(formData.tipoServico)) {
      setFormData({ ...formData, descricaoCustomizada: valor })
    } else {
      setFormData({ ...formData, movelId: valor ?? undefined })
    }
    if (advance) setEtapa(3)
  }

  const handleEtapa3 = (valor: string, advance?: boolean) => {
    setFormData({ ...formData, dataServico: valor })
    if (advance) setEtapa(4)
  }

  const handleEtapa4 = (valor: string, advance?: boolean) => {
    setFormData({ ...formData, horaInicio: valor })
    if (advance) setEtapa(5)
  }

  const handleEtapa5 = (dados: any, advance?: boolean) => {
    setFormData(dados)
    if (advance) setEtapa(6)
  }

  const handleConfirm = async () => {
    setLoading(true)
    setErro('')
    try {
      const res = await fetch('/api/agendamentos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, observacoes: formData.clienteObservacoes || undefined }),
      })

      const result = await res.json()

      if (!res.ok) {
        setErro(result.error || 'Não foi possível confirmar. Tente novamente.')
        setLoading(false)
        return
      }

      setNumeroAgendamento(result.numeroAgendamento)
      setLoading(false)
      setEtapa(7)
    } catch (error) {
      console.error('Erro ao confirmar:', error)
      setErro('Erro de conexão. Tente novamente.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Stepper */}
        {etapa < 7 && (
          <div className="mb-12">
            <div aria-hidden="true" className="flex justify-between mb-4">
              {[1, 2, 3, 4, 5, 6].map((step) => (
                <div
                  key={step}
                  className={`flex-1 h-1 mx-1 rounded-full transition-all ${
                    step <= etapa ? 'bg-amarelo' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <p role="status" className="text-center text-sm text-gray-600 dark:text-gray-400">
              Etapa {etapa} de 6
            </p>
          </div>
        )}

        {etapa > 1 && etapa < 7 && (
          <button
            type="button"
            onClick={() => setEtapa(etapa - 1)}
            disabled={loading}
            className="mb-4 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:underline disabled:opacity-50"
          >
            ← Voltar
          </button>
        )}

        {/* Conteúdo */}
        <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg">
          {etapa === 1 && <Etapa1Servico onNext={handleEtapa1} valor={formData.tipoServico} />}
          {etapa === 2 && (
            <Etapa2Produto
              tipoServico={formData.tipoServico}
              onNext={handleEtapa2}
              valor={formData.movelId || formData.descricaoCustomizada}
            />
          )}
          {etapa === 3 && <Etapa3Data onNext={handleEtapa3} valor={formData.dataServico} />}
          {etapa === 4 && <Etapa4Horario data={formData.dataServico} onNext={handleEtapa4} valor={formData.horaInicio} />}
          {etapa === 5 && <Etapa5Dados onNext={handleEtapa5} valor={formData} />}
          {etapa === 6 && erro && (
            <p role="alert" className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {erro}
            </p>
          )}
          {etapa === 6 && <Etapa6Confirmacao dados={formData} onConfirm={handleConfirm} loading={loading} />}
          {etapa === 7 && <TelaSuccesso numeroAgendamento={numeroAgendamento} dados={formData} />}
        </div>
      </div>
    </div>
  )
}
