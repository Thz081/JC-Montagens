import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { agendamentos } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { exigirAdmin, lerId } from '@/lib/api-auth'

const atualizacaoSchema = z.strictObject({
  status: z.enum(['pendente', 'confirmado', 'em_andamento', 'concluido', 'cancelado']),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const id = lerId(params.id)
    if (!id) return NextResponse.json({ error: 'Agendamento inválido' }, { status: 400 })

    const body = atualizacaoSchema.safeParse(await req.json())
    if (!body.success) {
      return NextResponse.json({ error: 'Status inválido' }, { status: 400 })
    }

    const resultado = await db
      .update(agendamentos)
      .set({ ...body.data, atualizadoEm: new Date() })
      .where(eq(agendamentos.id, id))
      .returning()

    if (!resultado[0]) {
      return NextResponse.json({ error: 'Agendamento não encontrado' }, { status: 404 })
    }

    return NextResponse.json({ data: resultado[0] })
  } catch (error) {
    console.error('Erro ao atualizar agendamento:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const id = lerId(params.id)
    if (!id) return NextResponse.json({ error: 'Agendamento inválido' }, { status: 400 })

    await db.delete(agendamentos).where(eq(agendamentos.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao deletar agendamento:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
