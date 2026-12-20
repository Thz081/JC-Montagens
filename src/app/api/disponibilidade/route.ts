import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { agendamentos, bloqueiosAgenda } from '@/lib/db/schema'
import { and, eq, gte, lte, sql } from 'drizzle-orm'
import { HORARIOS } from '@/lib/constants'

// Gerar slots de horário disponível
function generateSlots(abertura: string, fechamento: string, intervalMin = 60): string[] {
  const slots: string[] = []
  const [startH, startM] = abertura.split(':').map(Number)
  const [endH, endM] = fechamento.split(':').map(Number)
  const startTotal = startH * 60 + startM
  const endTotal = endH * 60 + endM

  for (let t = startTotal; t < endTotal; t += intervalMin) {
    const h = Math.floor(t / 60)
    const m = t % 60
    slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
  }
  return slots
}

// Converter tempo HH:MM para minutos desde meia-noite
function timeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number)
  return h * 60 + m
}

// Converter minutos desde meia-noite para HH:MM
function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const dateStr = searchParams.get('data')
    const duracaoMinStr = searchParams.get('duracao') // duração do serviço em minutos

    if (!dateStr) {
      return NextResponse.json({ error: 'Data é obrigatória' }, { status: 400 })
    }

    const date = new Date(dateStr + 'T00:00:00')
    const dayOfWeek = date.getDay() // 0=Sunday, 6=Saturday
    const dateOnly = dateStr // YYYY-MM-DD

    // Determinar horário de funcionamento
    let horario
    let taxaAdicional = 0

    if (dayOfWeek === 0) {
      horario = HORARIOS.domingo
      taxaAdicional = HORARIOS.domingo.taxaAdicional || 0
    } else if (dayOfWeek === 6) {
      horario = HORARIOS.sabado
    } else {
      horario = HORARIOS.semana
    }

    // Gerar todos os slots possíveis
    const allSlots = generateSlots(horario.abertura, horario.fechamento, 60)

    // Buscar agendamentos do dia
    const agendamentosDodia = await db
      .select()
      .from(agendamentos)
      .where(eq(agendamentos.dataServico, dateOnly as any))

    // Buscar bloqueios do dia
    const bloqueiosDodia = await db
      .select()
      .from(bloqueiosAgenda)
      .where(
        and(
          eq(bloqueiosAgenda.data, dateOnly as any),
          // Se diaInteiro = true, bloqueia tudo; senão, só bloqueia o horário específico
        )
      )

    // Verificar se dia está totalmente bloqueado
    const diaBloqueadoInteiro = bloqueiosDodia.some((b) => b.diaInteiro)
    if (diaBloqueadoInteiro) {
      return NextResponse.json({
        data: dateStr,
        disponivel: false,
        taxaAdicional,
        slotsDisponiveis: [],
        horario: {
          abertura: horario.abertura,
          fechamento: horario.fechamento,
        },
        agendamentosRestantes: 0,
        motivo: 'Dia indisponível'
      })
    }

    // Verificar capacidade máxima (5 agendamentos por dia)
    const capacidadeMaxima = 5
    if (agendamentosDodia.length >= capacidadeMaxima) {
      return NextResponse.json({
        data: dateStr,
        disponivel: false,
        taxaAdicional,
        slotsDisponiveis: [],
        horario: {
          abertura: horario.abertura,
          fechamento: horario.fechamento,
        },
        agendamentosRestantes: 0,
        motivo: 'Dia lotado'
      })
    }

    // Duração padrão: 60 minutos
    const duracao = duracaoMinStr ? parseInt(duracaoMinStr) : 60
    const intervalo = 30 // intervalo entre agendamentos

    // Filtrar slots ocupados
    const slotsOcupados = new Set<string>()

    agendamentosDodia.forEach((ag) => {
      const horaInicioMin = timeToMinutes(ag.horaInicio)
      const horaFimMin = horaInicioMin + ag.duracaoMin

      // Marcar todos os minutos ocupados
      for (let t = horaInicioMin; t < horaFimMin; t++) {
        const slot = minutesToTime(t)
        slotsOcupados.add(slot)
      }
    })

    // Filtrar slots com bloqueios parciais
    bloqueiosDodia.forEach((b) => {
      if (!b.diaInteiro && b.horaInicio && b.horaFim) {
        const inicioMin = timeToMinutes(b.horaInicio)
        const fimMin = timeToMinutes(b.horaFim)

        for (let t = inicioMin; t < fimMin; t++) {
          const slot = minutesToTime(t)
          slotsOcupados.add(slot)
        }
      }
    })

    // Verificar quais slots estão realmente disponíveis
    const slotsDisponiveis = allSlots.filter((slot) => {
      const slotMin = timeToMinutes(slot)
      const slotFimMin = slotMin + duracao + intervalo

      // Verificar se o slot + duração + intervalo cabe dentro do horário
      const fechamentoMin = timeToMinutes(horario.fechamento)
      if (slotFimMin > fechamentoMin) {
        return false
      }

      // Verificar se há conflito com agendamentos/bloqueios
      for (let t = slotMin; t < slotFimMin; t++) {
        if (slotsOcupados.has(minutesToTime(t))) {
          return false
        }
      }

      return true
    })

    const agendamentosRestantes = capacidadeMaxima - agendamentosDodia.length

    return NextResponse.json({
      data: dateStr,
      disponivel: slotsDisponiveis.length > 0,
      taxaAdicional,
      slotsDisponiveis,
      horario: {
        abertura: horario.abertura,
        fechamento: horario.fechamento,
      },
      agendamentosRestantes,
      slotsOcupados: Array.from(slotsOcupados),
      totalAgendamentos: agendamentosDodia.length,
    })
  } catch (error) {
    console.error('Erro em disponibilidade:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
