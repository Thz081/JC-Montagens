import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { exigirAdmin } from '@/lib/api-auth'
import { moveis } from '@/lib/db/schema'

const movelSchema = z.object({
  nome: z.string().min(2).max(200),
  slug: z.string().min(2).max(220).optional(),
  categoria: z.enum(['quarto', 'sala', 'cozinha', 'escritorio', 'banheiro', 'area_varanda', 'infantil', 'outro']),
  marcaFabricante: z.string().max(100).optional(),
  descricao: z.string().max(1000).optional(),
  precoMontagemDe: z.number().positive(),
  precoMontagemAte: z.number().positive().optional(),
  precoDesmontageemDe: z.number().positive().optional(),
  tempoMontagemMin: z.number().int().positive(),
  ativo: z.boolean().default(true),
  destaque: z.boolean().default(false),
})

export async function POST(req: NextRequest) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const body = await req.json()
    const data = movelSchema.parse(body)

    const slug = data.slug || data.nome
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    await db.insert(moveis).values({
      nome: data.nome,
      slug,
      categoria: data.categoria,
      marcaFabricante: data.marcaFabricante || null,
      descricao: data.descricao || null,
      precoMontagemDe: data.precoMontagemDe.toString(),
      precoMontagemAte: data.precoMontagemAte?.toString() || null,
      precoDesmontageemDe: data.precoDesmontageemDe?.toString() || null,
      tempoMontagemMin: data.tempoMontagemMin,
      ativo: data.ativo,
      destaque: data.destaque,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message }, { status: 400 })
    }
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const results = await db.select().from(moveis).where(eq(moveis.ativo, true))
    return NextResponse.json({ data: results })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
