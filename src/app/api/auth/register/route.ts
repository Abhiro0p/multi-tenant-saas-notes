import { NextRequest, NextResponse } from 'next/server'
import { registerUser } from '@/lib/auth'
import { validateEmail, validatePassword } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const { email, password, tenantSlug, role } = await request.json()

    // Validate input
    if (!email || !password || !tenantSlug) {
      return NextResponse.json(
        { error: 'Email, password, and tenant are required' },
        { status: 400 }
      )
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    const passwordValidation = validatePassword(password)
    if (!passwordValidation.isValid) {
      return NextResponse.json(
        { error: passwordValidation.errors.join(', ') },
        { status: 400 }
      )
    }

    // Register user
    const result = await registerUser({ 
      email, 
      password, 
      tenantSlug, 
      role: role || 'MEMBER' 
    })

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      )
    }

    // Set secure HTTP-only cookie
    const response = NextResponse.json({
      message: 'Registration successful',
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
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}