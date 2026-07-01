'use client'

import { Send } from 'lucide-react'
import { useRef, KeyboardEvent } from 'react'

interface ChatInputProps {
  onSubmit: (message: string) => void
  disabled?: boolean
}

export function ChatInput({ onSubmit, disabled }: ChatInputProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = () => {
    const message = inputRef.current?.value.trim()
    if (message && !disabled) {
      onSubmit(message)
      if (inputRef.current) {
        inputRef.current.value = ''
        inputRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Don't submit if IME is composing
    if (e.nativeEvent.isComposing) return
    // Safari Desktop has unreliable final composition event, treat 229 as composing
    if (e.keyCode === 229) return

    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleInput = () => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto'
      inputRef.current.style.height = `${Math.min(inputRef.current.scrollHeight, 120)}px`
    }
  }

  return (
    <div className="border-t border-gray-800 bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto flex gap-3">
        <textarea
          ref={inputRef}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          placeholder="Send a message..."
          disabled={disabled}
          rows={1}
          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
        />
        <button
          onClick={handleSubmit}
          disabled={disabled}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg p-2 transition"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  )
}
