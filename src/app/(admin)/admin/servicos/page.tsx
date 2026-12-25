'use client'

import { useState } from 'react'
import { Plus, Search, Wrench } from 'lucide-react'
import AcoesDoItem, { Etiqueta } from '@/components/admin/AcoesDoItem'
import Aviso from '@/components/admin/Aviso'
import Campo, { Marcacao } from '@/components/admin/Campo'
import FormularioEmJanela from '@/components/admin/FormularioEmJanela'
import { useCadastro } from '@/components/admin/useCadastro'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import type { servicos } from '@/lib/db/schema'
import { formatCurrency } from '@/lib/utils'

const TIPOS: Record<string, string> = {
  montagem: 'Montagem',
  desmontagem: 'Desmontagem',
  montagem_desmontagem: 'Montagem e desmontagem',
  conserto: 'Conserto',
  regulagem: 'Regulagem',
  instalacao: 'Instalação',
  outro: 'Outro',
}

const vazio = {
  nome: '', slug: '', descricao: '', descricaoLonga: '', tipo: 'montagem', tempoEstimadoMin: '',
  precoDe: '', precoAte: '', palavrasChave: '', inclDeslocamento: false, ativo: true, destaque: false,
}

const colunas = ['Serviço', 'Tipo', 'Preço', 'Tempo', 'Situação', 'Destaque']
const cabecalho = 'px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider'

export default function AdminServicosPage() {
  const cadastro = useCadastro<typeof servicos.$inferSelect>('/api/admin/servicos', vazio)
  const { campo, marcacao } = cadastro
  const [busca, setBusca] = useState('')

  if (cadastro.carregando) return <LoadingSpinner />

  const visiveis = cadastro.itens.filter((s) => s.nome.toLowerCase().includes(busca.toLowerCase()))

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Serviços</h1>
          <p className="text-gray-500 text-sm mt-1">Serviços oferecidos pela empresa</p>
        </div>
        <button
          onClick={() => cadastro.abrir()}
          className="flex items-center gap-2 bg-amarelo text-black font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" /> Novo serviço
        </button>
      </div>

      <Aviso texto={cadastro.aviso} />

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="search"
          aria-label="Buscar serviço pelo nome"
          placeholder="Buscar serviço..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="w-full border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-amarelo"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        {visiveis.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Wrench className="w-12 h-12 mx-auto mb-3 opacity-40" />
            <p>{cadastro.itens.length === 0 ? 'Nenhum serviço cadastrado' : 'Nenhum serviço com esse nome'}</p>
          </div>
        ) : (
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {colunas.map((coluna) => (
                  <th key={coluna} className={cabecalho}>{coluna}</th>
                ))}
                <th className={`${cabecalho} text-right`}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {visiveis.map((servico) => (
                <tr key={servico.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{servico.nome}</td>
                  <td className="px-4 py-3">{TIPOS[servico.tipo]}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {servico.precoDe ? formatCurrency(servico.precoDe) : 'A combinar'}
                    {servico.precoAte && ` a ${formatCurrency(servico.precoAte)}`}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {servico.tempoEstimadoMin ? `${servico.tempoEstimadoMin} min` : 'Sem estimativa'}
                  </td>
                  <td className="px-4 py-3"><Etiqueta ligada={servico.ativo} sim="Ativo" nao="Inativo" /></td>
                  <td className="px-4 py-3">
                    <Etiqueta ligada={servico.destaque} sim="Sim" nao="Não" cor="bg-yellow-100 text-yellow-800" />
                  </td>
                  <td className="px-4 py-3">
                    <AcoesDoItem
                      nome={servico.nome}
                      ativo={servico.ativo}
                      aoEditar={() => cadastro.abrir(servico)}
                      aoAlternar={() => cadastro.alternarAtivo(servico)}
                      aoApagar={() => cadastro.apagar(servico)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {cadastro.aberto && (
        <FormularioEmJanela titulo={cadastro.aberto === 'novo' ? 'Novo serviço' : 'Editar serviço'} {...cadastro.janela}>
          <Campo largo rotulo="Nome do serviço" obrigatorio exemplo="Ex.: Conserto de gaveta" {...campo('nome')} />
          <Campo rotulo="Endereço da página" obrigatorio dica="Preenchido sozinho a partir do nome" {...campo('slug')} />
          <Campo rotulo="Tipo" obrigatorio opcoes={TIPOS} {...campo('tipo')} />
          <Campo rotulo="A partir de (R$)" tipo="preco" exemplo="80,00" {...campo('precoDe')} />
          <Campo rotulo="Até (R$)" tipo="preco" exemplo="150,00" {...campo('precoAte')} />
          <Campo largo rotulo="Tempo estimado (min)" tipo="numero" {...campo('tempoEstimadoMin')} />
          <Campo largo rotulo="Descrição curta" linhas={2} {...campo('descricao')} />
          <Campo largo rotulo="Descrição completa" linhas={4} {...campo('descricaoLonga')} />
          <Campo largo rotulo="Palavras-chave" dica="Separadas por vírgula" {...campo('palavrasChave')} />
          <div className="sm:col-span-2 flex flex-wrap gap-4">
            <Marcacao rotulo="Inclui deslocamento" {...marcacao('inclDeslocamento')} />
            <Marcacao rotulo="Ativo" {...marcacao('ativo')} />
            <Marcacao rotulo="Destaque" {...marcacao('destaque')} />
          </div>
        </FormularioEmJanela>
      )}
    </div>
  )
}
