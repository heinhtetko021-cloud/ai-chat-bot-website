import Link from 'next/link'
import { ArrowRight, MessageCircle, Zap, Lock } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-2xl font-bold text-white">
            <MessageCircle size={28} className="text-blue-600" />
            <span>AI Bot</span>
          </div>
          <div className="flex gap-4">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-gray-300 hover:text-white transition"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
          Your Personal AI Assistant
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Chat with a powerful AI model that understands context, answers questions, and helps you get things done faster.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/auth/register"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg flex items-center gap-2 transition"
          >
            Get Started
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/auth/login"
            className="px-8 py-3 border border-gray-700 text-white font-medium rounded-lg hover:bg-gray-800 transition"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-white mb-16 text-center">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition">
            <Zap className="text-blue-600 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Lightning Fast</h3>
            <p className="text-gray-400">
              Get instant responses powered by advanced AI models for real-time conversations.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition">
            <MessageCircle className="text-blue-600 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Natural Conversations</h3>
            <p className="text-gray-400">
              Chat naturally with an AI that understands context and provides relevant answers.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition">
            <Lock className="text-blue-600 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Private & Secure</h3>
            <p className="text-gray-400">
              Your conversations are encrypted and stored securely. Your privacy is our priority.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-12">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Experience AI?</h2>
          <p className="text-blue-100 mb-6">
            Join thousands of users who are already using our AI bot to enhance their productivity.
          </p>
          <Link
            href="/auth/register"
            className="inline-block px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition"
          >
            Start Chatting Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400">
          <p>&copy; 2024 AI Bot. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
