'use client'

import { useState, useEffect } from 'react'
import { Plus, Search, Package, Edit, Trash2, ToggleLeft, ToggleRight, X } from 'lucide-react'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

const categoriaLabels: Record<string, string> = {
  quarto: 'Quarto',
  sala: 'Sala',
  cozinha: 'Cozinha',
  escritorio: 'Escritório',
  banheiro: 'Banheiro',
  area_varanda: 'Área/Varanda',
  infantil: 'Infantil',
  outro: 'Outro',
}

interface Movel {
  id: number
  nome: string
  slug: string
  categoria: string
  descricao: string | null
  marcaFabricante: string | null
  alturaEstimadaCm: number | null
  larguraEstimadaCm: number | null
  profundidadeEstimadaCm: number | null
  tempoMontagemMin: number
  precoMontagemDe: string
  precoMontagemAte: string | null
  tempoDesmontageemMin: number | null
  precoDesmontageemDe: string | null
  precoDesmontageemAte: string | null
  ativo: boolean
  destaque: boolean
  observacoes: string | null
  fotoUrl: string | null
}

export default function AdminMoveisPage() {
  const [moveis, setMoveis] = useState<Movel[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterCategoria, setFilterCategoria] = useState('todos')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    nome: '',
    slug: '',
    categoria: 'quarto' as const,
    descricao: '',
    marcaFabricante: '',
    alturaEstimadaCm: '',
    larguraEstimadaCm: '',
    profundidadeEstimadaCm: '',
    tempoMontagemMin: '',
    precoMontagemDe: '',
    precoMontagemAte: '',
    tempoDesmontageemMin: '',
    precoDesmontageemDe: '',
    precoDesmontageemAte: '',
    ativo: true,
    destaque: false,
    observacoes: '',
    fotoUrl: '',
  })

  useEffect(() => {
    loadMoveis()
  }, [])

  const loadMoveis = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/admin/moveis')
      if (res.ok) {
        const { data } = await res.json()
        setMoveis(data)
      }
    } catch (error) {
      console.error('Erro ao carregar móveis:', error)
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

  const handleOpenForm = (movel?: Movel) => {
    if (movel) {
      setEditingId(movel.id)
      setFormData({
        nome: movel.nome,
        slug: movel.slug,
        categoria: movel.categoria as any,
        descricao: movel.descricao || '',
        marcaFabricante: movel.marcaFabricante || '',
        alturaEstimadaCm: movel.alturaEstimadaCm?.toString() || '',
        larguraEstimadaCm: movel.larguraEstimadaCm?.toString() || '',
        profundidadeEstimadaCm: movel.profundidadeEstimadaCm?.toString() || '',
        tempoMontagemMin: movel.tempoMontagemMin.toString(),
        precoMontagemDe: movel.precoMontagemDe,
        precoMontagemAte: movel.precoMontagemAte || '',
        tempoDesmontageemMin: movel.tempoDesmontageemMin?.toString() || '',
        precoDesmontageemDe: movel.precoDesmontageemDe || '',
        precoDesmontageemAte: movel.precoDesmontageemAte || '',
        ativo: movel.ativo,
        destaque: movel.destaque,
        observacoes: movel.observacoes || '',
        fotoUrl: movel.fotoUrl || '',
      })
    } else {
      setEditingId(null)
      setFormData({
        nome: '',
        slug: '',
        categoria: 'quarto',
        descricao: '',
        marcaFabricante: '',
        alturaEstimadaCm: '',
        larguraEstimadaCm: '',
        profundidadeEstimadaCm: '',
        tempoMontagemMin: '',
        precoMontagemDe: '',
        precoMontagemAte: '',
        tempoDesmontageemMin: '',
        precoDesmontageemDe: '',
        precoDesmontageemAte: '',
        ativo: true,
        destaque: false,
        observacoes: '',
        fotoUrl: '',
      })
    }
    setShowForm(true)
  }

  const handleSave = async () => {
    if (!formData.nome || !formData.slug || !formData.tempoMontagemMin || !formData.precoMontagemDe) {
      alert('Nome, Slug, Tempo de Montagem e Preço de Montagem são obrigatórios')
      return
    }

    try {
      const url = editingId ? `/api/admin/moveis/${editingId}` : '/api/admin/moveis'
      const method = editingId ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          tempoMontagemMin: parseInt(formData.tempoMontagemMin),
          alturaEstimadaCm: formData.alturaEstimadaCm ? parseInt(formData.alturaEstimadaCm) : null,
          larguraEstimadaCm: formData.larguraEstimadaCm ? parseInt(formData.larguraEstimadaCm) : null,
          profundidadeEstimadaCm: formData.profundidadeEstimadaCm ? parseInt(formData.profundidadeEstimadaCm) : null,
          tempoDesmontageemMin: formData.tempoDesmontageemMin ? parseInt(formData.tempoDesmontageemMin) : null,
        }),
      })

      if (res.ok) {
        setShowForm(false)
        await loadMoveis()
      } else {
        const error = await res.json()
        alert(`Erro: ${error.error}`)
      }
    } catch (error) {
      console.error('Erro ao salvar:', error)
      alert('Erro ao salvar móvel')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja deletar este móvel?')) return

    try {
      const res = await fetch(`/api/admin/moveis/${id}`, { method: 'DELETE' })
      if (res.ok) {
        await loadMoveis()
      }
    } catch (error) {
      console.error('Erro ao deletar:', error)
      alert('Erro ao deletar móvel')
    }
  }

  const handleToggleAtivo = async (id: number, ativo: boolean) => {
    try {
      const res = await fetch(`/api/admin/moveis/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ativo: !ativo }),
      })
      if (res.ok) {
        await loadMoveis()
      }
    } catch (error) {
      console.error('Erro ao atualizar:', error)
    }
  }

  const filteredMoveis = moveis.filter((m) => {
    const matchSearch = m.nome.toLowerCase().includes(search.toLowerCase())
    const matchCategoria = filterCategoria === 'todos' || m.categoria === filterCategoria
    return matchSearch && matchCategoria
  })

  if (loading) return <LoadingSpinner />

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Catálogo de Móveis</h1>
          <p className="text-gray-500 text-sm mt-1">Gerencie o catálogo de móveis e preços</p>
        </div>
        <button
          onClick={() => handleOpenForm()}
          className="flex items-center gap-2 bg-amarelo text-black font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" /> Novo móvel
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar móvel..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
            />
          </div>
          <select
            value={filterCategoria}
            onChange={(e) => setFilterCategoria(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
          >
            <option value="todos">Todas as categorias</option>
            {Object.entries(categoriaLabels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Móvel</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Categoria</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Preço montagem</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tempo</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Destaque</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredMoveis.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-gray-400">
                    <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>Nenhum móvel cadastrado</p>
                    <button
                      onClick={() => handleOpenForm()}
                      className="mt-3 text-amarelo text-sm font-medium hover:underline"
                    >
                      Cadastrar primeiro móvel
                    </button>
                  </td>
                </tr>
              ) : (
                filteredMoveis.map((movel) => (
                  <tr key={movel.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="text-left px-4 py-3 text-sm font-medium text-gray-900">{movel.nome}</td>
                    <td className="text-left px-4 py-3 text-sm text-gray-600">{categoriaLabels[movel.categoria]}</td>
                    <td className="text-left px-4 py-3 text-sm text-gray-600">
                      R$ {movel.precoMontagemDe}
                      {movel.precoMontagemAte && ` - R$ ${movel.precoMontagemAte}`}
                    </td>
                    <td className="text-left px-4 py-3 text-sm text-gray-600">{movel.tempoMontagemMin}min</td>
                    <td className="text-left px-4 py-3">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          movel.ativo ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {movel.ativo ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td className="text-left px-4 py-3">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          movel.destaque ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {movel.destaque ? 'Sim' : 'Não'}
                      </span>
                    </td>
                    <td className="text-right px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenForm(movel)}
                          className="text-blue-600 hover:text-blue-700"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleAtivo(movel.id, movel.ativo)}
                          className="text-gray-400 hover:text-amarelo transition-colors"
                          title={movel.ativo ? 'Desativar' : 'Ativar'}
                        >
                          {movel.ativo ? (
                            <ToggleRight className="w-4 h-4 text-green-500" />
                          ) : (
                            <ToggleLeft className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={() => handleDelete(movel.id)}
                          className="text-red-600 hover:text-red-700"
                          title="Deletar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-200 bg-white">
              <h2 className="text-xl font-bold text-gray-900">
                {editingId ? 'Editar Móvel' : 'Novo Móvel'}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome do móvel *</label>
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
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                    placeholder="Ex: Guarda-roupa 6 portas"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoria *</label>
                  <select
                    value={formData.categoria}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value as any })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                  >
                    {Object.entries(categoriaLabels).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Marca/Fabricante</label>
                  <input
                    type="text"
                    value={formData.marcaFabricante}
                    onChange={(e) => setFormData({ ...formData, marcaFabricante: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                    placeholder="Ex: Tok&Stok"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Altura (cm)</label>
                  <input
                    type="number"
                    value={formData.alturaEstimadaCm}
                    onChange={(e) => setFormData({ ...formData, alturaEstimadaCm: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Largura (cm)</label>
                  <input
                    type="number"
                    value={formData.larguraEstimadaCm}
                    onChange={(e) => setFormData({ ...formData, larguraEstimadaCm: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Profundidade (cm)</label>
                  <input
                    type="number"
                    value={formData.profundidadeEstimadaCm}
                    onChange={(e) => setFormData({ ...formData, profundidadeEstimadaCm: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tempo montagem (min) *</label>
                  <input
                    type="number"
                    value={formData.tempoMontagemMin}
                    onChange={(e) => setFormData({ ...formData, tempoMontagemMin: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                    placeholder="90"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preço montagem (de) R$ *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.precoMontagemDe}
                    onChange={(e) => setFormData({ ...formData, precoMontagemDe: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                    placeholder="50.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preço montagem (até) R$</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.precoMontagemAte}
                    onChange={(e) => setFormData({ ...formData, precoMontagemAte: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                    placeholder="150.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tempo desmontagem (min)</label>
                  <input
                    type="number"
                    value={formData.tempoDesmontageemMin}
                    onChange={(e) => setFormData({ ...formData, tempoDesmontageemMin: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preço desmontagem (de) R$</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.precoDesmontageemDe}
                    onChange={(e) => setFormData({ ...formData, precoDesmontageemDe: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                    placeholder="30.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preço desmontagem (até) R$</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.precoDesmontageemAte}
                    onChange={(e) => setFormData({ ...formData, precoDesmontageemAte: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                  <textarea
                    rows={3}
                    value={formData.descricao}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo resize-none"
                    placeholder="Descrição do móvel..."
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
                  <textarea
                    rows={2}
                    value={formData.observacoes}
                    onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo resize-none"
                    placeholder="Observações adicionais..."
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">URL da Foto</label>
                  <input
                    type="text"
                    value={formData.fotoUrl}
                    onChange={(e) => setFormData({ ...formData, fotoUrl: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                    placeholder="https://..."
                  />
                </div>
                <div className="sm:col-span-2 flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.ativo}
                      onChange={(e) => setFormData({ ...formData, ativo: e.target.checked })}
                      className="w-4 h-4 accent-amarelo"
                    />
                    <span className="text-sm text-gray-700">Ativo</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.destaque}
                      onChange={(e) => setFormData({ ...formData, destaque: e.target.checked })}
                      className="w-4 h-4 accent-amarelo"
                    />
                    <span className="text-sm text-gray-700">Destaque</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-amarelo text-black font-medium py-2 rounded-lg hover:bg-yellow-400 transition-colors"
                >
                  Salvar móvel
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 border border-gray-300 text-gray-700 font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
