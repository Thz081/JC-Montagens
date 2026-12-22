import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { exigirAdmin } from '@/lib/api-auth'
import { portfolio } from '@/lib/db/schema'

const portfolioSchema = z.object({
  titulo: z.string().min(2).max(200),
  slug: z.string().optional(),
  categoria: z.enum(['quarto', 'sala', 'cozinha', 'escritorio', 'banheiro', 'area_varanda', 'infantil', 'outro']).optional(),
  clienteCidade: z.string().max(100).optional(),
  descricao: z.string().max(1000).optional(),
  fotoDestaque: z.string().optional(),
  dataServico: z.string().optional(),
  destaque: z.boolean().default(false),
})

export async function POST(req: NextRequest) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const body = await req.json()
    const data = portfolioSchema.parse(body)

    const slug = data.slug || data.titulo
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    await db.insert(portfolio).values({
      titulo: data.titulo,
      slug,
      categoria: data.categoria || null,
      clienteCidade: data.clienteCidade || null,
      descricao: data.descricao || null,
      fotoDestaque: data.fotoDestaque || null,
      dataServico: data.dataServico || null,
      destaque: data.destaque,
      ativo: true,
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
    const results = await db.select().from(portfolio).where(eq(portfolio.ativo, true))
    return NextResponse.json({ data: results })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
