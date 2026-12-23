// Teste de integração pelas rotas HTTP reais e um PostgreSQL descartável.
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import pg from 'pg'

const base = new URL(process.env.BASE_URL ?? 'http://127.0.0.1:3000')
const database = new URL(process.env.DATABASE_URL ?? 'postgresql://invalido@invalid/invalid')
assert.ok(['127.0.0.1', 'localhost'].includes(base.hostname), 'Use somente servidor local')
assert.ok(['127.0.0.1', 'localhost'].includes(database.hostname) &&
  database.pathname === '/app_test', 'Use somente PostgreSQL descartável app_test')

const pool = new pg.Pool({ connectionString: database.href })
const cookies = new Map()
const marcador = 'Teste agenda ' + randomBytes(6).toString('hex')
const email = randomBytes(8).toString('hex') + '@example.invalid'
const password = randomBytes(18).toString('hex')
const ids = []
const bloqueios = []
let adminId
let numeroIP = 0

async function chamar(metodo, caminho, corpo) {
  const headers = {}
  if (corpo !== undefined) headers['Content-Type'] = 'application/json'
  // As requisições simulam clientes distintos, sem depender do rate limit.
  if (metodo === 'POST' && caminho === '/api/agendamentos') {
    headers['X-Forwarded-For'] = '198.51.100.' + (++numeroIP)
  }
  if (cookies.size) headers.Cookie = [...cookies.values()].join('; ')
  const resposta = await fetch(new URL(caminho, base), {
    method: metodo, headers,
    body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
  })
  return { status: resposta.status, dados: await resposta.json().catch(() => null) }
}
function guardarCookies(resposta) {
  for (const item of resposta.headers.getSetCookie()) {
    const par = item.split(';')[0]
    cookies.set(par.slice(0, par.indexOf('=')), par)
  }
}
async function autenticar() {
  // Cria somente um administrador fictício no banco descartável.
  adminId = (await pool.query(
    'INSERT INTO admins (nome, email, senha_hash) VALUES ($1, $2, $3) RETURNING id',
    [marcador, email, await bcrypt.hash(password, 10)]
  )).rows[0].id
  const csrf = await fetch(new URL('/api/auth/csrf', base))
  guardarCookies(csrf)
  const { csrfToken } = await csrf.json()
  assert.ok(csrfToken)
  const login = await fetch(new URL('/api/auth/callback/credentials', base), {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Cookie: [...cookies.values()].join('; ') },
    body: new URLSearchParams({ csrfToken, email, password, callbackUrl: base.href }),
    redirect: 'manual',
  })
  guardarCookies(login)
  const sessao = await chamar('GET', '/api/auth/session')
  assert.equal(sessao.dados?.user?.email, email, 'O administrador de teste precisa ter sessão')
}

const quarta = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
while (quarta.getUTCDay() !== 3) quarta.setUTCDate(quarta.getUTCDate() + 1)
function dia(semanas) {
  const data = new Date(quarta)
  data.setUTCDate(data.getUTCDate() + semanas * 7)
  return data.toISOString().slice(0, 10)
}
function pedido(dataServico, horaInicio = '08:30', duracaoMin = 60) {
  return {
    tipoServico: 'conserto', descricaoCustomizada: 'Serviço fictício de teste',
    dataServico, horaInicio, duracaoMin, clienteNome: marcador,
    clienteTelefone: '(81) 99999-9999', clienteEmail: '',
    clienteCidade: 'recife', clienteEndereco: 'Rua de Teste, 100',
  }
}
async function reservar(data, horario, duracao) {
  const r = await chamar('POST', '/api/agendamentos', pedido(data, horario, duracao))
  if (r.status === 200) ids.push(r.dados.agendamento.id)
  return r
}
async function status(id, status, admin = false) {
  return chamar('PATCH', '/api/' + (admin ? 'admin/' : '') + 'agendamentos/' + id, { status })
}
async function criar(data, horario, duracao) {
  const r = await reservar(data, horario, duracao)
  assert.equal(r.status, 200, JSON.stringify(r.dados))
  return r.dados.agendamento.id
}
async function disponivel(data, horario = '08:30') {
  const r = await chamar('GET', '/api/disponibilidade?data=' + data + '&duracao=60')
  assert.equal(r.status, 200)
  return r.dados.slotsDisponiveis.includes(horario)
}

