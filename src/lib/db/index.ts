import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // As datas são lidas como UTC, então o banco precisa gravar em UTC.
  options: '-c timezone=UTC',
})

export const db = drizzle(pool, { schema })
export type DB = typeof db
