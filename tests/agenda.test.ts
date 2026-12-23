import { describe, expect, it } from 'vitest'
import { gerarHorarios, horaParaMinutos, minutosParaHora } from '@/lib/agenda'

describe('agenda', () => {
  it('converte horários com e sem segundos', () => {
    expect(horaParaMinutos('07:30')).toBe(450)
    expect(horaParaMinutos('07:30:00')).toBe(450)
    expect(minutosParaHora(450)).toBe('07:30')
  })

  it('não oferece horário no fechamento', () => {
    expect(gerarHorarios('08:00', '12:00')).toEqual(['08:00', '09:00', '10:00', '11:00'])
  })
})
