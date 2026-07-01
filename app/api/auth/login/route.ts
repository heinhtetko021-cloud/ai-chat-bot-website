import { db } from '@/lib/db/client'
import { users } from '@/lib/db/schema'
import { verifyPassword, createToken, setAuthCookie } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { sql } from 'drizzle-orm'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Find user by email
    const user = await db.execute(
      sql`SELECT * FROM users WHERE email = ${email} LIMIT 1`
    )

    if (!user.rows || user.rows.length === 0) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const foundUser = user.rows[0] as any

    // Verify password
    const passwordValid = await verifyPassword(password, foundUser.password_hash)
    if (!passwordValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Create and set token
    const token = await createToken(foundUser.id)
    await setAuthCookie(token)

    return NextResponse.json({
      user: {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
      },
    })
  } catch (error) {
    console.error('[v0] Login error:', error)
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    )
  }
}
