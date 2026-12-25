import { NextRequest, NextResponse } from 'next/server'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { db } from '@/lib/db'
import { contatos } from '@/lib/db/schema'
import { exigirAdmin, lerId } from '@/lib/api-auth'
import { naoEncontrado, respostaDeErro } from '@/lib/api-erros'

const lidoSchema = z.object({ lido: z.boolean() })

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const id = lerId((await params).id)
    if (!id) return naoEncontrado()

    const { lido } = lidoSchema.parse(await req.json())
    const [contato] = await db.update(contatos).set({ lido }).where(eq(contatos.id, id)).returning()
    return contato ? NextResponse.json({ data: contato }) : naoEncontrado()
  } catch (erro) {
    return respostaDeErro(erro)
  }
}
