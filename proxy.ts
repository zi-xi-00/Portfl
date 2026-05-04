import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getTokenFromRequest, verifyToken } from '@/lib/auth'

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Protect admin dashboard routes
  if (pathname.startsWith('/admin/dashboard') || pathname.startsWith('/admin/settings')) {
    const token = getTokenFromRequest(req)
    if (!token || !verifyToken(token)) {
      const url = req.nextUrl.clone()
      url.pathname = '/admin'
      url.searchParams.set('redirect', pathname)
      return NextResponse.redirect(url)
    }
  }

  // Protect admin API routes (except auth endpoints)
  if (
    pathname.startsWith('/api/') &&
    !pathname.startsWith('/api/auth/') &&
    !pathname.startsWith('/api/content')
  ) {
    const token = getTokenFromRequest(req)
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/dashboard/:path*', '/admin/settings/:path*', '/api/upload/:path*'],
}
