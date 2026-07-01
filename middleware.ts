import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

const secret = new TextEncoder().encode(
  process.env.BETTER_AUTH_SECRET || 'fallback-secret-key-for-development'
)

const publicRoutes = ['/', '/auth/login', '/auth/register']

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Skip middleware for public routes and API routes
  if (publicRoutes.includes(pathname) || pathname.startsWith('/api/auth/login') || pathname.startsWith('/api/auth/register')) {
    return NextResponse.next()
  }

  // Check if accessing protected routes
  if (pathname.startsWith('/chat') || pathname.startsWith('/api')) {
    const token = request.cookies.get('auth')?.value

    if (!token) {
      // Redirect to login if accessing protected route without token
      if (pathname.startsWith('/chat')) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
      await jwtVerify(token, secret)
      return NextResponse.next()
    } catch (error) {
      // Invalid token
      if (pathname.startsWith('/chat')) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.*|apple-icon.*).*)',
  ],
}
