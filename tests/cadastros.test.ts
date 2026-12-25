import { describe, expect, it } from 'vitest'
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
