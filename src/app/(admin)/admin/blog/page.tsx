'use client'

import { useState } from 'react'
import { Plus, FileText, Edit, Trash2, Eye, Info } from 'lucide-react'

export default function AdminBlogPage() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div>
      {/* Banner informativo */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6 flex gap-3">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-2">
            📈 Como o blog ajuda no Google
          </h3>
          <ul className="text-blue-700 dark:text-blue-400 text-sm space-y-1">
            <li>• Cada artigo publicado eh indexado automaticamente pelo Google via sitemap.xml</li>
            <li>• Use palavras-chave locais: montador de moveis Jaboatao, montagem cozinha Recife</li>
            <li>• Para aparecer no Google Meu Negocio: publique o artigo acesse business.google.com Adicionar postagem cole o link</li>
            <li>• Publique 2 artigos por mes, nos dias 1 e 15</li>
            <li>• Sugestoes de temas: 5 erros na montagem de guarda-roupas, Como montar cozinha planejada em Recife</li>
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Blog</h1>
          <p className="text-gray-500 text-sm mt-1">Gerencie os artigos do blog</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-amarelo text-preto font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" /> Novo artigo
        </button>
      </div>

      {/* Empty state */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
        <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <h3 className="font-semibold text-gray-700 mb-2">Nenhum artigo publicado</h3>
        <p className="text-gray-500 text-sm mb-4">Crie artigos para o blog e melhore o SEO do seu site.</p>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          Criar primeiro artigo
        </button>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Novo Artigo</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Título *</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug (URL)</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" placeholder="como-montar-guarda-roupa" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Resumo *</label>
                <textarea rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Conteúdo *</label>
                <textarea rows={8} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo resize-none font-mono" placeholder="Escreva o conteúdo em Markdown..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Palavras-chave (SEO)</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo" placeholder="montagem móveis, guarda-roupa..." />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="publicado" className="w-4 h-4 accent-amarelo" />
                <label htmlFor="publicado" className="text-sm text-gray-700">Publicar imediatamente</label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1 justify-center">Salvar artigo</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1 justify-center">Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
