import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import bcrypt from 'bcryptjs'
import * as dotenv from 'dotenv'
import { admins, moveis, configuracoes } from './schema'

dotenv.config({ path: '.env.local' })

async function main() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  const db = drizzle(pool)

  console.log('Seeding database...')

  // Create admin user from environment
  const adminEmail = process.env.SEED_ADMIN_EMAIL
  const adminPassword = process.env.SEED_ADMIN_PASSWORD
  if (!adminEmail || !adminPassword) throw new Error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD before seeding')
  const hashedPassword = await bcrypt.hash(adminPassword, 12)
  await db.insert(admins).values({ nome: 'Administrador', email: adminEmail, senhaHash: hashedPassword, ativo: true })
  console.log('Admin user created')
  // Seed sample furniture
  const moveisData = [
    { nome: 'Guarda-roupa 2 portas', slug: 'guarda-roupa-2-portas', categoria: 'quarto' as const, precoMontagemDe: '50.00', tempoMontagemMin: 60, ativo: true, destaque: false },
    { nome: 'Guarda-roupa 4 portas', slug: 'guarda-roupa-4-portas', categoria: 'quarto' as const, precoMontagemDe: '80.00', tempoMontagemMin: 90, ativo: true, destaque: true },
    { nome: 'Guarda-roupa 6 portas', slug: 'guarda-roupa-6-portas', categoria: 'quarto' as const, precoMontagemDe: '120.00', tempoMontagemMin: 120, ativo: true, destaque: true },
    { nome: 'Cama solteiro', slug: 'cama-solteiro', categoria: 'quarto' as const, precoMontagemDe: '50.00', tempoMontagemMin: 45, ativo: true, destaque: false },
    { nome: 'Cama casal', slug: 'cama-casal', categoria: 'quarto' as const, precoMontagemDe: '60.00', tempoMontagemMin: 60, ativo: true, destaque: false },
    { nome: 'Rack para TV', slug: 'rack-tv', categoria: 'sala' as const, precoMontagemDe: '60.00', tempoMontagemMin: 60, ativo: true, destaque: false },
    { nome: 'Estante/Livreiro', slug: 'estante-livreiro', categoria: 'sala' as const, precoMontagemDe: '50.00', tempoMontagemMin: 60, ativo: true, destaque: false },
    { nome: 'Armário de cozinha', slug: 'armario-cozinha', categoria: 'cozinha' as const, precoMontagemDe: '80.00', tempoMontagemMin: 90, ativo: true, destaque: true },
    { nome: 'Mesa de escritório', slug: 'mesa-escritorio', categoria: 'escritorio' as const, precoMontagemDe: '60.00', tempoMontagemMin: 60, ativo: true, destaque: false },
  ]

  for (const movel of moveisData) {
    await db.insert(moveis).values(movel)
  }

  console.log('Sample furniture seeded!')

  // Avaliações devem ser cadastradas com dados reais; o seed não cria depoimentos.

  // Seed configurações iniciais
  const configKeys = [
    'logo_url',
    'sobre_foto_equipe_url',
    'montador_josinaldo_foto_url',
    'montador_thiago_foto_url',
    'sobre_titulo',
    'sobre_texto',
    'sobre_missao',
    'sobre_visao',
    'sobre_valores',
    'sobre_anos_experiencia',
    'sobre_clientes_atendidos',
  ]

  for (const chave of configKeys) {
    await db
      .insert(configuracoes)
      .values({ chave, valor: null, descricao: chave })
      .onConflictDoNothing()
  }

  console.log('Configurações iniciais seeded!')
  console.log('\nSeed complete!')
  await pool.end()
}

main().catch(console.error)
