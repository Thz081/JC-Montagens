'use client'

import { useState, useEffect } from 'react'
import { Save, AlertCircle } from 'lucide-react'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

interface ConfigData {
  sobre_titulo: string
  sobre_texto: string
  sobre_missao: string
  sobre_visao: string
  sobre_valores: string
  sobre_anos_experiencia: string
  sobre_clientes_atendidos: string
  sobre_foto_equipe_url: string
}

export default function AdminSobrePage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [formData, setFormData] = useState<ConfigData>({
    sobre_titulo: '',
    sobre_texto: '',
    sobre_missao: '',
    sobre_visao: '',
    sobre_valores: '',
    sobre_anos_experiencia: '',
    sobre_clientes_atendidos: '',
    sobre_foto_equipe_url: '',
  })

  useEffect(() => {
    loadConfiguracoes()
  }, [])

  const loadConfiguracoes = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/admin/configuracoes')
      if (res.ok) {
        const { data } = await res.json()
        const config: any = {}
        data.forEach((item: any) => {
          config[item.chave] = item.valor || ''
        })
        setFormData({
          sobre_titulo: config.sobre_titulo || 'Sobre a JC Montagem',
          sobre_texto: config.sobre_texto || '',
          sobre_missao: config.sobre_missao || '',
          sobre_visao: config.sobre_visao || '',
          sobre_valores: config.sobre_valores || '',
          sobre_anos_experiencia: config.sobre_anos_experiencia || '15',
          sobre_clientes_atendidos: config.sobre_clientes_atendidos || '500',
          sobre_foto_equipe_url: config.sobre_foto_equipe_url || '',
        })
      }
    } catch (error) {
      console.error('Erro ao carregar configurações:', error)
      setMessage({ type: 'error', text: 'Erro ao carregar configurações' })
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      const res = await fetch('/api/admin/configuracoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setMessage({ type: 'success', text: 'Configurações salvas com sucesso!' })
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: 'Erro ao salvar configurações' })
      }
    } catch (error) {
      console.error('Erro ao salvar:', error)
      setMessage({ type: 'error', text: 'Erro ao salvar configurações' })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Sobre a Empresa</h1>
        <p className="text-gray-600 text-sm mt-1">Edite as informações da seção "Sobre" do site</p>
      </div>

      {message && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{message.text}</p>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
        {/* Título */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Título da Seção</label>
          <input
            type="text"
            value={formData.sobre_titulo}
            onChange={(e) => setFormData({ ...formData, sobre_titulo: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
            placeholder="Ex: Sobre a JC Montagem"
          />
        </div>

        {/* Texto Principal */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Texto Principal</label>
          <textarea
            value={formData.sobre_texto}
            onChange={(e) => setFormData({ ...formData, sobre_texto: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
            rows={4}
            placeholder="Conte a história da sua empresa..."
          />
        </div>

        {/* Missão */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Missão</label>
          <textarea
            value={formData.sobre_missao}
            onChange={(e) => setFormData({ ...formData, sobre_missao: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
            rows={3}
            placeholder="Qual é a missão da sua empresa?"
          />
        </div>

        {/* Visão */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Visão</label>
          <textarea
            value={formData.sobre_visao}
            onChange={(e) => setFormData({ ...formData, sobre_visao: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
            rows={3}
            placeholder="Qual é a visão da sua empresa?"
          />
        </div>

        {/* Valores */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Valores</label>
          <textarea
            value={formData.sobre_valores}
            onChange={(e) => setFormData({ ...formData, sobre_valores: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
            rows={3}
            placeholder="Quais são os valores da sua empresa?"
          />
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Anos de Experiência</label>
            <input
              type="number"
              value={formData.sobre_anos_experiencia}
              onChange={(e) => setFormData({ ...formData, sobre_anos_experiencia: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
              placeholder="15"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Número de Clientes Atendidos</label>
            <input
              type="number"
              value={formData.sobre_clientes_atendidos}
              onChange={(e) => setFormData({ ...formData, sobre_clientes_atendidos: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
              placeholder="500"
            />
          </div>
        </div>

        {/* Foto da Equipe */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">URL da Foto da Equipe</label>
          <input
            type="text"
            value={formData.sobre_foto_equipe_url}
            onChange={(e) => setFormData({ ...formData, sobre_foto_equipe_url: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amarelo"
            placeholder="https://..."
          />
          {formData.sobre_foto_equipe_url && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600 mb-2">Prévia:</p>
              <img
                src={formData.sobre_foto_equipe_url}
                alt="Foto da equipe"
                className="w-full h-48 object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23e5e7eb" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" font-family="sans-serif" font-size="16" fill="%239ca3af" text-anchor="middle" dy=".3em"%3EImagem não encontrada%3C/text%3E%3C/svg%3E'
                }}
              />
            </div>
          )}
        </div>

        {/* Botão Salvar */}
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-amarelo text-black px-6 py-2 rounded-lg font-medium hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Salvando...' : 'Salvar Alterações'}
          </button>
        </div>
      </div>
    </div>
  )
}
