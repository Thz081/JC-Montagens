import { describe, expect, it } from 'vitest'
import { dataAgendaValida, erroAgenda, horarioDoDia } from '@/lib/agenda'

const horario = horarioDoDia('2027-01-06')
const reserva = { horaInicio: '08:30:00', duracaoMin: 60 }
const diaVazio = { agendamentos: [], bloqueios: [] }

describe('regras da agenda', () => {
  it('exige uma data real e horário dentro do expediente', () => {
    expect(dataAgendaValida('2027-02-30')).toBe(false)
    expect(dataAgendaValida('2027-01-06')).toBe(true)
    expect(erroAgenda(horario, '06:30', 60, diaVazio)).toBeTruthy()
    expect(erroAgenda(horario, '17:00', 60, diaVazio)).toBeTruthy()
    expect(erroAgenda(horario, '08:99', 60, diaVazio)).toBeTruthy()
  })

  it('preserva o intervalo de 30 minutos antes e depois de serviços', () => {
    const dia = { ...diaVazio, agendamentos: [reserva] }
    expect(erroAgenda(horario, '07:30', 60, dia)).toBeTruthy()
    expect(erroAgenda(horario, '09:30', 60, dia)).toBeTruthy()
    expect(erroAgenda(horario, '10:00', 60, dia)).toBeNull()
  })

  it('respeita a capacidade de cinco, bloqueios totais e parciais', () => {
    expect(erroAgenda(horario, '16:00', 30, {
      ...diaVazio, agendamentos: Array(5).fill(reserva),
    })).toMatch(/lotado/)
    expect(erroAgenda(horario, '10:00', 30, {
      ...diaVazio, bloqueios: [{ diaInteiro: true, horaInicio: null, horaFim: null }],
    })).toMatch(/indisponível/)
    expect(erroAgenda(horario, '10:00', 30, {
      ...diaVazio, bloqueios: [{ diaInteiro: false, horaInicio: '10:45', horaFim: '12:00' }],
    })).toMatch(/indisponível/)
  })
})
