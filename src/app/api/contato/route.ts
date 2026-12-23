import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { contatos } from '@/lib/db/schema'
import { desc } from 'drizzle-orm'
import { exigirAdmin } from '@/lib/api-auth'
import { escaparHtml } from '@/lib/html'
import { checkRateLimit, getClientIP } from '@/lib/rateLimit'

const contatoSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100),
  telefone: z.string().min(10, 'Telefone inválido').max(20),
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  mensagem: z.string().max(1000).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIP(req)
    const { allowed } = await checkRateLimit(ip, 'contato')
    if (!allowed) {
      return NextResponse.json(
        { error: 'Muitas tentativas. Aguarde alguns minutos.' },
        { status: 429 }
      )
    }

    const body = await req.json()
    const data = contatoSchema.parse(body)

    await db.insert(contatos).values({
      nome: data.nome,
      telefone: data.telefone,
      email: data.email || null,
      mensagem: data.mensagem || null,
    })

    // Apenas se RESEND_API_KEY estiver configurada
    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import('resend')
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: 'JC Montagem <contato@jcmontagemdemoveis.com>',
        to: ['contato@jcmontagemdemoveis.com'],
        subject: `Novo contato: ${data.nome}`,
        html: `
          <h2>Novo contato recebido</h2>
          <p><strong>Nome:</strong> ${escaparHtml(data.nome)}</p>
          <p><strong>Telefone:</strong> ${escaparHtml(data.telefone)}</p>
          <p><strong>Email:</strong> ${escaparHtml(data.email || 'não informado')}</p>
          <p><strong>Mensagem:</strong> ${escaparHtml(data.mensagem || 'não informada')}</p>
        `,
      }).catch(() => {}) // falha silenciosa se Resend não configurado
    }

    return NextResponse.json({ success: true, message: 'Mensagem enviada com sucesso!' })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message || 'Dados inválidos' },
        { status: 400 }
      )
    }
    console.error('Contato API error:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  try {
    const negado = await exigirAdmin()
    if (negado) return negado

    const results = await db.select().from(contatos).orderBy(desc(contatos.criadoEm))
    return NextResponse.json({ data: results })
  } catch (error) {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
