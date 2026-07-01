import { streamText } from 'ai'
import { openai } from '@ai-sdk/openai'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db/client'
import { messages as messagesTable, conversations } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { messages, conversationId } = await request.json()

    if (!messages || !Array.isArray(messages)) {
      return new Response('Invalid request', { status: 400 })
    }

    // Verify conversation belongs to user
    const conversation = await db.query.conversations.findFirst({
      where: (conv) =>
        eq(conv.id, conversationId) && eq(conv.userId, user.userId),
    })

    if (!conversation) {
      return new Response('Conversation not found', { status: 404 })
    }

    // Save user message
    const userMessage = messages[messages.length - 1]
    await db.insert(messagesTable).values({
      conversationId,
      role: 'user',
      content: userMessage.content,
    })

    // Stream AI response
    const result = streamText({
      model: openai('gpt-4o-mini'),
      system:
        'You are a helpful AI assistant. Answer questions thoroughly and clearly.',
      messages: messages.map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      })),
    })

    // Capture the full response for saving to DB
    let fullResponse = ''

    const stream = result.toAIStream({
      async onFinal(completion) {
        // Save assistant message
        await db.insert(messagesTable).values({
          conversationId,
          role: 'assistant',
          content: completion,
        })

        // Update conversation timestamp
        await db
          .update(conversations)
          .set({ updatedAt: new Date() })
          .where(eq(conversations.id, conversationId))
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    })
  } catch (error) {
    console.error('[v0] Chat API error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
