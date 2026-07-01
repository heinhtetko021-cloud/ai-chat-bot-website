import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db/client'
import { conversations, messages } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { id } = await params

    // Verify conversation belongs to user
    const conversation = await db.query.conversations.findFirst({
      where: (conv) =>
        eq(conv.id, id) && eq(conv.userId, user.userId),
      with: {
        messages: true,
      },
    })

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(conversation)
  } catch (error) {
    console.error('[v0] Get conversation error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch conversation' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { id } = await params

    // Verify conversation belongs to user
    const conversation = await db.query.conversations.findFirst({
      where: (conv) =>
        eq(conv.id, id) && eq(conv.userId, user.userId),
    })

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      )
    }

    await db.delete(conversations).where(eq(conversations.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[v0] Delete conversation error:', error)
    return NextResponse.json(
      { error: 'Failed to delete conversation' },
      { status: 500 }
    )
  }
}
