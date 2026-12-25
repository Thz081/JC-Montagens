import { NextRequest, NextResponse } from 'next/server'
import { asc } from 'drizzle-orm'
import { db } from '@/lib/db'
import { servicos } from '@/lib/db/schema'
import { exigirAdmin } from '@/lib/api-auth'
import { respostaDeErro } from '@/lib/api-erros'
import { servicoSchema } from '@/lib/validations/servico'

export async function GET() {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    return NextResponse.json({ data: await db.select().from(servicos).orderBy(asc(servicos.nome)) })
  } catch (erro) {
    return respostaDeErro(erro)
  }
}

export async function POST(req: NextRequest) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const [criado] = await db.insert(servicos).values(servicoSchema.parse(await req.json())).returning()
    return NextResponse.json({ data: criado }, { status: 201 })
  } catch (erro) {
    return respostaDeErro(erro)
  }
}
