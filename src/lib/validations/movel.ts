import { z } from 'zod'

export const movelSchema = z.object({
  nome: z.string().min(2).max(200).trim(),
  slug: z.string().min(2).max(220).regex(/^[a-z0-9-]+$/, 'Slug inválido').optional(),
  categoria: z.enum([
    'quarto', 'sala', 'cozinha', 'escritorio', 'banheiro',
    'area_varanda', 'infantil', 'outro'
  ]),
  descricao: z.string().max(1000).optional(),
  marcaFabricante: z.string().max(100).optional(),
  alturaEstimadaCm: z.number().int().positive().optional(),
  larguraEstimadaCm: z.number().int().positive().optional(),
  profundidadeEstimadaCm: z.number().int().positive().optional(),
  tempoMontagemMin: z.number().int().min(15).max(480),
  precoMontagemDe: z.number().positive(),
  precoMontagemAte: z.number().positive().optional(),
  tempoDesmontageemMin: z.number().int().min(15).max(480).optional(),
  precoDesmontageemDe: z.number().positive().optional(),
  precoDesmontageemAte: z.number().positive().optional(),
  ativo: z.boolean().default(true),
  destaque: z.boolean().default(false),
  observacoes: z.string().max(1000).optional(),
  fotoUrl: z.string().url().optional(),
})

export type MovelInput = z.infer<typeof movelSchema>
