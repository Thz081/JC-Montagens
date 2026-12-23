import { AGENDAMENTO, HORARIOS } from './constants'

/** Converte HH:MM ou HH:MM:SS em minutos desde a meia-noite. */
export function horaParaMinutos(hora: string): number {
  const [h, m] = hora.split(':').map(Number)
  return h * 60 + m
}

/** Converte minutos desde a meia-noite em HH:MM. */
export function minutosParaHora(minutos: number): string {
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

/** Lista os horários de início possíveis entre a abertura e o fechamento. */
export function gerarHorarios(abertura: string, fechamento: string, intervaloMin = 60): string[] {
  const horarios: string[] = []
  const fim = horaParaMinutos(fechamento)
  for (let t = horaParaMinutos(abertura); t < fim; t += intervaloMin) {
    horarios.push(minutosParaHora(t))
  }
  return horarios
}

export function dataAgendaValida(data: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || data.startsWith('0000-')) return false
  const d = new Date(data + 'T00:00:00Z')
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === data
}

export function horarioDoDia(data: string) {
  const dia = new Date(data + 'T00:00:00Z').getUTCDay()
  if (dia === 0) return HORARIOS.domingo
  if (dia === 6) return HORARIOS.sabado
  return HORARIOS.semana
}

type Horario = { abertura: string; fechamento: string }
type Reserva = { horaInicio: string; duracaoMin: number }
type Bloqueio = { diaInteiro: boolean | null; horaInicio: string | null; horaFim: string | null }
type Ocupacao = { agendamentos: Reserva[]; bloqueios: Bloqueio[] }

/** A mesma regra é utilizada ao listar, reservar e reativar horários. */
export function erroAgenda(
  horario: Horario, horaInicio: string, duracao: number, dia: Ocupacao
): string | null {
  if (dia.bloqueios.some(b => b.diaInteiro)) return 'Este dia está indisponível'
  if (dia.agendamentos.length >= AGENDAMENTO.maxPorDia) return 'Dia lotado. Escolha outra data.'

  // O banco retorna HH:MM:SS; pedidos novos usam HH:MM.
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d(?::00)?$/.test(horaInicio) ||
      !Number.isInteger(duracao) || duracao <= 0) return 'Horário ou duração inválidos'

  const inicio = horaParaMinutos(horaInicio)
  const intervalo = AGENDAMENTO.intervaloEntreServicosMin
  const fim = inicio + duracao + intervalo
  if (inicio < horaParaMinutos(horario.abertura) || fim > horaParaMinutos(horario.fechamento)) {
    return 'Horário fora do expediente'
  }

  // Incluir o intervalo das duas reservas torna a regra independente da ordem de criação.
  if (dia.agendamentos.some(ag => {
    const agInicio = horaParaMinutos(ag.horaInicio)
    const agFim = agInicio + ag.duracaoMin + intervalo
    return inicio < agFim && fim > agInicio
  })) return 'Horário indisponível. Escolha outro.'

  if (dia.bloqueios.some(b => {
    if (!b.horaInicio || !b.horaFim) return false
    return inicio < horaParaMinutos(b.horaFim) && fim > horaParaMinutos(b.horaInicio)
  })) return 'Horário indisponível neste período'

  return null
}
