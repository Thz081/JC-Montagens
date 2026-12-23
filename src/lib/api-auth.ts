import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'

/**
 * Confere a sessão antes de uma ação administrativa.
 * Devolve a resposta 401 quando não há sessão e null quando o acesso é permitido.
 */
export async function exigirAdmin(): Promise<NextResponse | null> {
  const session = await auth()
  if (session?.user) return null
  return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
}

/** Lê o id da rota e recusa valores que não sejam inteiros positivos. */
export function lerId(valor: string): number | null {
  return /^[1-9]\d{0,9}$/.test(valor) ? Number(valor) : null
}
