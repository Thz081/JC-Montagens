import { z } from 'zod'

const telefoneRegex = /^\(?\d{2}\)?\s?\d{4,5}[-\s]?\d{4}$/

export const agendamentoSchema = z.object({
  clienteNome: z.string().min(2).max(150).trim(),
  clienteTelefone: z.string().regex(telefoneRegex, 'Telefone inválido').max(20),
  clienteEmail: z.string().email().max(150).optional().or(z.literal('')),
  clienteCidade: z.enum(['Jaboatão dos Guararapes', 'Recife', 'Cabo de Santo Agostinho']),
  clienteEndereco: z.string().max(500).optional(),
  movelId: z.number().int().positive().optional(),
  servicoId: z.number().int().positive().optional(),
  tipoServico: z.enum([
    'montagem', 'desmontagem', 'montagem_desmontagem',
    'conserto', 'regulagem', 'instalacao', 'outro'
  ]),
  descricaoCustomizada: z.string().max(500).optional(),
  dataServico: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida'),
  horaInicio: z.string().regex(/^\d{2}:\d{2}$/, 'Hora inválida'),
  duracaoMin: z.number().int().min(30).max(480),
  valorCombinado: z.number().positive().optional(),
  observacoes: z.string().max(1000).optional(),
})

export type AgendamentoInput = z.infer<typeof agendamentoSchema>
