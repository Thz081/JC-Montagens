import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { agendamentos } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'

const updateSchema = z.object({
  status: z.enum(['pendente', 'confirmado', 'em_andamento', 'concluido', 'cancelado']).optional(),
  valorCombinado: z.number().positive().optional(),
  observacoes: z.string().max(1000).optional(),
})

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  try {
    const body = await req.json()
    const data = updateSchema.parse(body)
    const id = parseInt(params.id)

    await db.update(agendamentos)
      .set({
        ...data,
        valorCombinado: data.valorCombinado?.toString(),
        atualizadoEm: new Date(),
      })
      .where(eq(agendamentos.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  try {
    const id = parseInt(params.id)
    await db.delete(agendamentos).where(eq(agendamentos.id, id))
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
