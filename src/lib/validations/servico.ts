import { z } from 'zod'
import { tipoServicoEnum } from '@/lib/db/schema'
import { enderecoDaPagina, faixaValida, inteiroOpcional, texto, textoOpcional, valorOpcional } from './campos'

export const servicoSchema = z
  .object({
    nome: texto(200),
    slug: enderecoDaPagina,
    descricao: textoOpcional(1000),
    descricaoLonga: textoOpcional(5000),
    tipo: z.enum(tipoServicoEnum.enumValues, 'Escolha um tipo'),
    tempoEstimadoMin: inteiroOpcional,
    precoDe: valorOpcional,
    precoAte: valorOpcional,
    inclDeslocamento: z.boolean().default(false),
    ativo: z.boolean().default(true),
    destaque: z.boolean().default(false),
    palavrasChave: textoOpcional(500),
  })
  .refine((s) => faixaValida(s.precoDe, s.precoAte), {
    path: ['precoAte'],
    error: 'Use um valor igual ou maior que o preço inicial',
  })
