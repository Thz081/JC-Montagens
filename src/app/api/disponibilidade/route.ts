import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { AGENDAMENTO } from '@/lib/constants'
import { consultarAgenda } from '@/lib/agenda-db'
import { dataAgendaValida, erroAgenda, horarioDoDia, gerarHorarios, horaParaMinutos, minutosParaHora } from '@/lib/agenda'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const data = searchParams.get('data')
    const duracao = Number(searchParams.get('duracao') ?? 60)
    if (!data || !dataAgendaValida(data)) {
      return NextResponse.json({ error: 'Data inválida' }, { status: 400 })
    }
    if (!Number.isInteger(duracao) || duracao <= 0 || duracao > 1440) {
      return NextResponse.json({ error: 'Duração inválida' }, { status: 400 })
    }

    const horario = horarioDoDia(data)
    const taxaAdicional = 'taxaAdicional' in horario ? horario.taxaAdicional : 0
    const dia = await consultarAgenda(db, data)
    const motivo = dia.bloqueios.some(b => b.diaInteiro)
      ? 'Dia indisponível'
      : dia.agendamentos.length >= AGENDAMENTO.maxPorDia ? 'Dia lotado' : null
    const slotsDisponiveis = motivo ? [] :
      gerarHorarios(horario.abertura, horario.fechamento, 60)
        .filter(slot => erroAgenda(horario, slot, duracao, dia) === null)

    const slotsOcupados = new Set<string>()
    const ocupar = (inicio: number, fim: number) => {
      for (let t = inicio; t < fim && t < 1440; t++) slotsOcupados.add(minutosParaHora(t))
    }
    for (const ag of dia.agendamentos) {
      const inicio = horaParaMinutos(ag.horaInicio)
      ocupar(inicio, inicio + ag.duracaoMin + AGENDAMENTO.intervaloEntreServicosMin)
    }
    for (const b of dia.bloqueios) {
      if (!b.diaInteiro && b.horaInicio && b.horaFim) {
        ocupar(horaParaMinutos(b.horaInicio), horaParaMinutos(b.horaFim))
      }
    }

    return NextResponse.json({
      data,
      disponivel: slotsDisponiveis.length > 0,
      taxaAdicional,
      slotsDisponiveis,
      horario: { abertura: horario.abertura, fechamento: horario.fechamento },
      agendamentosRestantes: motivo ? 0 : AGENDAMENTO.maxPorDia - dia.agendamentos.length,
      slotsOcupados: Array.from(slotsOcupados),
      totalAgendamentos: dia.agendamentos.length,
      ...(motivo ? { motivo } : {}),
    })
  } catch (error) {
    console.error('Erro em disponibilidade:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
