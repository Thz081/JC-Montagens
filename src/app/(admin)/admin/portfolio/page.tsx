'use client'

import { useCallback, useEffect, useState } from 'react'
import { Image as ImageIcon, Plus, Trash2 } from 'lucide-react'
import { CATEGORIAS, EMPRESA } from '@/lib/constants'
import type { Trabalho } from '@/lib/portfolio'

const campo = 'mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo'
const vazio = { titulo: '', categoria: 'quarto', clienteCidade: EMPRESA.cidades[0], fotoDestaque: '', dataServico: '', descricao: '' }

export default function AdminPortfolioPage() {
  const [trabalhos, setTrabalhos] = useState<Trabalho[]>([])
  const [carregando, setCarregando] = useState(true)
  const [mostrarForm, setMostrarForm] = useState(false)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')
  const [form, setForm] = useState(vazio)

  const carregar = useCallback(async () => {
    try {
      const res = await fetch('/api/portfolio')
      if (!res.ok) throw new Error()
      setTrabalhos((await res.json()).data)
    } catch {
      setErro('Não foi possível carregar o portfólio.')
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    carregar()
  }, [carregar])

  const salvar = async (e: React.FormEvent) => {
    e.preventDefault()
    setSalvando(true)
    setErro('')
    try {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, dataServico: form.dataServico || undefined }),
      })
      if (!res.ok) {
        setErro((await res.json().catch(() => null))?.error || 'Não foi possível salvar.')
        return
      }
      setForm(vazio)
      setMostrarForm(false)
      await carregar()
    } catch {
      setErro('Erro de conexão. Tente novamente.')
    } finally {
      setSalvando(false)
    }
  }

  const excluir = async (trabalho: Trabalho) => {
    if (!confirm(`Excluir "${trabalho.titulo}" do portfólio?`)) return
    setErro('')
    const res = await fetch(`/api/admin/portfolio/${trabalho.id}`, { method: 'DELETE' }).catch(() => null)
    if (!res?.ok) setErro('Não foi possível excluir.')
    await carregar()
  }

  const mudar = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Portfólio</h1>
          <p className="text-gray-500 text-sm mt-1">Fotos dos trabalhos exibidas no site</p>
        </div>
        <button
          onClick={() => setMostrarForm(!mostrarForm)}
          aria-expanded={mostrarForm}
          className="flex items-center gap-2 bg-amarelo text-preto font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" /> Adicionar trabalho
        </button>
      </div>

      {erro && (
        <p role="alert" className="mb-6 bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
          {erro}
        </p>
      )}

      {mostrarForm && (
        <form onSubmit={salvar} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-900">
          <label className="text-sm font-medium text-gray-700">
            Título
            <input name="titulo" required minLength={2} maxLength={200} value={form.titulo} onChange={mudar} className={campo} />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Endereço da foto (https)
            <input name="fotoDestaque" type="url" required value={form.fotoDestaque} onChange={mudar} className={campo} />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Categoria
            <select name="categoria" value={form.categoria} onChange={mudar} className={campo}>
              {Object.entries(CATEGORIAS).map(([valor, nome]) => (
                <option key={valor} value={valor}>{nome}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-gray-700">
            Cidade
            <select name="clienteCidade" value={form.clienteCidade} onChange={mudar} className={campo}>
              {EMPRESA.cidades.map((cidade) => (
                <option key={cidade}>{cidade}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-gray-700">
            Data do serviço (opcional)
            <input name="dataServico" type="date" value={form.dataServico} onChange={mudar} className={campo} />
          </label>
          <label className="text-sm font-medium text-gray-700 md:col-span-2">
            Descrição (opcional)
            <textarea name="descricao" rows={3} maxLength={1000} value={form.descricao} onChange={mudar} className={campo} />
          </label>
          <button type="submit" disabled={salvando} className="btn-primary justify-center disabled:opacity-50">
            {salvando ? 'Salvando...' : 'Salvar'}
          </button>
        </form>
      )}

      {carregando ? (
        <p className="text-gray-500 text-sm">Carregando...</p>
      ) : trabalhos.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <ImageIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h2 className="font-semibold text-gray-700 mb-2">Nenhum trabalho cadastrado</h2>
          <p className="text-gray-500 text-sm">Adicione fotos reais dos serviços para mostrar o portfólio no site.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {trabalhos.map((trabalho) => (
            <li key={trabalho.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <img src={trabalho.fotoDestaque ?? ''} alt="" className="w-full aspect-square object-cover bg-gray-100" />
              <div className="p-3 flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{trabalho.titulo}</p>
                  <p className="text-gray-500 text-xs">{trabalho.clienteCidade}</p>
                </div>
                <button onClick={() => excluir(trabalho)} aria-label={`Excluir ${trabalho.titulo}`} className="p-1 text-gray-500 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
