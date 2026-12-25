import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { atualizarAgendamento, excluirAgendamento } from '@/lib/agenda-db'
import { exigirAdmin, lerId } from '@/lib/api-auth'

const updateSchema = z.object({
  status: z.enum(['pendente', 'confirmado', 'em_andamento', 'concluido', 'cancelado']).optional(),
  valorCombinado: z.number().positive().optional(),
  observacoes: z.string().max(1000).optional(),
})

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const negado = await exigirAdmin()
  if (negado) return negado

  try {
    const body = await req.json()
    const data = updateSchema.parse(body)
    const id = lerId((await params).id)
    if (!id) return NextResponse.json({ error: 'Agendamento inválido' }, { status: 400 })

    const resultado = await atualizarAgendamento(id, {
      ...data,
      valorCombinado: data.valorCombinado?.toString(),
    })
    if (resultado.tipo === 'nao-encontrado') {
      return NextResponse.json({ error: 'Agendamento não encontrado' }, { status: 404 })
    }
    if (resultado.tipo === 'indisponivel') {
      return NextResponse.json({ error: resultado.erro }, { status: 409 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const negado = await exigirAdmin()
  if (negado) return negado

  try {
    const id = lerId((await params).id)
    if (!id) return NextResponse.json({ error: 'Agendamento inválido' }, { status: 400 })
    await excluirAgendamento(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
