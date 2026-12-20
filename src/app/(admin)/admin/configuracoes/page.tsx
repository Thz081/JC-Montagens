'use client'

import { useState } from 'react'
import { Save, Settings } from 'lucide-react'

export default function AdminConfiguracoesPage() {
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
        <p className="text-gray-500 text-sm mt-1">Configurações gerais do site</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Company info */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-amarelo" /> Informações da empresa
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome da empresa</label>
              <input type="text" defaultValue="JC Montagem" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" defaultValue="contato@jcmontagemdemoveis.com" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefone 1 (WhatsApp)</label>
              <input type="tel" defaultValue="(81) 98877-0505" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefone 2</label>
              <input type="tel" defaultValue="(81) 98877-0505" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Instagram</label>
              <input type="text" defaultValue="@jcmontagemdemoveis" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
            </div>
          </div>
        </div>

        {/* Working hours */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-bold text-gray-900 mb-4">Horários de atendimento</h2>
          <div className="space-y-3">
            {[
              { label: 'Segunda a Sexta', open: '08:00', close: '18:00' },
              { label: 'Sábado', open: '08:00', close: '14:00' },
              { label: 'Domingo', open: '09:00', close: '12:00' },
            ].map((day) => (
              <div key={day.label} className="flex items-center gap-4">
                <span className="text-sm text-gray-700 w-40">{day.label}</span>
                <input type="time" defaultValue={day.open} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
                <span className="text-gray-400">–</span>
                <input type="time" defaultValue={day.close} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
              </div>
            ))}
          </div>
        </div>

        {/* Password change */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-bold text-gray-900 mb-4">Alterar senha</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Senha atual</label>
              <input type="password" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nova senha</label>
              <input type="password" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar nova senha</label>
              <input type="password" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary">
            <Save className="w-4 h-4" /> Salvar configurações
          </button>
          {saved && (
            <span className="text-green-600 text-sm font-medium">✓ Configurações salvas!</span>
          )}
        </div>
      </form>
    </div>
  )
}
