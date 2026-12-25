import { NextRequest } from 'next/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'

// Qualquer acesso ao banco sem sessão faz o teste falhar
const { acessoAoBanco } = vi.hoisted(() => ({ acessoAoBanco: vi.fn() }))
vi.mock('@/lib/auth', () => ({ auth: vi.fn(async () => null) }))
vi.mock('@/lib/db', () => ({
  db: new Proxy({}, { get: (_, metodo) => acessoAoBanco(metodo) }),
}))

type Rota = (req: NextRequest, contexto: { params: Promise<{ id: string }> }) => Promise<Response>
const contexto = { params: Promise.resolve({ id: '1' }) }

const rotas: [string, string, () => Promise<object>][] = [
  ['GET', 'agendamentos', () => import('@/app/api/agendamentos/route')],
  ['PATCH', 'agendamentos/1', () => import('@/app/api/agendamentos/[id]/route')],
  ['DELETE', 'agendamentos/1', () => import('@/app/api/agendamentos/[id]/route')],
  ['GET', 'avaliacoes', () => import('@/app/api/avaliacoes/route')],
  ['PATCH', 'avaliacoes/1', () => import('@/app/api/avaliacoes/[id]/route')],
  ['DELETE', 'avaliacoes/1', () => import('@/app/api/avaliacoes/[id]/route')],
  ['POST', 'avaliacoes/import', () => import('@/app/api/avaliacoes/import/route')],
  ['GET', 'contato', () => import('@/app/api/contato/route')],
  ['POST', 'moveis', () => import('@/app/api/moveis/route')],
  ['POST', 'portfolio', () => import('@/app/api/portfolio/route')],
  ['DELETE', 'admin/portfolio/1', () => import('@/app/api/admin/portfolio/[id]/route')],
  ['POST', 'blog', () => import('@/app/api/blog/route')],
  ['GET', 'admin/configuracoes', () => import('@/app/api/admin/configuracoes/route')],
  ['POST', 'admin/configuracoes', () => import('@/app/api/admin/configuracoes/route')],
  ['PATCH', 'admin/contatos/1', () => import('@/app/api/admin/contatos/[id]/route')],
  ['GET', 'admin/moveis', () => import('@/app/api/admin/moveis/route')],
  ['POST', 'admin/moveis', () => import('@/app/api/admin/moveis/route')],
  ['PUT', 'admin/moveis/1', () => import('@/app/api/admin/moveis/[id]/route')],
  ['PATCH', 'admin/moveis/1', () => import('@/app/api/admin/moveis/[id]/route')],
  ['DELETE', 'admin/moveis/1', () => import('@/app/api/admin/moveis/[id]/route')],
  ['GET', 'admin/servicos', () => import('@/app/api/admin/servicos/route')],
  ['POST', 'admin/servicos', () => import('@/app/api/admin/servicos/route')],
  ['PUT', 'admin/servicos/1', () => import('@/app/api/admin/servicos/[id]/route')],
  ['PATCH', 'admin/servicos/1', () => import('@/app/api/admin/servicos/[id]/route')],
  ['DELETE', 'admin/servicos/1', () => import('@/app/api/admin/servicos/[id]/route')],
]

describe('rotas administrativas sem sessão', () => {
  beforeEach(() => acessoAoBanco.mockClear())

  it.each(rotas)('%s /api/%s responde 401', async (metodo, caminho, carregar) => {
    const rota = ((await carregar()) as Record<string, Rota>)[metodo]
    const req = new NextRequest(`http://localhost/api/${caminho}`, {
      method: metodo,
      body: metodo === 'GET' || metodo === 'DELETE' ? undefined : '{}',
    })

    expect((await rota(req, contexto)).status).toBe(401)
    expect(acessoAoBanco).not.toHaveBeenCalled()
  })
})
