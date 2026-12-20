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

export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
    }

    const results = await db.select().from(servicos)
    return NextResponse.json({ data: results })
  } catch (error) {
    console.error('Servicos GET error:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
    }

    const body = await req.json()
    const data = servicoSchema.parse(body)

    const result = await db.insert(servicos).values({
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
    }).returning()

    return NextResponse.json({ data: result[0] }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message || 'Dados inválidos' },
        { status: 400 }
      )
    }
    console.error('Servicos POST error:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
