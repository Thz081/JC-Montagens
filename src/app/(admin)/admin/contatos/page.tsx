'use client'

import { useCallback, useEffect, useState } from 'react'
import { Mail, MailOpen, MessageCircle, MessageSquare } from 'lucide-react'
import Aviso from '@/components/admin/Aviso'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { getWhatsAppUrl } from '@/lib/constants'
import type { contatos } from '@/lib/db/schema'
import { pedir } from '@/lib/painel'
import { numeroWhatsApp } from '@/lib/utils'

type Contato = typeof contatos.$inferSelect

const quando = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Recife' })
const acao = 'inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors'

export default function AdminContatosPage() {
  const [lista, setLista] = useState<Contato[] | null>(null)
  const [aviso, setAviso] = useState('')

  const carregar = useCallback(async () => {
    const resposta = await pedir<Contato[]>('/api/contato')
    if (resposta.ok) setLista(resposta.data ?? [])
    else setAviso(resposta.error ?? '')
  }, [])

  useEffect(() => {
    carregar()
  }, [carregar])

  const marcar = async (contato: Contato, lido: boolean) => {
    const resposta = await pedir<Contato>(`/api/admin/contatos/${contato.id}`, 'PATCH', { lido })
    setAviso(resposta.error ?? '')
    if (resposta.ok) setLista((atual) => atual?.map((c) => (c.id === contato.id ? { ...c, lido } : c)) ?? null)
  }

  if (!lista && !aviso) return <LoadingSpinner />

  const novas = lista?.filter((c) => !c.lido).length ?? 0

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Contatos</h1>
        <p className="text-gray-500 text-sm mt-1">
          Mensagens do formulário do site
          {novas > 0 && ` · ${novas} ${novas === 1 ? 'nova' : 'novas'}`}
        </p>
      </div>

      <Aviso texto={aviso} />

      {lista?.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h2 className="font-semibold text-gray-700 mb-2">Nenhuma mensagem recebida</h2>
          <p className="text-gray-500 text-sm">As mensagens do formulário de contato aparecem aqui.</p>
        </div>
      )}

      <ul className="space-y-4">
        {lista?.map((contato) => (
          <li
            key={contato.id}
            className={`bg-white rounded-xl shadow-sm border p-5 ${contato.lido ? 'border-gray-100' : 'border-amarelo'}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="font-semibold text-gray-900 break-words min-w-0">
                {contato.nome}
                {!contato.lido && (
                  <span className="ml-2 text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-800 font-medium">Nova</span>
                )}
              </h2>
              {contato.criadoEm && (
                <time dateTime={String(contato.criadoEm)} className="text-xs text-gray-500">
                  {quando.format(new Date(contato.criadoEm))}
                </time>
              )}
            </div>
            <p className="text-sm text-gray-600 break-words">
              {[contato.telefone, contato.email].filter(Boolean).join(' · ')}
            </p>
            <p className="mt-3 text-sm text-gray-800 whitespace-pre-line break-words">
              {contato.mensagem || 'Sem mensagem escrita.'}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={getWhatsAppUrl(`Olá, ${contato.nome}! Aqui é da JC Montagem.`, numeroWhatsApp(contato.telefone))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => !contato.lido && marcar(contato, true)}
                className={`${acao} bg-green-700 text-white hover:bg-green-800`}
              >
                <MessageCircle className="w-4 h-4" /> Responder no WhatsApp
              </a>
              <button
                onClick={() => marcar(contato, !contato.lido)}
                className={`${acao} border border-gray-300 text-gray-700 hover:bg-gray-50`}
              >
                {contato.lido ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                {contato.lido ? 'Marcar como nova' : 'Marcar como lida'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
