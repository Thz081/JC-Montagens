import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { avaliacoes } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { exigirAdmin } from '@/lib/api-auth'
import { checkRateLimit, getClientIP } from '@/lib/rateLimit'

const avaliacaoSchema = z.object({
  autorNome: z.string().min(2).max(100),
  nota: z.number().int().min(1).max(5),
  texto: z.string().max(1000).optional(),
  data: z.string().optional(),
  fonte: z.enum(['site', 'google', 'outro']).default('site'),
  fotoAutorUrl: z.string().url().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      const { allowed } = await checkRateLimit(getClientIP(req), 'avaliacao')
      if (!allowed) {
        return NextResponse.json(
          { error: 'Muitas tentativas. Aguarde alguns minutos.' },
          { status: 429 }
        )
      }
    }

    const body = await req.json()
    const data = avaliacaoSchema.parse(body)

    const resultado = await db.insert(avaliacoes).values({
      autorNome: data.autorNome,
      nota: data.nota,
      texto: data.texto || null,
      data: data.data ? (data.data as any) : (new Date().toISOString().split('T')[0] as any),
      // Só a administração pode registrar avaliações vindas de outra fonte
      fonte: session?.user ? data.fonte : 'site',
      fotoAutorUrl: data.fotoAutorUrl || null,
      aprovada: false,
      destaque: false,
    }).returning()

    return NextResponse.json({
      success: true,
      message: 'Avaliação enviada! Será publicada após aprovação.',
      data: resultado[0]
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message || 'Dados inválidos' },
        { status: 400 }
      )
    }
    console.error('Erro ao criar avaliação:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const aprovada = searchParams.get('aprovada')

    let results
    if (aprovada === 'true') {
      results = await db.select().from(avaliacoes).where(eq(avaliacoes.aprovada, true))
    } else {
      // A lista completa inclui avaliações ainda não aprovadas
      const negado = await exigirAdmin()
      if (negado) return negado

      results = await db.select().from(avaliacoes)
    }

    return NextResponse.json({ data: results })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
