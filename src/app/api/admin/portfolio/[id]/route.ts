import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { eq } from 'drizzle-orm'
import { exigirAdmin, lerId } from '@/lib/api-auth'
import { db } from '@/lib/db'
import { portfolio } from '@/lib/db/schema'

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const negado = await exigirAdmin()
  if (negado) return negado

  const id = lerId((await params).id)
  if (!id) return NextResponse.json({ error: 'Trabalho inválido' }, { status: 400 })

  try {
    await db.delete(portfolio).where(eq(portfolio.id, id))
    revalidatePath('/')
    revalidatePath('/portfolio')
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao excluir trabalho:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
