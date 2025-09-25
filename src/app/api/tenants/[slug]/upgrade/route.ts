import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { verifyJWT } from '@/lib/jwt'
import { upgradeTenant } from '@/lib/subscription'

export async function POST(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    // Get auth token
    const token = request.cookies.get('authToken')?.value
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify JWT and get user info
    const payload = await verifyJWT(token)
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    // Check if user is admin
    if (payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
    }

    // Find tenant
    const tenant = await prisma.tenant.findUnique({
      where: { slug: params.slug }
    })

    if (!tenant) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 })
    }

    // Check if user belongs to this tenant
    if (tenant.id !== payload.tenantId) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    // Check if already Pro
    if (tenant.planType === 'PRO') {
      return NextResponse.json({ error: 'Already on Pro plan' }, { status: 400 })
    }

    // Upgrade tenant
    const result = await upgradeTenant(tenant.id, 'PRO')

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Tenant upgraded successfully',
      tenant: result.tenant
    })
  } catch (error) {
    console.error('Error upgrading tenant:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}