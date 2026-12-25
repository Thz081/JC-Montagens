import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { avaliacoes } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { exigirAdmin, lerId } from '@/lib/api-auth'

const atualizacaoSchema = z
  .strictObject({ aprovada: z.boolean().optional(), destaque: z.boolean().optional() })
  .refine((dados) => Object.keys(dados).length > 0)

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const id = lerId((await params).id)
    if (!id) return NextResponse.json({ error: 'Avaliação inválida' }, { status: 400 })

    const body = atualizacaoSchema.safeParse(await req.json())
    if (!body.success) {
      return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 })
    }

    const resultado = await db
      .update(avaliacoes)
      .set(body.data)
      .where(eq(avaliacoes.id, id))
      .returning()

    if (!resultado[0]) {
      return NextResponse.json({ error: 'Avaliação não encontrada' }, { status: 404 })
    }

    return NextResponse.json({ data: resultado[0] })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const id = lerId((await params).id)
    if (!id) return NextResponse.json({ error: 'Avaliação inválida' }, { status: 400 })

    await db.delete(avaliacoes).where(eq(avaliacoes.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
