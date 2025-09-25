import { sign, verify, decode, SignOptions } from 'jsonwebtoken'
import type { Secret } from 'jsonwebtoken'

export interface JWTPayload {
  userId: string
  email: string
  role: 'ADMIN' | 'MEMBER'
  tenantId: string
  tenantSlug: string
  iat?: number
  exp?: number
}

const JWT_SECRET_ENV = process.env.JWT_SECRET

if (!JWT_SECRET_ENV) {
  throw new Error('JWT_SECRET environment variable is required')
}

const JWT_SECRET: Secret = JWT_SECRET_ENV
// Convert string duration to seconds for TypeScript compatibility
const getExpiresInSeconds = (duration: string): number => {
  switch (duration) {
    case '1h': return 3600
    case '24h': return 86400
    case '7d': return 604800
    case '30d': return 2592000
    default: return 604800 // default to 7 days
  }
}
const JWT_EXPIRES_IN_SECONDS = getExpiresInSeconds(process.env.JWT_EXPIRES_IN || '7d')

export function signJWT(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
  return sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN_SECONDS,
  })
}

export function verifyJWT(token: string): Promise<JWTPayload | null> {
  return new Promise((resolve) => {
    verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        console.error('JWT verification failed:', err)
        resolve(null)
      } else {
        resolve(decoded as JWTPayload)
      }
    })
  })
}

export function decodeJWT(token: string): JWTPayload | null {
  try {
    const decoded = decode(token)
    
    if (!decoded || typeof decoded === 'string') {
      return null
    }
    
    return decoded as JWTPayload
  } catch (error) {
    console.error('JWT decode failed:', error)
    return null
  }
}