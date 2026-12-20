import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { agendamentos } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    const body = await req.json()

    const resultado = await db
      .update(agendamentos)
      .set(body)
      .where(eq(agendamentos.id, id))
      .returning()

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
    const id = parseInt(params.id)

    await db.delete(agendamentos).where(eq(agendamentos.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao deletar agendamento:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
