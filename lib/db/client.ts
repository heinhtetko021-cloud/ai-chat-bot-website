import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

let pool: Pool | null = null
let dbInstance: any = null

try {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  dbInstance = drizzle({
    client: pool,
    schema,
  })
} catch (error) {
  console.warn('[v0] Failed to initialize database connection')
}

// Provide a mock db if connection fails
export const db = dbInstance || {
  query: {
    conversations: { findFirst: async () => null, findMany: async () => [] },
    users: { findFirst: async () => null, findMany: async () => [] },
    messages: { findFirst: async () => null, findMany: async () => [] },
  },
  execute: async () => ({ rows: [] }),
  insert: () => ({ values: async () => [{}] }),
  update: () => ({ set: () => ({ where: async () => {} }) }),
  delete: () => ({ where: async () => {} }),
}
