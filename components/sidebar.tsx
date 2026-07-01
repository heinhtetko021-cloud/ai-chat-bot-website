'use client'

import { Plus, Trash2, LogOut } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import useSWR from 'swr'

interface Conversation {
  id: string
  title: string
  updatedAt: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function Sidebar({
  currentConversationId,
  onLogout,
}: {
  currentConversationId?: string
  onLogout: () => void
}) {
  const { data: conversations, mutate } = useSWR<Conversation[]>(
    '/api/conversations',
    fetcher
  )

  const createNewConversation = async () => {
    try {
      const response = await fetch('/api/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'New Conversation' }),
      })
      if (response.ok) {
        const newConv = await response.json()
        mutate()
        window.location.href = `/chat/${newConv.id}`
      }
    } catch (error) {
      console.error('[v0] Error creating conversation:', error)
    }
  }

  const deleteConversation = async (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    if (confirm('Are you sure you want to delete this conversation?')) {
      try {
        await fetch(`/api/conversations/${id}`, { method: 'DELETE' })
        mutate()
      } catch (error) {
        console.error('[v0] Error deleting conversation:', error)
      }
    }
  }

  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <button
          onClick={createNewConversation}
          className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition"
        >
          <Plus size={18} />
          <span>New Chat</span>
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {conversations?.map((conv) => (
          <Link
            key={conv.id}
            href={`/chat/${conv.id}`}
            className={`block p-3 rounded-lg text-sm truncate transition ${
              currentConversationId === conv.id
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <div className="flex items-center justify-between gap-2 group">
              <span className="truncate flex-1">{conv.title}</span>
              <button
                onClick={(e) => deleteConversation(conv.id, e)}
                className="opacity-0 group-hover:opacity-100 transition p-1 hover:text-red-400"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 text-gray-400 hover:text-white transition py-2"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}
