import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db/client'
import { conversations } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const userConversations = await db.query.conversations.findMany({
      where: (conv) => eq(conv.userId, user.userId),
      orderBy: (conv) => conv.updatedAt,
    })

    return NextResponse.json(userConversations)
  } catch (error) {
    console.error('[v0] Get conversations error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch conversations' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { title } = await request.json()

    const newConversation = await db
      .insert(conversations)
      .values({
        userId: user.userId,
        title: title || 'New Conversation',
      })
      .returning()

    return NextResponse.json(newConversation[0])
  } catch (error) {
    console.error('[v0] Create conversation error:', error)
    return NextResponse.json(
      { error: 'Failed to create conversation' },
      { status: 500 }
    )
  }
}
