import { describe, expect, it } from 'vitest'
import { configuracoesSchema } from '@/lib/validations/configuracoes'
import { errosPorCampo } from '@/lib/validations/campos'
import { movelSchema } from '@/lib/validations/movel'
import { servicoSchema } from '@/lib/validations/servico'

const movel = {
  nome: 'Cômoda com gavetões',
  slug: 'comoda-com-gavetoes',
  categoria: 'quarto',
  tempoMontagemMin: '90',
  precoMontagemDe: '80',
}
const vazios = {
  descricao: '', marcaFabricante: '', alturaEstimadaCm: '', larguraEstimadaCm: null, profundidadeEstimadaCm: '',
  precoMontagemAte: '', tempoDesmontageemMin: '', precoDesmontageemDe: '', precoDesmontageemAte: '',
  observacoes: ' ', fotoUrl: '',
}
const errosDoMovel = (dados: object) => {
  const resultado = movelSchema.safeParse({ ...movel, ...dados })
  return resultado.success ? {} : errosPorCampo(resultado.error)
}

describe('cadastro de móveis', () => {
  it('salva só com os campos obrigatórios e guarda os vazios como null', () => {
    const dados = movelSchema.parse({ ...movel, ...vazios })
    expect(dados).toMatchObject({ tempoMontagemMin: 90, precoMontagemDe: '80.00' })
    for (const campo of Object.keys(vazios)) expect(dados).toHaveProperty(campo, null)
  })

  it.each([
    ['80,50', '80.50'],
    ['80.5', '80.50'],
    ['1.200', '1200.00'],
    ['1.200,50', '1200.50'],
  ])('entende o preço %s', (digitado, guardado) => {
    expect(movelSchema.parse({ ...movel, precoMontagemDe: digitado }).precoMontagemDe).toBe(guardado)
  })

  it('explica cada erro em português no campo certo', () => {
    expect(
      errosDoMovel({ nome: '', slug: 'Cômoda', tempoMontagemMin: '', precoMontagemDe: 'abc', alturaEstimadaCm: '-3', fotoUrl: 'foto.jpg' })
    ).toEqual({
      nome: 'Preencha este campo',
      slug: 'Use letras minúsculas sem acento, números e hífens',
      tempoMontagemMin: 'Preencha este campo',
      precoMontagemDe: 'Digite um número',
      alturaEstimadaCm: 'Use um número maior que zero',
      fotoUrl: 'Use um endereço de imagem que comece com https://',
    })
  })

  it('recusa faixa de preço invertida', () => {
    expect(errosDoMovel({ precoMontagemAte: '50' })).toHaveProperty('precoMontagemAte')
  })
})

describe('cadastro de serviços', () => {
  it('salva sem tempo e sem preço', () => {
    expect(servicoSchema.parse({ nome: 'Conserto', slug: 'conserto', tipo: 'conserto', tempoEstimadoMin: '', precoDe: '' }))
      .toMatchObject({ tempoEstimadoMin: null, precoDe: null, precoAte: null })
  })
})

describe('configurações', () => {
  it('grava só as chaves enviadas', () => {
    expect(configuracoesSchema.parse({ montador_thiago_foto_url: 'https://exemplo.com/foto.jpg' }))
      .toEqual({ montador_thiago_foto_url: 'https://exemplo.com/foto.jpg' })
    expect(configuracoesSchema.parse({ montador_thiago_foto_url: '' })).toEqual({ montador_thiago_foto_url: null })
  })

  it.each([{ chave: 'x', valor: 'y' }, { montador_thiago_foto_url: 'javascript:alert(1)' }])(
    'recusa chave desconhecida e endereço inválido: %o',
    (dados) => expect(configuracoesSchema.safeParse(dados).success).toBe(false)
  )
})
