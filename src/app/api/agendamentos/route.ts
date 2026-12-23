import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { agendamentos } from '@/lib/db/schema'
import { dataAgendaValida, erroAgenda, horarioDoDia, horaParaMinutos, minutosParaHora } from '@/lib/agenda'
import { consultarAgenda, travarDia } from '@/lib/agenda-db'
import { AGENDAMENTO } from '@/lib/constants'
import { checkRateLimit, getClientIP } from '@/lib/rateLimit'
import { exigirAdmin } from '@/lib/api-auth'

const agendamentoSchema = z.object({
  clienteNome: z.string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(150, 'Máximo 150 caracteres'),
  clienteTelefone: z.string()
    .regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'Formato: (81) 99999-9999'),
  clienteEmail: z.string().email('Email inválido').optional().or(z.literal('')),
  clienteCidade: z.enum(['jaboatao', 'recife', 'cabo'] as const),
  clienteEndereco: z.string()
    .min(10, 'Endereço incompleto')
    .max(200, 'Máximo 200 caracteres'),
  clienteComplemento: z.string().max(100).optional(),
  tipoServico: z.enum([
    'montagem',
    'desmontagem',
    'montagem_desmontagem',
    'conserto',
    'regulagem',
    'instalacao',
    'outro'
  ] as const),
  movelId: z.number().int().optional(),
  descricaoCustomizada: z.string().max(500).optional(),
  dataServico: z.string().refine(dataAgendaValida, 'Data inválida'),
  horaInicio: z.string().regex(/^\d{2}:\d{2}$/, 'Formato: HH:MM'),
  duracaoMin: z.number().int().positive().default(60),
  observacoes: z.string().max(500).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIP(req)
    const { allowed } = await checkRateLimit(ip, 'agendamento')
    if (!allowed) {
      return NextResponse.json(
        { error: 'Muitas tentativas. Aguarde alguns minutos.' },
        { status: 429 }
      )
    }

    const body = await req.json()
    const data = agendamentoSchema.parse(body)

    // Validação 1: Data não pode ser passada
    const dataServico = new Date(data.dataServico + 'T00:00:00')
    const hoje = new Date()
    hoje.setHours(0, 0, 0, 0)
    if (dataServico < hoje) {
      return NextResponse.json(
        { error: 'Data não pode ser no passado' },
        { status: 400 }
      )
    }

    // A verificação e a inserção precisam compartilhar a trava de dia.
    const reserva = await db.transaction(async tx => {
      await travarDia(tx, data.dataServico)
      const dia = await consultarAgenda(tx, data.dataServico)
      const erro = erroAgenda(horarioDoDia(data.dataServico), data.horaInicio, data.duracaoMin, dia)
      if (erro) return { erro } as const

      const horaFim = minutosParaHora(
        horaParaMinutos(data.horaInicio) + data.duracaoMin + AGENDAMENTO.intervaloEntreServicosMin
      )

      const resultado = await tx.insert(agendamentos).values({
        clienteNome: data.clienteNome,
        clienteTelefone: data.clienteTelefone,
        clienteEmail: data.clienteEmail || null,
        clienteCidade: data.clienteCidade,
        clienteEndereco: [data.clienteEndereco, data.clienteComplemento].filter(Boolean).join(' - '),
        tipoServico: data.tipoServico,
        movelId: data.movelId || null,
        descricaoCustomizada: data.descricaoCustomizada || null,
        dataServico: data.dataServico,
        horaInicio: data.horaInicio,
        horaFim: horaFim,
        duracaoMin: data.duracaoMin,
        observacoes: data.observacoes || null,
        status: 'pendente',
        origem: 'site',
      }).returning()
      return { agendamento: resultado[0] } as const
    }, { isolationLevel: 'read committed' })

    if ('erro' in reserva) {
      return NextResponse.json({ error: reserva.erro }, { status: 400 })
    }

    // O número sai do registro salvo, para dois pedidos simultâneos não repetirem
    const numeroAgendamento = `#${String(reserva.agendamento.id).padStart(4, '0')}`

    return NextResponse.json({
      success: true,
      message: 'Agendamento realizado com sucesso!',
      numeroAgendamento,
      agendamento: reserva.agendamento
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message || 'Dados inválidos' },
        { status: 400 }
      )
    }
    console.error('Erro ao criar agendamento:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const results = await db.select().from(agendamentos)
    return NextResponse.json({ data: results })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
