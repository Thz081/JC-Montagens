import { z } from 'zod'

// Os formulários do painel mandam texto. Campo vazio, null e ausente viram null.
const limpar = (valor: unknown) => {
  if (valor === undefined || valor === null) return null
  if (typeof valor !== 'string') return valor
  return valor.trim() || null
}

/** Aceita "80", "80.50", "80,50", "1.200" e "1.200,50". */
const paraNumero = (valor: unknown) => {
  const texto = limpar(valor)
  if (typeof texto !== 'string') return texto
  const comMilhar = texto.includes(',') || /^\d{1,3}(\.\d{3})+$/.test(texto)
  return Number(comMilhar ? texto.replace(/\./g, '').replace(',', '.') : texto)
}

const mensagem = (falta: string, errado = falta) => ({
  error: ({ input }: { input?: unknown }) => (input === null ? falta : errado),
})

const numero = z.number(mensagem('Preencha este campo', 'Digite um número'))
const minutosOuCm = numero
  .int('Use um número inteiro')
  .positive('Use um número maior que zero')
  .max(9999, 'Use no máximo 9999')
const preco = numero.min(0, 'O preço não pode ser negativo').max(99999999, 'Valor muito alto')

export const inteiro = z.preprocess(paraNumero, minutosOuCm)
export const inteiroOpcional = z.preprocess(paraNumero, minutosOuCm.nullable())
export const valor = z.preprocess(paraNumero, preco).transform((v) => v.toFixed(2))
export const valorOpcional = z
  .preprocess(paraNumero, preco.nullable())
  .transform((v) => v?.toFixed(2) ?? null)

export const texto = (max: number) =>
  z.preprocess(
    limpar,
    z
      .string(mensagem('Preencha este campo', 'Texto inválido'))
      .min(2, 'Use pelo menos 2 letras')
      .max(max, `Use no máximo ${max} letras`)
  )
export const textoOpcional = (max: number) =>
  z.preprocess(limpar, z.string('Texto inválido').max(max, `Use no máximo ${max} letras`).nullable())

export const enderecoDaPagina = z.preprocess(
  limpar,
  z
    .string(mensagem('Preencha este campo', 'Endereço inválido'))
    .max(220, 'Use no máximo 220 letras')
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use letras minúsculas sem acento, números e hífens')
)

export const fotoOpcional = z.preprocess(
  limpar,
  z
    .url({ protocol: /^https$/, error: 'Use um endereço de imagem que comece com https://' })
    .max(2000, 'Endereço muito longo')
    .nullable()
)

/** Primeira mensagem de cada campo, para mostrar ao lado dele. */
export function errosPorCampo(erro: z.ZodError): Record<string, string> {
  const campos: Record<string, string> = {}
  for (const item of erro.issues) campos[String(item.path[0] ?? '')] ??= item.message
  return campos
}

/** O preço "até" não pode ser menor que o preço "de". */
export function faixaValida(de: string | null, ate: string | null) {
  return de === null || ate === null || Number(ate) >= Number(de)
}
