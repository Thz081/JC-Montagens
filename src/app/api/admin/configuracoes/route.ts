import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { configuracoes } from '@/lib/db/schema'
import { exigirAdmin } from '@/lib/api-auth'
import { respostaDeErro } from '@/lib/api-erros'
import { configuracoesSchema } from '@/lib/validations/configuracoes'

export async function GET() {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    return NextResponse.json({ data: await db.select().from(configuracoes) })
  } catch (erro) {
    return respostaDeErro(erro)
  }
}

export async function POST(req: NextRequest) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const enviadas = Object.entries(configuracoesSchema.parse(await req.json()))
    await db.transaction(async (tx) => {
      for (const [chave, valor] of enviadas) {
        await tx
          .insert(configuracoes)
          .values({ chave, valor })
          .onConflictDoUpdate({ target: configuracoes.chave, set: { valor, atualizadoEm: new Date() } })
      }
    })
    return NextResponse.json({ success: true })
  } catch (erro) {
    return respostaDeErro(erro)
  }
}
