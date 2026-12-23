import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { avaliacoes } from '@/lib/db/schema'
import { z } from 'zod'
import { exigirAdmin } from '@/lib/api-auth'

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
    const negado = await exigirAdmin()
    if (negado) return negado

    const body = await req.json()
    const { avaliacoes: dados } = body

    if (!Array.isArray(dados)) {
      return NextResponse.json(
        { error: 'Esperado um array de avaliações' },
        { status: 400 }
      )
    }

    const validadas = dados.map((av) => avaliacaoSchema.parse(av))

    const inseridas = await db.insert(avaliacoes).values(
      validadas.map((av) => ({
        autorNome: av.autorNome,
        nota: av.nota,
        texto: av.texto || null,
        data: av.data ? (av.data as any) : (new Date().toISOString().split('T')[0] as any),
        fonte: av.fonte,
        fotoAutorUrl: av.fotoAutorUrl || null,
        aprovada: true, // importações são auto-aprovadas
        destaque: false,
      }))
    ).returning()

    return NextResponse.json({
      success: true,
      message: `${inseridas.length} avaliações importadas com sucesso`,
      count: inseridas.length,
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: `Erro de validação: ${error.issues[0]?.message}` },
        { status: 400 }
      )
    }
    console.error('Erro ao importar:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
