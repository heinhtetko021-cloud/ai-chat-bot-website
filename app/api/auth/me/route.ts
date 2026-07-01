import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db/client'
import { eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    // Fetch full user details
    const result = await db.execute(
      `SELECT id, email, name FROM users WHERE id = $1 LIMIT 1`,
      [user.userId]
    )

    if (!result.rows || result.rows.length === 0) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    const foundUser = result.rows[0] as any

    return NextResponse.json({
      user: {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
      },
    })
  } catch (error) {
    console.error('[v0] Get user error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    )
  }
}
