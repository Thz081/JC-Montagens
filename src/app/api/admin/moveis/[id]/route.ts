import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { moveis } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'

const movelSchema = z.object({
  nome: z.string().min(2).max(200),
  slug: z.string().min(2).max(220),
  categoria: z.enum(['quarto', 'sala', 'cozinha', 'escritorio', 'banheiro', 'area_varanda', 'infantil', 'outro']),
  descricao: z.string().optional(),
  marcaFabricante: z.string().optional(),
  alturaEstimadaCm: z.number().int().optional(),
  larguraEstimadaCm: z.number().int().optional(),
  profundidadeEstimadaCm: z.number().int().optional(),
  tempoMontagemMin: z.number().int().positive(),
  precoMontagemDe: z.string(),
  precoMontagemAte: z.string().optional(),
  tempoDesmontageemMin: z.number().int().optional(),
  precoDesmontageemDe: z.string().optional(),
  precoDesmontageemAte: z.string().optional(),
  ativo: z.boolean().default(true),
  destaque: z.boolean().default(false),
  observacoes: z.string().optional(),
  fotoUrl: z.string().optional(),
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
    const data = movelSchema.parse(body)

    const result = await db
      .update(moveis)
      .set({
        nome: data.nome,
        slug: data.slug,
        categoria: data.categoria,
        descricao: data.descricao || null,
        marcaFabricante: data.marcaFabricante || null,
        alturaEstimadaCm: data.alturaEstimadaCm || null,
        larguraEstimadaCm: data.larguraEstimadaCm || null,
        profundidadeEstimadaCm: data.profundidadeEstimadaCm || null,
        tempoMontagemMin: data.tempoMontagemMin,
        precoMontagemDe: data.precoMontagemDe as any,
        precoMontagemAte: data.precoMontagemAte as any,
        tempoDesmontageemMin: data.tempoDesmontageemMin || null,
        precoDesmontageemDe: data.precoDesmontageemDe as any,
        precoDesmontageemAte: data.precoDesmontageemAte as any,
        ativo: data.ativo,
        destaque: data.destaque,
        observacoes: data.observacoes || null,
        fotoUrl: data.fotoUrl || null,
        atualizadoEm: new Date(),
      })
      .where(eq(moveis.id, id))
      .returning()

    if (result.length === 0) {
      return NextResponse.json({ error: 'Móvel não encontrado' }, { status: 404 })
    }

    return NextResponse.json({ data: result[0] })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message || 'Dados inválidos' },
        { status: 400 }
      )
    }
    console.error('Moveis PUT error:', error)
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
    await db.delete(moveis).where(eq(moveis.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Moveis DELETE error:', error)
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
      .update(moveis)
      .set(updates)
      .where(eq(moveis.id, id))
      .returning()

    if (result.length === 0) {
      return NextResponse.json({ error: 'Móvel não encontrado' }, { status: 404 })
    }

    return NextResponse.json({ data: result[0] })
  } catch (error) {
    console.error('Moveis PATCH error:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
