import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { avaliacoes } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    const body = await req.json()

    const resultado = await db
      .update(avaliacoes)
      .set(body)
      .where(eq(avaliacoes.id, id))
      .returning()

    return NextResponse.json({ data: resultado[0] })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)

    await db.delete(avaliacoes).where(eq(avaliacoes.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
