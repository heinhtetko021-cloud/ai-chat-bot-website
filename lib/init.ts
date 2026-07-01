let initialized = false

export async function initializeApp() {
  if (initialized) return

  try {
    const { runMigrations } = await import('./db/migrate')
    await runMigrations()
    initialized = true
  } catch (error) {
    console.error('[v0] Failed to initialize app:', error)
    // Don't throw, let the app continue
  }
}
