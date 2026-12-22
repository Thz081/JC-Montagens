import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { agendamentos, bloqueiosAgenda } from '@/lib/db/schema'
import { and, eq, ne } from 'drizzle-orm'
import { HORARIOS } from '@/lib/constants'
import { gerarHorarios, horaParaMinutos, minutosParaHora } from '@/lib/agenda'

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
    const allSlots = gerarHorarios(horario.abertura, horario.fechamento, 60)

    // Buscar agendamentos do dia
    const agendamentosDodia = await db
      .select()
      .from(agendamentos)
      .where(and(
        eq(agendamentos.dataServico, dateOnly as any),
        ne(agendamentos.status, 'cancelado')
      ))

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
      const horaInicioMin = horaParaMinutos(ag.horaInicio)
      const horaFimMin = horaInicioMin + ag.duracaoMin

      // Marcar todos os minutos ocupados
      for (let t = horaInicioMin; t < horaFimMin; t++) {
        const slot = minutosParaHora(t)
        slotsOcupados.add(slot)
      }
    })

    // Filtrar slots com bloqueios parciais
    bloqueiosDodia.forEach((b) => {
      if (!b.diaInteiro && b.horaInicio && b.horaFim) {
        const inicioMin = horaParaMinutos(b.horaInicio)
        const fimMin = horaParaMinutos(b.horaFim)

        for (let t = inicioMin; t < fimMin; t++) {
          const slot = minutosParaHora(t)
          slotsOcupados.add(slot)
        }
      }
    })

    // Verificar quais slots estão realmente disponíveis
    const slotsDisponiveis = allSlots.filter((slot) => {
      const slotMin = horaParaMinutos(slot)
      const slotFimMin = slotMin + duracao + intervalo

      // Verificar se o slot + duração + intervalo cabe dentro do horário
      const fechamentoMin = horaParaMinutos(horario.fechamento)
      if (slotFimMin > fechamentoMin) {
        return false
      }

      // Verificar se há conflito com agendamentos/bloqueios
      for (let t = slotMin; t < slotFimMin; t++) {
        if (slotsOcupados.has(minutosParaHora(t))) {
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
