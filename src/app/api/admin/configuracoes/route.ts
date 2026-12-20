import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { configuracoes } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
    }

    const results = await db.select().from(configuracoes)
    return NextResponse.json({ data: results })
  } catch (error) {
    console.error('Configuracoes GET error:', error)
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

    // Salvar cada configuração
    for (const [chave, valor] of Object.entries(body)) {
      // Verificar se já existe
      const existing = await db
        .select()
        .from(configuracoes)
        .where(eq(configuracoes.chave, chave))
        .limit(1)

      if (existing.length > 0) {
        // Atualizar
        await db
          .update(configuracoes)
          .set({
            valor: String(valor),
            atualizadoEm: new Date(),
          })
          .where(eq(configuracoes.chave, chave))
      } else {
        // Inserir
        await db.insert(configuracoes).values({
          chave,
          valor: String(valor),
        })
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Configuracoes POST error:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
