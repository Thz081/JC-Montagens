// Percorre a API de uma instância local com banco descartável.
// Uso: BASE_URL=http://127.0.0.1:3000 node scripts/verificar-api.mjs
import assert from 'node:assert/strict'

const base = new URL(process.env.BASE_URL ?? 'http://127.0.0.1:3000')
assert.ok(
  ['127.0.0.1', 'localhost'].includes(base.hostname),
  'Este teste grava dados e só pode rodar em um endereço local.'
)

async function chamar(metodo, caminho, corpo) {
  const resposta = await fetch(new URL(caminho, base), {
    method: metodo,
    headers: corpo ? { 'Content-Type': 'application/json' } : undefined,
    body: corpo ? JSON.stringify(corpo) : undefined,
  })
  return { status: resposta.status, dados: await resposta.json().catch(() => null) }
}

// Próxima quarta-feira com pelo menos uma semana de antecedência
const dia = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
while (dia.getUTCDay() !== 3) dia.setUTCDate(dia.getUTCDate() + 1)
const dataServico = dia.toISOString().slice(0, 10)

const pedido = {
  tipoServico: 'conserto',
  descricaoCustomizada: 'Gaveta travada no guarda-roupa',
  dataServico,
  horaInicio: '08:30',
  clienteNome: 'Cliente Fictício',
  clienteTelefone: '(81) 99999-9999',
  clienteEmail: '',
  clienteCidade: 'recife',
  clienteEndereco: 'Rua de Teste, 100',
  clienteComplemento: 'Apto 1',
}

const criado = await chamar('POST', '/api/agendamentos', pedido)
assert.equal(criado.status, 200, JSON.stringify(criado.dados))
assert.equal(criado.dados.agendamento.clienteEndereco, 'Rua de Teste, 100 - Apto 1')
assert.match(criado.dados.numeroAgendamento, /^#\d{4,}$/)
console.log('ok  agendamento de conserto criado com complemento')

const repetido = await chamar('POST', '/api/agendamentos', pedido)
assert.equal(repetido.status, 400)
console.log('ok  horário ocupado é recusado')

const agenda = await chamar('GET', `/api/disponibilidade?data=${dataServico}&duracao=60`)
assert.equal(agenda.status, 200)
assert.ok(!agenda.dados.slotsDisponiveis.includes('08:30'))
console.log('ok  horário ocupado sai da agenda')

const avaliacao = await chamar('POST', '/api/avaliacoes', {
  autorNome: 'Cliente Fictício',
  nota: 5,
  texto: 'Avaliação de teste',
  fonte: 'google',
})
assert.equal(avaliacao.status, 200, JSON.stringify(avaliacao.dados))
assert.equal(avaliacao.dados.data.aprovada, false)
assert.equal(avaliacao.dados.data.fonte, 'site')
const publicas = await chamar('GET', '/api/avaliacoes?aprovada=true')
assert.deepEqual(publicas.dados.data, [])
console.log('ok  avaliação nova espera aprovação')

const id = criado.dados.agendamento.id
for (const [metodo, caminho, corpo] of [
  ['GET', '/api/agendamentos'],
  ['PATCH', `/api/agendamentos/${id}`, { status: 'cancelado' }],
  ['DELETE', `/api/agendamentos/${id}`],
  ['GET', '/api/avaliacoes'],
  ['POST', '/api/avaliacoes/import', { avaliacoes: [] }],
  ['GET', '/api/contato'],
  ['POST', '/api/moveis', {}],
  ['POST', '/api/portfolio', {}],
  ['POST', '/api/blog', {}],
  ['GET', '/api/admin/configuracoes'],
]) {
  const { status, dados } = await chamar(metodo, caminho, corpo)
  assert.equal(status, 401, `${metodo} ${caminho} respondeu ${status}`)
  assert.equal(dados?.data, undefined)
}
console.log('ok  rotas administrativas recusam visitantes')

for (const caminho of ['/api/moveis', '/api/portfolio', '/api/blog', '/api/health']) {
  assert.equal((await chamar('GET', caminho)).status, 200, caminho)
}
console.log('ok  rotas públicas respondem')
