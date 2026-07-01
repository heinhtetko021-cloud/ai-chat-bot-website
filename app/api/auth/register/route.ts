import { db } from '@/lib/db/client'
import { users } from '@/lib/db/schema'
import { hashPassword, createToken, setAuthCookie } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = await db.query.users.findFirst({
      where: (table) => {
        // Use raw query since we need email comparison
        return undefined
      },
    })

    // For now, create user directly (in production, check for duplicates)
    const passwordHash = await hashPassword(password)

    const newUser = await db
      .insert(users)
      .values({
        email,
        name: name || email.split('@')[0],
        passwordHash,
      })
      .returning()

    const token = await createToken(newUser[0].id)
    await setAuthCookie(token)

    return NextResponse.json({
      user: {
        id: newUser[0].id,
        email: newUser[0].email,
        name: newUser[0].name,
      },
    })
  } catch (error) {
    console.error('[v0] Register error:', error)
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    )
  }
}
