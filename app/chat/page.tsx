'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ChatRootPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const createNewConversation = async () => {
      try {
        const response = await fetch('/api/conversations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: 'New Conversation' }),
        })

        if (response.ok) {
          const conversation = await response.json()
          router.push(`/chat/${conversation.id}`)
        } else {
          setLoading(false)
        }
      } catch (error) {
        console.error('[v0] Error creating conversation:', error)
        setLoading(false)
      }
    }

    createNewConversation()
  }, [router])

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-400">Creating new conversation...</p>
      </div>
    </div>
  )
}
