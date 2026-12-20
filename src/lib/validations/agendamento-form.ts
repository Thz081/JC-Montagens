import { z } from 'zod'

// Validação para cada etapa do formulário de agendamento

export const etapa1Schema = z.object({
  tipoServico: z.enum([
    'montagem',
    'desmontagem',
    'montagem_desmontagem',
    'conserto',
    'regulagem',
    'instalacao',
    'fixacao_tv'
  ] as const).refine(
    (val) => val,
    { message: 'Selecione um serviço válido' }
  )
})

export const etapa2MovelSchema = z.object({
  movelId: z.number().optional(),
  descricaoCustomizada: z.string().optional()
}).refine(
  (data) => data.movelId || data.descricaoCustomizada,
  {
    message: 'Selecione um móvel ou descreva o seu',
    path: ['movelId']
  }
)

export const etapa2ServicoSchema = z.object({
  descricao: z.string()
    .min(10, 'Descreva o serviço com pelo menos 10 caracteres')
    .max(500, 'Máximo 500 caracteres')
})

export const etapa3Schema = z.object({
  dataServico: z.string()
    .refine((date) => {
      const d = new Date(date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return d >= today
    }, 'Data não pode ser no passado')
})

export const etapa4Schema = z.object({
  horaInicio: z.string()
    .regex(/^\d{2}:\d{2}$/, 'Formato: HH:MM')
})

export const etapa5Schema = z.object({
  clienteNome: z.string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(100, 'Máximo 100 caracteres'),
  clienteTelefone: z.string()
    .regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'Formato: (81) 99999-9999'),
  clienteEmail: z.string()
    .email('Email inválido')
    .optional()
    .or(z.literal('')),
  clienteCidade: z.enum(['jaboatao', 'recife', 'cabo'] as const).refine(
    (val) => val,
    { message: 'Selecione uma cidade' }
  ),
  clienteEndereco: z.string()
    .min(10, 'Endereço incompleto')
    .max(200, 'Máximo 200 caracteres'),
  clienteComplemento: z.string()
    .max(100, 'Máximo 100 caracteres')
    .optional(),
  clienteObservacoes: z.string()
    .max(500, 'Máximo 500 caracteres')
    .optional()
})

export const agendamentoCompleteSchema = z.object({
  // Etapa 1
  tipoServico: z.enum([
    'montagem',
    'desmontagem',
    'montagem_desmontagem',
    'conserto',
    'regulagem',
    'instalacao',
    'fixacao_tv'
  ] as const),
  // Etapa 2
  movelId: z.number().optional(),
  descricaoCustomizada: z.string().optional(),
  // Etapa 3
  dataServico: z.string(),
  // Etapa 4
  horaInicio: z.string(),
  // Etapa 5
  clienteNome: z.string(),
  clienteTelefone: z.string(),
  clienteEmail: z.string().optional(),
  clienteCidade: z.enum(['jaboatao', 'recife', 'cabo'] as const),
  clienteEndereco: z.string(),
  clienteComplemento: z.string().optional(),
  clienteObservacoes: z.string().optional()
})

export type Etapa1Input = z.infer<typeof etapa1Schema>
export type Etapa2MovelInput = z.infer<typeof etapa2MovelSchema>
export type Etapa2ServicoInput = z.infer<typeof etapa2ServicoSchema>
export type Etapa3Input = z.infer<typeof etapa3Schema>
export type Etapa4Input = z.infer<typeof etapa4Schema>
export type Etapa5Input = z.infer<typeof etapa5Schema>
export type AgendamentoCompleteInput = z.infer<typeof agendamentoCompleteSchema>
