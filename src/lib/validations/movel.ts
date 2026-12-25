import { z } from 'zod'
import { categoriaMovelEnum } from '@/lib/db/schema'
import {
  enderecoDaPagina, faixaValida, fotoOpcional, inteiro, inteiroOpcional,
  texto, textoOpcional, valor, valorOpcional,
} from './campos'

const erroFaixa = 'Use um valor igual ou maior que o preço inicial'

export const movelSchema = z
  .object({
    nome: texto(200),
    slug: enderecoDaPagina,
    categoria: z.enum(categoriaMovelEnum.enumValues, 'Escolha uma categoria'),
    descricao: textoOpcional(1000),
    marcaFabricante: textoOpcional(100),
    alturaEstimadaCm: inteiroOpcional,
    larguraEstimadaCm: inteiroOpcional,
    profundidadeEstimadaCm: inteiroOpcional,
    tempoMontagemMin: inteiro,
    precoMontagemDe: valor,
    precoMontagemAte: valorOpcional,
    tempoDesmontageemMin: inteiroOpcional,
    precoDesmontageemDe: valorOpcional,
    precoDesmontageemAte: valorOpcional,
    ativo: z.boolean().default(true),
    destaque: z.boolean().default(false),
    observacoes: textoOpcional(1000),
    fotoUrl: fotoOpcional,
  })
  .refine((m) => faixaValida(m.precoMontagemDe, m.precoMontagemAte), {
    path: ['precoMontagemAte'],
    error: erroFaixa,
  })
  .refine((m) => faixaValida(m.precoDesmontageemDe, m.precoDesmontageemAte), {
    path: ['precoDesmontageemAte'],
    error: erroFaixa,
  })
