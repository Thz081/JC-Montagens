import { z } from 'zod'

const telefoneRegex = /^\(?\d{2}\)?\s?\d{4,5}[-\s]?\d{4}$/

export const contatoSchema = z.object({
  nome: z
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(150, 'Nome muito longo')
    .trim(),
  telefone: z
    .string()
    .regex(telefoneRegex, 'Telefone inválido. Use o formato (81) 99999-9999')
    .max(20),
  email: z
    .string()
    .email('Email inválido')
    .max(150)
    .optional()
    .or(z.literal('')),
  mensagem: z
    .string()
    .min(10, 'Mensagem deve ter pelo menos 10 caracteres')
    .max(1000, 'Mensagem muito longa')
    .trim()
    .optional(),
})

export type ContatoInput = z.infer<typeof contatoSchema>
