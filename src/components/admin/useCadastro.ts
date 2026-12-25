'use client'

import { useCallback, useEffect, useState } from 'react'
import { pedir } from '@/lib/painel'
import { slugify } from '@/lib/utils'

interface Item {
  id: number
  nome: string
  slug: string
  ativo: boolean | null
}

type Formulario = Record<string, string | boolean> & { nome: string; slug: string }

/** Lista, formulário e ações iguais em móveis e serviços. */
export function useCadastro<T extends Item>(rota: string, vazio: Formulario) {
  const [itens, setItens] = useState<T[]>([])
  const [carregando, setCarregando] = useState(true)
  const [aviso, setAviso] = useState('')
  const [aberto, setAberto] = useState<'novo' | T | null>(null)
  const [form, setForm] = useState(vazio)
  const [erro, setErro] = useState('')
  const [campos, setCampos] = useState<Record<string, string>>({})
  const [salvando, setSalvando] = useState(false)

  const carregar = useCallback(async () => {
    const resposta = await pedir<T[]>(rota)
    if (resposta.ok) setItens(resposta.data ?? [])
    else setAviso(resposta.error ?? '')
    setCarregando(false)
  }, [rota])

  useEffect(() => {
    carregar()
  }, [carregar])

  const abrir = (item?: T) => {
    const valores = Object.keys(vazio).map((nome) => {
      const atual = item?.[nome as keyof T]
      return [nome, typeof vazio[nome] === 'boolean' ? Boolean(atual ?? vazio[nome]) : String(atual ?? '')]
    })
    setForm(item ? Object.fromEntries(valores) : vazio)
    setErro('')
    setCampos({})
    setAberto(item ?? 'novo')
  }

  const mudar = (nome: string, valor: string | boolean) =>
    setForm((atual) => {
      const novo = { ...atual, [nome]: valor }
      // O endereço acompanha o nome só em item novo, para não quebrar links antigos.
      const automatico = aberto === 'novo' && atual.slug === slugify(atual.nome)
      if (nome === 'nome' && automatico) novo.slug = slugify(novo.nome)
      return novo
    })

  const campo = (nome: string) => ({
    valor: String(form[nome]),
    erro: campos[nome],
    aoMudar: (valor: string) => mudar(nome, valor),
  })
  const marcacao = (nome: string) => ({
    valor: Boolean(form[nome]),
    aoMudar: (valor: boolean) => mudar(nome, valor),
  })

  const salvar = async () => {
    setSalvando(true)
    const resposta =
      aberto === 'novo' || !aberto
        ? await pedir(rota, 'POST', form)
        : await pedir(`${rota}/${aberto.id}`, 'PUT', form)
    if (resposta.ok) {
      await carregar()
      setAberto(null)
    }
    setErro(resposta.error ?? '')
    setCampos(resposta.campos ?? {})
    setSalvando(false)
  }

  const alternarAtivo = async (item: T) => {
    const resposta = await pedir(`${rota}/${item.id}`, 'PATCH', { ativo: !item.ativo })
    setAviso(resposta.error ?? '')
    await carregar()
  }

  const apagar = async (item: T) => {
    if (!confirm(`Apagar "${item.nome}"? Não dá para desfazer.`)) return
    const resposta = await pedir(`${rota}/${item.id}`, 'DELETE')
    if (resposta.emUso && item.ativo && confirm(`${resposta.error}\n\nQuer desativar?`)) return alternarAtivo(item)
    setAviso(resposta.error ?? '')
    await carregar()
  }

  return {
    itens, carregando, aviso, abrir, alternarAtivo, apagar,
    campo, marcacao,
    janela: { erro, salvando, aoSalvar: salvar, aoFechar: () => setAberto(null) },
    aberto,
  }
}
