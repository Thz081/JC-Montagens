import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { agendamentos, bloqueiosAgenda, moveis } from '@/lib/db/schema'
import { checkRateLimit, getClientIP } from '@/lib/rateLimit'
import { and, eq, gte, lte, sql } from 'drizzle-orm'
import { exigirAdmin } from '@/lib/api-auth'

// Converter HH:MM para minutos
function timeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number)
  return h * 60 + m
}

// Converter minutos para HH:MM
function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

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
  dataServico: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato: YYYY-MM-DD'),
  horaInicio: z.string().regex(/^\d{2}:\d{2}$/, 'Formato: HH:MM'),
  duracaoMin: z.number().int().positive().default(60),
  observacoes: z.string().max(500).optional(),
})

// Gerar número sequencial do agendamento
async function gerarNumeroAgendamento(): Promise<string> {
  const ultimoAgendamento = await db
    .select({ id: agendamentos.id })
    .from(agendamentos)
    .orderBy(sql`${agendamentos.id} DESC`)
    .limit(1)

  const proximoId = (ultimoAgendamento[0]?.id || 0) + 1
  return `#${String(proximoId).padStart(4, '0')}`
}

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

    // Validação 2: Verificar bloqueios
    const bloqueios = await db
      .select()
      .from(bloqueiosAgenda)
      .where(eq(bloqueiosAgenda.data, data.dataServico as any))

    const diaBloqueadoInteiro = bloqueios.some((b) => b.diaInteiro)
    if (diaBloqueadoInteiro) {
      return NextResponse.json(
        { error: 'Este dia está indisponível' },
        { status: 400 }
      )
    }

    // Validação 3: Verificar capacidade máxima (5 agendamentos por dia)
    const agendamentosDodia = await db
      .select()
      .from(agendamentos)
      .where(eq(agendamentos.dataServico, data.dataServico as any))

    if (agendamentosDodia.length >= 5) {
      return NextResponse.json(
        { error: 'Dia lotado. Escolha outra data.' },
        { status: 400 }
      )
    }

    // Validação 4: Verificar conflito de horário
    const horaInicioMin = timeToMinutes(data.horaInicio)
    const horaFimMin = horaInicioMin + data.duracaoMin + 30 // +30min de intervalo

    let temConflito = false
    for (const ag of agendamentosDodia) {
      const agInicioMin = timeToMinutes(ag.horaInicio)
      const agFimMin = agInicioMin + ag.duracaoMin

      // Verificar sobreposição
      if (horaInicioMin < agFimMin && horaFimMin > agInicioMin) {
        temConflito = true
        break
      }
    }

    if (temConflito) {
      return NextResponse.json(
        { error: 'Horário indisponível. Escolha outro.' },
        { status: 400 }
      )
    }

    // Validação 5: Verificar bloqueios parciais
    for (const bloqueio of bloqueios) {
      if (!bloqueio.diaInteiro && bloqueio.horaInicio && bloqueio.horaFim) {
        const bloqInicioMin = timeToMinutes(bloqueio.horaInicio)
        const bloqFimMin = timeToMinutes(bloqueio.horaFim)

        if (horaInicioMin < bloqFimMin && horaFimMin > bloqInicioMin) {
          return NextResponse.json(
            { error: 'Horário indisponível neste período' },
            { status: 400 }
          )
        }
      }
    }

    // Calcular horaFim
    const horaFim = minutesToTime(horaFimMin)

    // Gerar número do agendamento
    const numeroAgendamento = await gerarNumeroAgendamento()

    // Criar agendamento
    const resultado = await db.insert(agendamentos).values({
      clienteNome: data.clienteNome,
      clienteTelefone: data.clienteTelefone,
      clienteEmail: data.clienteEmail || null,
      clienteCidade: data.clienteCidade,
      clienteEndereco: [data.clienteEndereco, data.clienteComplemento].filter(Boolean).join(' - '),
      tipoServico: data.tipoServico,
      movelId: data.movelId || null,
      descricaoCustomizada: data.descricaoCustomizada || null,
      dataServico: data.dataServico as any,
      horaInicio: data.horaInicio as any,
      horaFim: horaFim as any,
      duracaoMin: data.duracaoMin,
      observacoes: data.observacoes || null,
      status: 'pendente',
      origem: 'site',
    }).returning()

    return NextResponse.json({
      success: true,
      message: 'Agendamento realizado com sucesso!',
      numeroAgendamento,
      agendamento: resultado[0]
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
