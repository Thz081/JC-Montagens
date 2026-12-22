// Rate limiting using in-memory store
// Redis é opcional - usar apenas se REDIS_URL estiver configurado

interface RateLimitConfig {
  maxRequests: number
  windowSeconds: number
}

const LIMITS: Record<string, RateLimitConfig> = {
  contato: { maxRequests: 3, windowSeconds: 600 },       // 3 req / 10 min
  agendamento: { maxRequests: 5, windowSeconds: 1800 },  // 5 req / 30 min
  avaliacao: { maxRequests: 3, windowSeconds: 600 },     // 3 req / 10 min
  login: { maxRequests: 5, windowSeconds: 900 },         // 5 req / 15 min
  geral: { maxRequests: 60, windowSeconds: 60 },         // 60 req / 1 min
}

// In-memory store
const memoryStore = new Map<string, { count: number; resetAt: number }>()

export async function checkRateLimit(
  ip: string,
  type: keyof typeof LIMITS = 'geral'
): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
  const config = LIMITS[type] || LIMITS.geral
  const key = `rl:${type}:${ip}`
  const now = Date.now()

  // Usar in-memory store
  const entry = memoryStore.get(key)
  if (!entry || entry.resetAt < now) {
    memoryStore.set(key, { count: 1, resetAt: now + config.windowSeconds * 1000 })
    return {
      allowed: true,
      remaining: config.maxRequests - 1,
      resetAt: now + config.windowSeconds * 1000,
    }
  }

  if (entry.count >= config.maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt }
  }

  entry.count++
  return {
    allowed: true,
    remaining: config.maxRequests - entry.count,
    resetAt: entry.resetAt,
  }
}

export function getClientIP(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip') || '127.0.0.1'
}
