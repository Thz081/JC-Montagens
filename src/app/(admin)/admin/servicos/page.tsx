'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight, Search, X } from 'lucide-react'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

interface Servico {
  id: number
  nome: string
  slug: string
  descricao: string | null
  descricaoLonga: string | null
  tipo: string
  tempoEstimadoMin: number | null
  precoDe: string | null
  precoAte: string | null
  inclDeslocamento: boolean
  ativo: boolean
  destaque: boolean
  iconUrl: string | null
  palavrasChave: string | null
}

export default function AdminServicosPage() {
  const [servicos, setServicos] = useState<Servico[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    nome: '',
    slug: '',
    descricao: '',
    descricaoLonga: '',
    tipo: 'montagem' as const,
    tempoEstimadoMin: '',
    precoDe: '',
    precoAte: '',
    inclDeslocamento: false,
    ativo: true,
    destaque: false,
    iconUrl: '',
    palavrasChave: '',
  })

  useEffect(() => {
    loadServicos()
  }, [])

  const loadServicos = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/admin/servicos')
      if (res.ok) {
        const { data } = await res.json()
        setServicos(data)
      }
    } catch (error) {
      console.error('Erro ao carregar serviços:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateSlug = (nome: string) => {
    return nome
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
  }

  const handleOpenModal = (servico?: Servico) => {
    if (servico) {
      setEditingId(servico.id)
      setFormData({
        nome: servico.nome,
        slug: servico.slug,
        descricao: servico.descricao || '',
        descricaoLonga: servico.descricaoLonga || '',
        tipo: servico.tipo as any,
        tempoEstimadoMin: servico.tempoEstimadoMin?.toString() || '',
        precoDe: servico.precoDe || '',
        precoAte: servico.precoAte || '',
        inclDeslocamento: servico.inclDeslocamento,
        ativo: servico.ativo,
        destaque: servico.destaque,
        iconUrl: servico.iconUrl || '',
        palavrasChave: servico.palavrasChave || '',
      })
    } else {
      setEditingId(null)
      setFormData({
        nome: '',
        slug: '',
        descricao: '',
        descricaoLonga: '',
        tipo: 'montagem',
        tempoEstimadoMin: '',
        precoDe: '',
        precoAte: '',
        inclDeslocamento: false,
        ativo: true,
        destaque: false,
        iconUrl: '',
        palavrasChave: '',
      })
    }
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!formData.nome || !formData.slug) {
      alert('Nome e Slug são obrigatórios')
      return
    }

    try {
      const url = editingId ? `/api/admin/servicos/${editingId}` : '/api/admin/servicos'
      const method = editingId ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          tempoEstimadoMin: formData.tempoEstimadoMin ? parseInt(formData.tempoEstimadoMin) : null,
        }),
      })

      if (res.ok) {
        setShowModal(false)
        await loadServicos()
      } else {
        const error = await res.json()
        alert(`Erro: ${error.error}`)
      }
    } catch (error) {
      console.error('Erro ao salvar:', error)
      alert('Erro ao salvar serviço')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja deletar este serviço?')) return

    try {
      const res = await fetch(`/api/admin/servicos/${id}`, { method: 'DELETE' })
      if (res.ok) {
        await loadServicos()
      }
    } catch (error) {
      console.error('Erro ao deletar:', error)
      alert('Erro ao deletar serviço')
    }
  }

  const handleToggleAtivo = async (id: number, ativo: boolean) => {
    try {
      const res = await fetch(`/api/admin/servicos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ativo: !ativo }),
      })
      if (res.ok) {
        await loadServicos()
      }
    } catch (error) {
      console.error('Erro ao atualizar:', error)
    }
  }

  const filteredServicos = servicos.filter((s) =>
    s.nome.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <LoadingSpinner />

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Serviços</h1>
          <p className="text-gray-500 text-sm mt-1">Gerencie os serviços oferecidos</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-amarelo text-black px-4 py-2 rounded-lg font-medium hover:bg-amarelo/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Novo Serviço
        </button>
      </div>

      <div className="mb-4 flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Nome</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Tipo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Preço De</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Tempo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Destaque</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredServicos.map((servico) => (
              <tr key={servico.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{servico.nome}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{servico.tipo}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {servico.precoDe ? `R$ ${servico.precoDe}` : '-'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {servico.tempoEstimadoMin ? `${servico.tempoEstimadoMin}min` : '-'}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      servico.ativo ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {servico.ativo ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      servico.destaque ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {servico.destaque ? 'Sim' : 'Não'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenModal(servico)}
                      className="text-blue-600 hover:text-blue-700"
                      title="Editar"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleToggleAtivo(servico.id, servico.ativo)}
                      className="text-gray-400 hover:text-amarelo transition-colors"
                      title={servico.ativo ? 'Desativar' : 'Ativar'}
                    >
                      {servico.ativo ? (
                        <ToggleRight className="w-4 h-4 text-green-500" />
                      ) : (
                        <ToggleLeft className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(servico.id)}
                      className="text-red-600 hover:text-red-700"
                      title="Deletar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-200 bg-white">
              <h2 className="text-xl font-bold text-gray-900">
                {editingId ? 'Editar Serviço' : 'Novo Serviço'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
                  <input
                    type="text"
                    value={formData.nome}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        nome: e.target.value,
                        slug: generateSlug(e.target.value),
                      })
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
                  rows={2}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição Longa (SEO)</label>
                <textarea
                  value={formData.descricaoLonga}
                  onChange={(e) => setFormData({ ...formData, descricaoLonga: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tipo *</label>
                  <select
                    value={formData.tipo}
                    onChange={(e) => setFormData({ ...formData, tipo: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
                  >
                    <option value="montagem">Montagem</option>
                    <option value="desmontagem">Desmontagem</option>
                    <option value="montagem_desmontagem">Montagem + Desmontagem</option>
                    <option value="conserto">Conserto</option>
                    <option value="regulagem">Regulagem</option>
                    <option value="instalacao">Instalação</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tempo Estimado (min)</label>
                  <input
                    type="number"
                    value={formData.tempoEstimadoMin}
                    onChange={(e) => setFormData({ ...formData, tempoEstimadoMin: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preço De (R$)</label>
                  <input
                    type="text"
                    value={formData.precoDe}
                    onChange={(e) => setFormData({ ...formData, precoDe: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preço Até (R$)</label>
                  <input
                    type="text"
                    value={formData.precoAte}
                    onChange={(e) => setFormData({ ...formData, precoAte: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Palavras-chave (SEO)</label>
                <input
                  type="text"
                  value={formData.palavrasChave}
                  onChange={(e) => setFormData({ ...formData, palavrasChave: e.target.value })}
                  placeholder="Separadas por vírgula"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
                />
              </div>

              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.inclDeslocamento}
                    onChange={(e) => setFormData({ ...formData, inclDeslocamento: e.target.checked })}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm text-gray-700">Inclui Deslocamento?</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.ativo}
                    onChange={(e) => setFormData({ ...formData, ativo: e.target.checked })}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm text-gray-700">Ativo</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.destaque}
                    onChange={(e) => setFormData({ ...formData, destaque: e.target.checked })}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm text-gray-700">Destaque</span>
                </label>
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2 bg-amarelo text-black rounded-lg font-medium hover:bg-amarelo/90"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
