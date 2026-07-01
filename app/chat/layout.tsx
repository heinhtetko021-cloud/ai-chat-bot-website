import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chat - AI Bot',
  description: 'Chat with your AI assistant',
}

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
