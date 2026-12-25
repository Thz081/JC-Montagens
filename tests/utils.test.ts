import { describe, expect, it } from 'vitest'
import { escaparHtml } from '@/lib/html'
import { formatarTelefone, formatDate, numeroWhatsApp, slugify } from '@/lib/utils'

describe('formatação', () => {
  it('mantém o dia de datas sem horário no fuso do Recife', () => {
    expect(formatDate('2026-03-01')).toBe('01/03/2026')
  })

  it.each([
    ['81999999999', '(81) 99999-9999'],
    ['8133334444', '(81) 3333-4444'],
    ['819', '(81) 9'],
    ['', ''],
  ])('formata o telefone %s', (digitado, esperado) => {
    expect(formatarTelefone(digitado)).toBe(esperado)
  })

  it.each(['(81) 90000-0000', '081 90000-0000', '+55 81 90000-0000'])('monta o número do WhatsApp de %s', (telefone) => {
    expect(numeroWhatsApp(telefone)).toBe('5581900000000')
  })

  it('gera endereços sem acentos ou hífens nas pontas', () => {
    expect(slugify('  Guarda-roupa é 6 portas! ')).toBe('guarda-roupa-e-6-portas')
    expect(slugify('Cômoda com gavetões')).toBe('comoda-com-gavetoes')
  })

  it('escapa marcação enviada por visitantes', () => {
    expect(escaparHtml(`<a href="x">Tom & 'Jerry'</a>`)).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; &#39;Jerry&#39;&lt;/a&gt;'
    )
  })
})
