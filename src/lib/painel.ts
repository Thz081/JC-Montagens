export interface Resposta<T> {
  ok: boolean
  data?: T
  error?: string
  /** Mensagem de cada campo recusado pelo servidor. */
  campos?: Record<string, string>
  emUso?: boolean
}

/** Chama a API do painel e sempre devolve uma mensagem que dá para mostrar. */
export async function pedir<T>(caminho: string, metodo = 'GET', corpo?: unknown): Promise<Resposta<T>> {
  try {
    const res = await fetch(caminho, {
      method: metodo,
      headers: corpo ? { 'Content-Type': 'application/json' } : undefined,
      body: corpo ? JSON.stringify(corpo) : undefined,
    })
    const dados = await res.json().catch(() => ({}))
    if (res.ok) return { ok: true, data: dados.data }
    if (res.status === 401) return { ok: false, error: 'Sua sessão terminou. Entre de novo para continuar.' }
    return { ...dados, ok: false, error: dados.error ?? 'O servidor não respondeu direito. Tente novamente.' }
  } catch {
    return { ok: false, error: 'Sem conexão com o servidor. Tente novamente.' }
  }
}