try {
  await autenticar()
  const primeira = await criar(dia(0))
  assert.equal((await status(primeira, 'cancelado')).status, 200)
  assert.equal(await disponivel(dia(0)), true)
  const segunda = await criar(dia(0))
  for (const admin of [false, true]) {
    assert.equal((await status(primeira, 'confirmado', admin)).status, 409,
      'Não pode reativar por nenhuma das duas rotas')
  }
  assert.equal((await pool.query('SELECT status FROM agendamentos WHERE id = $1', [primeira])).rows[0].status,
    'cancelado')
  assert.equal((await status(segunda, 'cancelado', true)).status, 200)
  assert.equal((await status(primeira, 'confirmado')).status, 200)
  assert.equal(await disponivel(dia(0)), false)
  console.log('ok cancelamento libera e reativação respeita reservas nas duas rotas')

  const simultaneos = await Promise.all([reservar(dia(1)), reservar(dia(1))])
  assert.deepEqual(simultaneos.map(r => r.status).sort(), [200, 400])
  console.log('ok dois pedidos simultâneos: uma única reserva')

  const reativar = await criar(dia(2))
  assert.equal((await status(reativar, 'cancelado')).status, 200)
  const concorrentes = await Promise.all([reservar(dia(2)), status(reativar, 'pendente', true)])
  assert.equal(concorrentes.filter(r => r.status === 200).length, 1)
  assert.ok(concorrentes.every(r => [200, 400, 409].includes(r.status)))
  console.log('ok criação e reativação simultâneas: uma única reserva')

  const legado = await criar(dia(3))
  await pool.query('UPDATE agendamentos SET status = NULL WHERE id = $1', [legado])
  assert.equal(await disponivel(dia(3)), false)
  assert.equal((await reservar(dia(3))).status, 400)
  assert.equal((await reservar(dia(3), '09:30')).status, 400)
  assert.equal((await reservar(dia(3), '10:00')).status, 200)
  console.log('ok status nulo ocupa horário e intervalo entre reservas é preservado')

  const desativada = await criar(dia(4))
  assert.equal((await status(desativada, 'cancelado')).status, 200)
  bloqueios.push((await pool.query(
    'INSERT INTO bloqueios_agenda (data, dia_inteiro) VALUES ($1, true) RETURNING id', [dia(4)]
  )).rows[0].id)
  assert.equal((await status(desativada, 'confirmado')).status, 409)
  assert.equal((await reservar(dia(4))).status, 400)

  const bloqueada = await criar(dia(5))
  assert.equal((await status(bloqueada, 'cancelado')).status, 200)
  bloqueios.push((await pool.query(
    'INSERT INTO bloqueios_agenda (data, dia_inteiro, hora_inicio, hora_fim) VALUES ($1, false, $2, $3) RETURNING id',
    [dia(5), '09:45', '10:00']
  )).rows[0].id)
  assert.equal((await status(bloqueada, 'confirmado', true)).status, 409)
  console.log('ok bloqueios totais e parciais impedem reativação')

  const antiga = await criar(dia(6), '07:30', 30)
  assert.equal((await status(antiga, 'cancelado')).status, 200)
  for (const horario of ['08:30', '09:30', '10:30', '11:30']) await criar(dia(6), horario, 30)
  const ultimas = await Promise.all([reservar(dia(6), '12:30', 30), reservar(dia(6), '13:30', 30)])
  assert.deepEqual(ultimas.map(r => r.status).sort(), [200, 400])
  assert.equal((await status(antiga, 'confirmado')).status, 409)
  console.log('ok capacidade diária é preservada com pedidos concorrentes e reativação')
} finally {
  // Marcador exclusivo também cobre um pedido gravado cuja resposta tenha falhado.
  await pool.query('DELETE FROM agendamentos WHERE cliente_nome = $1', [marcador])
  if (bloqueios.length) await pool.query('DELETE FROM bloqueios_agenda WHERE id = ANY($1::int[])', [bloqueios])
  if (adminId) await pool.query('DELETE FROM admins WHERE id = $1', [adminId])
  await pool.end()
}
