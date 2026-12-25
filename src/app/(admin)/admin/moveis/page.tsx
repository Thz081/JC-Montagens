'use client'

import { useState } from 'react'
import { Package, Plus, Search } from 'lucide-react'
import AcoesDoItem, { Etiqueta } from '@/components/admin/AcoesDoItem'
import Aviso from '@/components/admin/Aviso'
import Campo, { Marcacao } from '@/components/admin/Campo'
import FormularioEmJanela from '@/components/admin/FormularioEmJanela'
import { useCadastro } from '@/components/admin/useCadastro'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { CATEGORIAS } from '@/lib/constants'
import type { moveis } from '@/lib/db/schema'
import { formatCurrency } from '@/lib/utils'

const vazio = {
  nome: '', slug: '', categoria: 'quarto', descricao: '', marcaFabricante: '',
  alturaEstimadaCm: '', larguraEstimadaCm: '', profundidadeEstimadaCm: '',
  tempoMontagemMin: '', precoMontagemDe: '', precoMontagemAte: '',
  tempoDesmontageemMin: '', precoDesmontageemDe: '', precoDesmontageemAte: '',
  observacoes: '', fotoUrl: '', ativo: true, destaque: false,
}

const colunas = ['Móvel', 'Categoria', 'Montagem', 'Tempo', 'Situação', 'Destaque']
const cabecalho = 'px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider'

export default function AdminMoveisPage() {
  const cadastro = useCadastro<typeof moveis.$inferSelect>('/api/admin/moveis', vazio)
  const { campo, marcacao } = cadastro
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('')

  if (cadastro.carregando) return <LoadingSpinner />

  const visiveis = cadastro.itens.filter(
    (m) => m.nome.toLowerCase().includes(busca.toLowerCase()) && (!categoria || m.categoria === categoria)
  )

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Móveis</h1>
          <p className="text-gray-600 text-sm mt-1">Preços e tempos usados no agendamento</p>
        </div>
        <button
          onClick={() => cadastro.abrir()}
          className="flex items-center gap-2 bg-amarelo text-black font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" /> Novo móvel
        </button>
      </div>

      <Aviso texto={cadastro.aviso} />

      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="search"
            aria-label="Buscar móvel pelo nome"
            placeholder="Buscar móvel..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amarelo"
          />
        </div>
        <select
          aria-label="Filtrar por categoria"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amarelo"
        >
          <option value="">Todas as categorias</option>
          {Object.entries(CATEGORIAS).map(([valor, nome]) => (
            <option key={valor} value={valor}>{nome}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        {visiveis.length === 0 ? (
          <div className="text-center py-12 text-gray-600">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-40" />
            <p>{cadastro.itens.length === 0 ? 'Nenhum móvel cadastrado' : 'Nenhum móvel com esse filtro'}</p>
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
              {visiveis.map((movel) => (
                <tr key={movel.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{movel.nome}</td>
                  <td className="px-4 py-3">{CATEGORIAS[movel.categoria]}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {formatCurrency(movel.precoMontagemDe)}
                    {movel.precoMontagemAte && ` a ${formatCurrency(movel.precoMontagemAte)}`}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{movel.tempoMontagemMin} min</td>
                  <td className="px-4 py-3"><Etiqueta ligada={movel.ativo} sim="Ativo" nao="Inativo" /></td>
                  <td className="px-4 py-3">
                    <Etiqueta ligada={movel.destaque} sim="Sim" nao="Não" cor="bg-yellow-100 text-yellow-800" />
                  </td>
                  <td className="px-4 py-3">
                    <AcoesDoItem
                      nome={movel.nome}
                      ativo={movel.ativo}
                      aoEditar={() => cadastro.abrir(movel)}
                      aoAlternar={() => cadastro.alternarAtivo(movel)}
                      aoApagar={() => cadastro.apagar(movel)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {cadastro.aberto && (
        <FormularioEmJanela titulo={cadastro.aberto === 'novo' ? 'Novo móvel' : 'Editar móvel'} {...cadastro.janela}>
          <Campo largo rotulo="Nome do móvel" obrigatorio exemplo="Ex.: Guarda-roupa 6 portas" {...campo('nome')} />
          <Campo rotulo="Endereço da página" obrigatorio dica="Preenchido sozinho a partir do nome" {...campo('slug')} />
          <Campo rotulo="Categoria" obrigatorio opcoes={CATEGORIAS} {...campo('categoria')} />
          <Campo rotulo="Tempo de montagem (min)" obrigatorio tipo="numero" exemplo="90" {...campo('tempoMontagemMin')} />
          <Campo rotulo="Marca ou fabricante" {...campo('marcaFabricante')} />
          <Campo rotulo="Montagem a partir de (R$)" obrigatorio tipo="preco" exemplo="80,00" {...campo('precoMontagemDe')} />
          <Campo rotulo="Montagem até (R$)" tipo="preco" exemplo="150,00" {...campo('precoMontagemAte')} />
          <Campo largo rotulo="Tempo de desmontagem (min)" tipo="numero" {...campo('tempoDesmontageemMin')} />
          <Campo rotulo="Desmontagem a partir de (R$)" tipo="preco" {...campo('precoDesmontageemDe')} />
          <Campo rotulo="Desmontagem até (R$)" tipo="preco" {...campo('precoDesmontageemAte')} />
          <Campo rotulo="Altura (cm)" tipo="numero" {...campo('alturaEstimadaCm')} />
          <Campo rotulo="Largura (cm)" tipo="numero" {...campo('larguraEstimadaCm')} />
          <Campo largo rotulo="Profundidade (cm)" tipo="numero" {...campo('profundidadeEstimadaCm')} />
          <Campo largo rotulo="Descrição" linhas={3} {...campo('descricao')} />
          <Campo largo rotulo="Observações" linhas={2} {...campo('observacoes')} />
          <Campo largo rotulo="Endereço da foto" tipo="url" exemplo="https://..." {...campo('fotoUrl')} />
          <div className="sm:col-span-2 flex flex-wrap gap-4">
            <Marcacao rotulo="Ativo" {...marcacao('ativo')} />
            <Marcacao rotulo="Destaque" {...marcacao('destaque')} />
          </div>
        </FormularioEmJanela>
      )}
    </div>
  )
}
