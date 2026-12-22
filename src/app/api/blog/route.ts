import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { exigirAdmin } from '@/lib/api-auth'
import { blogPosts } from '@/lib/db/schema'

const blogPostSchema = z.object({
  titulo: z.string().min(5).max(300),
  slug: z.string().optional(),
  resumo: z.string().min(10).max(500).optional(),
  conteudo: z.string().min(50),
  fotoCapaUrl: z.string().url().optional(),
  autorNome: z.string().max(100).default('JC Montagem'),
  palavrasChave: z.string().max(500).optional(),
  publicado: z.boolean().default(false),
})

export async function POST(req: NextRequest) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const body = await req.json()
    const data = blogPostSchema.parse(body)

    const slug = data.slug || data.titulo
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    await db.insert(blogPosts).values({
      titulo: data.titulo,
      slug,
      resumo: data.resumo || null,
      conteudo: data.conteudo,
      fotoCapaUrl: data.fotoCapaUrl || null,
      autorNome: data.autorNome,
      palavrasChave: data.palavrasChave || null,
      publicado: data.publicado,
      publicadoEm: data.publicado ? new Date() : null,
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
    const results = await db.select().from(blogPosts).where(eq(blogPosts.publicado, true))
    return NextResponse.json({ data: results })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
