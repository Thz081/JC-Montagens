import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { servicos } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'

const servicoSchema = z.object({
  nome: z.string().min(2).max(200),
  slug: z.string().min(2).max(220),
  descricao: z.string().optional(),
  descricaoLonga: z.string().optional(),
  tipo: z.enum(['montagem', 'desmontagem', 'montagem_desmontagem', 'conserto', 'regulagem', 'instalacao', 'outro']),
  tempoEstimadoMin: z.number().int().positive().optional(),
  precoDe: z.string().optional(),
  precoAte: z.string().optional(),
  inclDeslocamento: z.boolean().default(false),
  ativo: z.boolean().default(true),
  destaque: z.boolean().default(false),
  iconUrl: z.string().optional(),
  palavrasChave: z.string().optional(),
})

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
    }

    const id = parseInt((await params).id)
    const body = await req.json()
    const data = servicoSchema.parse(body)

    const result = await db
      .update(servicos)
      .set({
        nome: data.nome,
        slug: data.slug,
        descricao: data.descricao || null,
        descricaoLonga: data.descricaoLonga || null,
        tipo: data.tipo,
        tempoEstimadoMin: data.tempoEstimadoMin || null,
        precoDe: data.precoDe ? data.precoDe as any : null,
        precoAte: data.precoAte ? data.precoAte as any : null,
        inclDeslocamento: data.inclDeslocamento,
        ativo: data.ativo,
        destaque: data.destaque,
        iconUrl: data.iconUrl || null,
        palavrasChave: data.palavrasChave || null,
        atualizadoEm: new Date(),
      })
      .where(eq(servicos.id, id))
      .returning()

    if (result.length === 0) {
      return NextResponse.json({ error: 'Serviço não encontrado' }, { status: 404 })
    }

    return NextResponse.json({ data: result[0] })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message || 'Dados inválidos' },
        { status: 400 }
      )
    }
    console.error('Servicos PUT error:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
    }

    const id = parseInt((await params).id)
    await db.delete(servicos).where(eq(servicos.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Servicos DELETE error:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
    }

    const id = parseInt((await params).id)
    const body = await req.json()
    const { ativo, destaque } = body

    const updates: any = {}
    if (typeof ativo === 'boolean') updates.ativo = ativo
    if (typeof destaque === 'boolean') updates.destaque = destaque
    updates.atualizadoEm = new Date()

    const result = await db
      .update(servicos)
      .set(updates)
      .where(eq(servicos.id, id))
      .returning()

    if (result.length === 0) {
      return NextResponse.json({ error: 'Serviço não encontrado' }, { status: 404 })
    }

    return NextResponse.json({ data: result[0] })
  } catch (error) {
    console.error('Servicos PATCH error:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
