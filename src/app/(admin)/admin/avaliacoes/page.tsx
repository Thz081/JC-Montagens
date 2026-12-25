'use client'

import { useState, useEffect } from 'react'
import { Star, Check, X, Trash2, Plus, Upload } from 'lucide-react'
import { motion } from 'framer-motion'

interface Avaliacao {
  id: number
  autorNome: string
  nota: number
  texto: string
  data: string
  fonte: string
  fotoAutorUrl?: string
  aprovada: boolean
  destaque: boolean
}

export default function AdminAvaliacoesPage() {
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>([])
  const [tab, setTab] = useState('todas')
  const [loading, setLoading] = useState(true)
  const [showFormulario, setShowFormulario] = useState(false)
  const [showImportar, setShowImportar] = useState(false)
  const [formData, setFormData] = useState({
    autorNome: '',
    nota: 5,
    texto: '',
    data: new Date().toISOString().split('T')[0],
    fonte: 'site',
    fotoAutorUrl: '',
  })
  const [importJson, setImportJson] = useState('')

  useEffect(() => {
    fetchAvaliacoes()
  }, [])

  const fetchAvaliacoes = async () => {
    try {
      const res = await fetch('/api/avaliacoes')
      const data = await res.json()
      setAvaliacoes(data.data || [])
    } catch (error) {
      console.error('Erro ao buscar avaliações:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddAvaliacao = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/avaliacoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setFormData({
          autorNome: '',
          nota: 5,
          texto: '',
          data: new Date().toISOString().split('T')[0],
          fonte: 'site',
          fotoAutorUrl: '',
        })
        setShowFormulario(false)
        fetchAvaliacoes()
      }
    } catch (error) {
      console.error('Erro ao adicionar avaliação:', error)
    }
  }

  const handleImportarJSON = async () => {
    try {
      const dados = JSON.parse(importJson)
      const res = await fetch('/api/avaliacoes/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avaliacoes: dados }),
      })

      if (res.ok) {
        setImportJson('')
        setShowImportar(false)
        fetchAvaliacoes()
      }
    } catch (error) {
      console.error('Erro ao importar:', error)
      alert('JSON inválido')
    }
  }

  const handleToggleAprovacao = async (id: number, aprovada: boolean) => {
    try {
      await fetch(`/api/avaliacoes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ aprovada: !aprovada }),
      })
      fetchAvaliacoes()
    } catch (error) {
      console.error('Erro ao atualizar:', error)
    }
  }

  const handleToggleDestaque = async (id: number, destaque: boolean) => {
    try {
      await fetch(`/api/avaliacoes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destaque: !destaque }),
      })
      fetchAvaliacoes()
    } catch (error) {
      console.error('Erro ao atualizar:', error)
    }
  }

  const handleDeletar = async (id: number) => {
    if (confirm('Tem certeza?')) {
      try {
        await fetch(`/api/avaliacoes/${id}`, { method: 'DELETE' })
        fetchAvaliacoes()
      } catch (error) {
        console.error('Erro ao deletar:', error)
      }
    }
  }

  const avaliacoesFiltradas = avaliacoes.filter((av) => {
    if (tab === 'pendentes') return !av.aprovada
    if (tab === 'aprovadas') return av.aprovada
    if (tab === 'reprovadas') return !av.aprovada
    return true
  })

  const pendentes = avaliacoes.filter((av) => !av.aprovada).length

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Avaliações</h1>
          <p className="text-gray-600 text-sm mt-1">Modere as avaliações recebidas</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFormulario(!showFormulario)}
            className="flex items-center gap-2 bg-amarelo text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400"
          >
            <Plus className="w-4 h-4" />
            Adicionar
          </button>
          <button
            onClick={() => setShowImportar(!showImportar)}
            className="flex items-center gap-2 bg-gray-200 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300"
          >
            <Upload className="w-4 h-4" />
            Importar JSON
          </button>
          {pendentes > 0 && (
            <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">
              {pendentes} pendentes
            </span>
          )}
        </div>
      </div>

      {/* Formulário */}
      {showFormulario && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-lg border border-gray-200 mb-6"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Adicionar Avaliação</h3>
          <form onSubmit={handleAddAvaliacao} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Nome *</label>
                <input
                  type="text"
                  required
                  value={formData.autorNome}
                  onChange={(e) => setFormData({ ...formData, autorNome: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amarelo"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Nota (1-5) *</label>
                <select
                  value={formData.nota}
                  onChange={(e) => setFormData({ ...formData, nota: parseInt(e.target.value) })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amarelo"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} estrela{n > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Texto</label>
              <textarea
                value={formData.texto}
                onChange={(e) => setFormData({ ...formData, texto: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amarelo min-h-24"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Data</label>
                <input
                  type="date"
                  value={formData.data}
                  onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amarelo"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Fonte</label>
                <select
                  value={formData.fonte}
                  onChange={(e) => setFormData({ ...formData, fonte: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amarelo"
                >
                  <option value="site">Site</option>
                  <option value="google">Google</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">URL da Foto</label>
              <input
                type="url"
                value={formData.fotoAutorUrl}
                onChange={(e) => setFormData({ ...formData, fotoAutorUrl: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amarelo"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-amarelo text-black py-2 rounded-lg font-semibold hover:bg-yellow-400"
              >
                Salvar
              </button>
              <button
                type="button"
                onClick={() => setShowFormulario(false)}
                className="flex-1 bg-gray-200 text-gray-900 py-2 rounded-lg font-semibold hover:bg-gray-300"
              >
                Cancelar
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Importar JSON */}
      {showImportar && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-lg border border-gray-200 mb-6"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Importar Avaliações via JSON</h3>
          <textarea
            value={importJson}
            onChange={(e) => setImportJson(e.target.value)}
            placeholder='[{"autorNome": "Maria", "nota": 5, "texto": "Excelente!", "data": "2026-03-22", "fonte": "google"}]'
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amarelo min-h-32 font-mono text-sm"
          />
          <div className="flex gap-2 mt-4">
            <button
              onClick={handleImportarJSON}
              className="flex-1 bg-amarelo text-black py-2 rounded-lg font-semibold hover:bg-yellow-400"
            >
              Importar
            </button>
            <button
              onClick={() => setShowImportar(false)}
              className="flex-1 bg-gray-200 text-gray-900 py-2 rounded-lg font-semibold hover:bg-gray-300"
            >
              Cancelar
            </button>
          </div>
        </motion.div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        {['todas', 'pendentes', 'aprovadas'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-700'
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Lista */}
      {loading ? (
        <div className="text-center py-8">Carregando...</div>
      ) : avaliacoesFiltradas.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <Star className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="font-semibold text-gray-700 mb-2">Nenhuma avaliação</h3>
          <p className="text-gray-600 text-sm">Nenhuma avaliação encontrada nesta categoria.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {avaliacoesFiltradas.map((av) => (
            <motion.div
              key={av.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-lg border border-gray-200"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{av.autorNome}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < av.nota ? 'fill-amarelo text-amarelo' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-600">{av.data}</span>
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">{av.fonte}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleToggleDestaque(av.id, av.destaque)}
                    className={`p-2 rounded ${av.destaque ? 'bg-amarelo text-black' : 'bg-gray-100 text-gray-600'}`}
                    title="Destaque"
                    aria-label={`Destacar avaliação de ${av.autorNome}`}
                    aria-pressed={av.destaque}
                  >
                    <Star className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleToggleAprovacao(av.id, av.aprovada)}
                    className={`p-2 rounded ${av.aprovada ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}
                    title={av.aprovada ? 'Aprovada' : 'Reprovada'}
                    aria-label={`Aprovar avaliação de ${av.autorNome}`}
                    aria-pressed={av.aprovada}
                  >
                    {av.aprovada ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDeletar(av.id)}
                    aria-label={`Apagar avaliação de ${av.autorNome}`}
                    className="p-2 rounded bg-red-100 text-red-600 hover:bg-red-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {av.texto && <p className="text-gray-700">{av.texto}</p>}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
