import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errosPorCampo } from '@/lib/validations/campos'

const VALOR_REPETIDO = '23505'
const REGISTRO_EM_USO = '23503'

function codigoDoBanco(erro: unknown): string | undefined {
  const { code, cause } = (erro ?? {}) as { code?: string; cause?: unknown }
  return code ?? (cause ? codigoDoBanco(cause) : undefined)
}

/** Traduz o erro para uma resposta que o painel consegue mostrar. */
export function respostaDeErro(erro: unknown, emUso = 'Este item está em uso.') {
  if (erro instanceof z.ZodError) {
    return NextResponse.json({ error: 'Confira os campos marcados.', campos: errosPorCampo(erro) }, { status: 400 })
  }
  if (erro instanceof SyntaxError) {
    return NextResponse.json({ error: 'Dados inválidos.' }, { status: 400 })
  }

  const codigo = codigoDoBanco(erro)
  if (codigo === VALOR_REPETIDO) {
    return NextResponse.json(
      { error: 'Confira os campos marcados.', campos: { slug: 'Já existe um item com este endereço' } },
      { status: 409 }
    )
  }
  if (codigo === REGISTRO_EM_USO) {
    return NextResponse.json({ error: emUso, emUso: true }, { status: 409 })
  }

  console.error('Erro na API do painel:', erro)
  return NextResponse.json({ error: 'Erro interno. Tente novamente.' }, { status: 500 })
}

export const naoEncontrado = () => NextResponse.json({ error: 'Este item não existe mais.' }, { status: 404 })
