import { db } from './client'

export async function runMigrations() {
  try {
    if (!process.env.DATABASE_URL) {
      console.warn('[v0] DATABASE_URL not set. Skipping migrations.')
      return
    }

    console.log('[v0] Running database migrations...')

    // Create users table
    await db.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email TEXT UNIQUE NOT NULL,
        name TEXT,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      )
    `)

    // Create conversations table
    await db.execute(`
      CREATE TABLE IF NOT EXISTS conversations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL,
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      )
    `)

    // Create index on conversations.user_id
    await db.execute(`
      CREATE INDEX IF NOT EXISTS conversations_user_id_idx ON conversations(user_id)
    `)

    // Create messages table
    await db.execute(`
      CREATE TABLE IF NOT EXISTS messages (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
        role TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      )
    `)

    // Create index on messages.conversation_id
    await db.execute(`
      CREATE INDEX IF NOT EXISTS messages_conversation_id_idx ON messages(conversation_id)
    `)

    console.log('[v0] Database migrations completed successfully!')
  } catch (error) {
    console.warn('[v0] Migrations skipped (database connection not available):', (error as Error).message)
    // Don't throw - allow app to run without database
  }
}
