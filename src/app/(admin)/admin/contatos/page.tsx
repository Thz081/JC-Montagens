'use client'

import { MessageSquare, Phone, Mail } from 'lucide-react'

export default function AdminContatosPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Contatos</h1>
        <p className="text-gray-500 text-sm mt-1">Mensagens recebidas pelo formulário de contato</p>
      </div>

      {/* Empty state */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
        <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <h3 className="font-semibold text-gray-700 mb-2">Nenhuma mensagem recebida</h3>
        <p className="text-gray-500 text-sm">As mensagens do formulário de contato aparecerão aqui.</p>
      </div>
    </div>
  )
}
