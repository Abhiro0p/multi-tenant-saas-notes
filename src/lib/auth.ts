import bcrypt from 'bcryptjs'
import { prisma } from './db'
import { signJWT } from './jwt'
import { User, Tenant } from '@prisma/client'

export interface LoginCredentials {
  email: string
  password: string
  tenantSlug?: string
}

export interface RegisterData {
  email: string
  password: string
  tenantSlug: string
  role?: 'ADMIN' | 'MEMBER'
}

export interface AuthResult {
  success: boolean
  token?: string
  user?: User & { tenant: Tenant }
  error?: string
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function authenticateUser({ email, password, tenantSlug }: LoginCredentials): Promise<AuthResult> {
  try {
    // Find user with tenant
    const user = await prisma.user.findUnique({
      where: { email },
      include: { tenant: true }
    })

    if (!user) {
      return { success: false, error: 'Invalid credentials' }
    }

    // Verify tenant if specified
    if (tenantSlug && user.tenant.slug !== tenantSlug) {
      return { success: false, error: 'Invalid tenant access' }
    }

    // Verify password
    const isValid = await verifyPassword(password, user.passwordHash)
    if (!isValid) {
      return { success: false, error: 'Invalid credentials' }
    }

    // Generate JWT token
    const token = signJWT({
      userId: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
      tenantSlug: user.tenant.slug,
    })

    return {
      success: true,
      token,
      user,
    }
  } catch (error) {
    console.error('Authentication error:', error)
    return { success: false, error: 'Authentication failed' }
  }
}

export async function registerUser({ email, password, tenantSlug, role = 'MEMBER' }: RegisterData): Promise<AuthResult> {
  try {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return { success: false, error: 'User already exists' }
    }

    // Find tenant
    const tenant = await prisma.tenant.findUnique({
      where: { slug: tenantSlug }
    })

    if (!tenant) {
      return { success: false, error: 'Invalid tenant' }
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        role,
        tenantId: tenant.id,
      },
      include: { tenant: true }
    })

    // Generate JWT token
    const token = signJWT({
      userId: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
      tenantSlug: user.tenant.slug,
    })

    return {
      success: true,
      token,
      user,
    }
  } catch (error) {
    console.error('Registration error:', error)
    return { success: false, error: 'Registration failed' }
  }
}