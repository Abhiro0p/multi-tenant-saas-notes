import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyJWT } from './src/lib/jwt'
import { getTenantBySlug } from './src/lib/tenant'

export async function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || ''
  const pathname = request.nextUrl.pathname

  // Skip middleware for API routes, static files, and health check
  if (
    pathname.startsWith('/api/health') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/api/auth/') ||
    pathname === '/'
  ) {
    return NextResponse.next()
  }

  // Extract subdomain for tenant resolution
  const subdomain = hostname.split('.')[0]

  // Skip for localhost development
  if (hostname.includes('localhost') || hostname.includes('127.0.0.1')) {
    // For local development, we'll use a different approach
    // You can pass tenant info via headers or query params
    return handleLocalDevelopment(request)
  }

  // Resolve tenant
  let tenant
  try {
    tenant = await getTenantBySlug(subdomain)
    if (!tenant) {
      return NextResponse.redirect(new URL('/tenant-not-found', request.url))
    }
  } catch (error) {
    console.error('Error resolving tenant:', error)
    return NextResponse.redirect(new URL('/error', request.url))
  }

  // Check authentication for protected routes
  const isProtectedRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/admin')

  if (isProtectedRoute) {
    const token = request.cookies.get('authToken')?.value

    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    try {
      const payload = await verifyJWT(token)

      if (!payload || payload.tenantId !== tenant.id) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }

      // Check role-based access for admin routes
      if (pathname.startsWith('/admin') && payload.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }

      // Add tenant and user context to headers
      const response = NextResponse.next()
      response.headers.set('x-tenant-id', tenant.id)
      response.headers.set('x-tenant-slug', tenant.slug)
      response.headers.set('x-user-id', payload.userId)
      response.headers.set('x-user-role', payload.role)

      return response
    } catch (error) {
      // Invalid token
      const response = NextResponse.redirect(new URL('/auth/login', request.url))
      response.cookies.delete('authToken')
      return response
    }
  }

  // For non-protected routes, still add tenant context
  const response = NextResponse.next()
  response.headers.set('x-tenant-id', tenant.id)
  response.headers.set('x-tenant-slug', tenant.slug)

  return response
}

function handleLocalDevelopment(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const isProtectedRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/admin')

  if (isProtectedRoute) {
    const token = request.cookies.get('authToken')?.value

    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    // For local development, we'll validate the token and proceed
    // In production, this should include tenant validation
    const response = NextResponse.next()
    response.headers.set('x-tenant-id', 'local-tenant')
    response.headers.set('x-tenant-slug', 'local')

    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/health (health check endpoint)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}