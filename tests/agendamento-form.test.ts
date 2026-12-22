import { describe, expect, it } from 'vitest'
import { agendamentoCompleteSchema } from '@/lib/validations/agendamento-form'

const pedido = {
  tipoServico: 'conserto',
  descricaoCustomizada: 'Gaveta travada no guarda-roupa',
  dataServico: '2030-01-10',
  horaInicio: '09:00',
  clienteNome: 'Cliente Fictício',
  clienteTelefone: '(81) 99999-9999',
  clienteEmail: '',
  clienteCidade: 'recife',
  clienteEndereco: 'Rua de Teste, 100',
}

describe('formulário de agendamento', () => {
  it('aceita um conserto sem móvel escolhido', () => {
    expect(agendamentoCompleteSchema.safeParse({ ...pedido, movelId: undefined }).success).toBe(true)
  })

  it.each([
    ['clienteTelefone', '8199'],
    ['clienteEndereco', 'Rua'],
    ['clienteCidade', ''],
  ])('aponta o campo %s inválido', (campo, valor) => {
    const resultado = agendamentoCompleteSchema.safeParse({ ...pedido, [campo]: valor })
    expect(resultado.success).toBe(false)
    expect(resultado.error?.issues[0].path).toEqual([campo])
  })
})
