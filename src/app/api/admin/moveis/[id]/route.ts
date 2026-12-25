import { NextRequest, NextResponse } from 'next/server'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { db } from '@/lib/db'
import { moveis } from '@/lib/db/schema'
import { exigirAdmin, lerId } from '@/lib/api-auth'
import { naoEncontrado, respostaDeErro } from '@/lib/api-erros'
import { movelSchema } from '@/lib/validations/movel'

type Contexto = { params: Promise<{ id: string }> }

const marcacoesSchema = z.object({ ativo: z.boolean(), destaque: z.boolean() }).partial()

async function atualizar(contexto: Contexto, dados: Partial<typeof moveis.$inferInsert>) {
  const id = lerId((await contexto.params).id)
  if (!id) return naoEncontrado()

  const [atualizado] = await db
    .update(moveis)
    .set({ ...dados, atualizadoEm: new Date() })
    .where(eq(moveis.id, id))
    .returning()
  return atualizado ? NextResponse.json({ data: atualizado }) : naoEncontrado()
}

export async function PUT(req: NextRequest, contexto: Contexto) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    return await atualizar(contexto, movelSchema.parse(await req.json()))
  } catch (erro) {
    return respostaDeErro(erro)
  }
}

export async function PATCH(req: NextRequest, contexto: Contexto) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    return await atualizar(contexto, marcacoesSchema.parse(await req.json()))
  } catch (erro) {
    return respostaDeErro(erro)
  }
}

export async function DELETE(_req: NextRequest, { params }: Contexto) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const id = lerId((await params).id)
    if (!id) return naoEncontrado()

    const [apagado] = await db.delete(moveis).where(eq(moveis.id, id)).returning({ id: moveis.id })
    return apagado ? NextResponse.json({ success: true }) : naoEncontrado()
  } catch (erro) {
    return respostaDeErro(erro, 'Este móvel tem agendamentos e não pode ser apagado.')
  }
}
