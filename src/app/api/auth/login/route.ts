import { NextRequest, NextResponse } from 'next/server'
import { authenticateUser } from '@/lib/auth'
import { getTenantBySlug } from '@/lib/tenant'

export async function POST(request: NextRequest) {
  try {
    const { email, password, tenantSlug } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Authenticate user
    const result = await authenticateUser({ email, password, tenantSlug })

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 401 }
      )
    }

    // Set secure HTTP-only cookie
    const response = NextResponse.json({
      message: 'Login successful',
      user: {
        id: result.user!.id,
        email: result.user!.email,
        role: result.user!.role,
        tenant: {
          id: result.user!.tenant.id,
          slug: result.user!.tenant.slug,
          name: result.user!.tenant.name,
          planType: result.user!.tenant.planType
        }
      }
    })

    // Set auth token cookie
    response.cookies.set('authToken', result.token!, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/'
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 })
}