import { NextRequest, NextResponse } from 'next/server'
import { atualizarAgendamento, excluirAgendamento } from '@/lib/agenda-db'
import { z } from 'zod'
import { exigirAdmin, lerId } from '@/lib/api-auth'

const atualizacaoSchema = z.strictObject({
  status: z.enum(['pendente', 'confirmado', 'em_andamento', 'concluido', 'cancelado']),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const id = lerId((await params).id)
    if (!id) return NextResponse.json({ error: 'Agendamento inválido' }, { status: 400 })

    const body = atualizacaoSchema.safeParse(await req.json())
    if (!body.success) {
      return NextResponse.json({ error: 'Status inválido' }, { status: 400 })
    }

    const resultado = await atualizarAgendamento(id, body.data)
    if (resultado.tipo === 'nao-encontrado') {
      return NextResponse.json({ error: 'Agendamento não encontrado' }, { status: 404 })
    }
    if (resultado.tipo === 'indisponivel') {
      return NextResponse.json({ error: resultado.erro }, { status: 409 })
    }

    return NextResponse.json({ data: resultado.atualizado })
  } catch (error) {
    console.error('Erro ao atualizar agendamento:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const id = lerId((await params).id)
    if (!id) return NextResponse.json({ error: 'Agendamento inválido' }, { status: 400 })

    await excluirAgendamento(id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao deletar agendamento:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
