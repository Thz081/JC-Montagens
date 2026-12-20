'use client'

import { useState } from 'react'
import { Plus, Search, Image as ImageIcon, Trash2, Edit } from 'lucide-react'

export default function AdminPortfolioPage() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Portfólio</h1>
          <p className="text-gray-500 text-sm mt-1">Gerencie as fotos do portfólio</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-amarelo text-preto font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" /> Adicionar foto
        </button>
      </div>

      {/* Empty state */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
        <ImageIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <h3 className="font-semibold text-gray-700 mb-2">Nenhuma foto no portfólio</h3>
        <p className="text-gray-500 text-sm mb-4">Adicione fotos dos seus trabalhos para exibir no site.</p>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary"
        >
          Adicionar primeira foto
        </button>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Adicionar ao Portfólio</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Título *</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" placeholder="Ex: Guarda-roupa montado" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoria *</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo">
                  {['Quarto', 'Sala', 'Cozinha', 'Escritório', 'Banheiro', 'Infantil', 'Outro'].map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cidade *</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo">
                  {['Jaboatão dos Guararapes', 'Recife', 'Cabo de Santo Agostinho'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Foto *</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-amarelo transition-colors cursor-pointer">
                  <ImageIcon className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-500">Clique para selecionar ou arraste a foto aqui</p>
                  <p className="text-xs text-gray-400 mt-1">JPG, PNG até 5MB</p>
                  <input type="file" accept="image/*" className="hidden" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo resize-none" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1 justify-center">Salvar</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1 justify-center">Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
