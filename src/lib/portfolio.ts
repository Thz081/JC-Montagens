import { and, desc, eq, isNotNull } from 'drizzle-orm'
import { db } from '@/lib/db'
import { portfolio } from '@/lib/db/schema'

export type Trabalho = typeof portfolio.$inferSelect

const publicado = and(eq(portfolio.ativo, true), isNotNull(portfolio.fotoDestaque))

/** Lista os trabalhos com foto. Sem banco, o site continua no ar e a lista fica vazia. */
export async function listarTrabalhos(limite = 60): Promise<Trabalho[]> {
  try {
    return await db
      .select()
      .from(portfolio)
      .where(publicado)
      .orderBy(desc(portfolio.destaque), desc(portfolio.id))
      .limit(limite)
  } catch {
    console.error('Não foi possível carregar o portfólio')
    return []
  }
}

export async function buscarTrabalho(slug: string): Promise<Trabalho | null> {
  const [trabalho] = await db
    .select()
    .from(portfolio)
    .where(and(publicado, eq(portfolio.slug, slug)))
    .limit(1)
  return trabalho ?? null
}
