'use client'

import { useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Sidebar } from '@/components/sidebar'
import { Message } from '@/components/message'
import { ChatInput } from '@/components/chat-input'
import useSWR from 'swr'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: string
}

interface Conversation {
  id: string
  title: string
  messages: Message[]
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const conversationId = params.id as string
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { data: conversation } = useSWR<Conversation>(
    conversationId ? `/api/conversations/${conversationId}` : null,
    fetcher
  )

  // Load messages when conversation changes
  useEffect(() => {
    if (conversation?.messages) {
      setMessages(conversation.messages)
    }
  }, [conversation?.messages])

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/')
  }

  const handleSendMessage = async (content: string) => {
    try {
      setError(null)
      setIsLoading(true)

      // Add user message immediately
      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content,
        createdAt: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, userMessage])

      // Stream AI response
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            ...messages,
            userMessage,
          ],
          conversationId,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        setError(errorData.error || 'Failed to get response')
        setIsLoading(false)
        return
      }

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let assistantMessage = ''
      let buffer = ''

      // Add placeholder for assistant message
      const assistantId = (Date.now() + 1).toString()
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: 'assistant',
          content: '',
          createdAt: new Date().toISOString(),
        },
      ])

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })

          // Parse SSE format
          const lines = buffer.split('\n')
          buffer = lines[lines.length - 1]

          for (let i = 0; i < lines.length - 1; i++) {
            const line = lines[i]
            if (line.startsWith('data:')) {
              try {
                const data = JSON.parse(line.slice(5).trim())
                if (data.type === 'text-delta') {
                  assistantMessage += data.text || ''
                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === assistantId
                        ? { ...msg, content: assistantMessage }
                        : msg
                    )
                  )
                }
              } catch (e) {
                // Ignore parse errors
              }
            }
          }
        }
      }

      setIsLoading(false)
    } catch (err) {
      console.error('[v0] Send message error:', err)
      setError('Failed to send message. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar currentConversationId={conversationId} onLogout={handleLogout} />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-800 bg-gray-900 px-6 py-4">
          <h1 className="text-white text-lg font-medium">{conversation?.title || 'Chat'}</h1>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-2">Start a Conversation</h2>
                <p className="text-gray-400">Ask me anything and I&apos;ll help you out!</p>
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <Message key={msg.id} role={msg.role} content={msg.content} />
          ))}

          {error && (
            <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <ChatInput onSubmit={handleSendMessage} disabled={isLoading} />
      </div>
    </div>
  )
}
