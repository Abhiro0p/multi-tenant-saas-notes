export const PLAN_NAMES = {
  FREE: 'Free',
  PRO: 'Pro'
} as const

export const PLAN_LIMITS = {
  FREE: {
    maxNotes: 3,
    maxUsers: null,
    features: ['Basic notes', 'User management']
  },
  PRO: {
    maxNotes: null,
    maxUsers: null,
    features: ['Unlimited notes', 'Advanced features', 'Priority support']
  }
} as const

export const USER_ROLES = {
  ADMIN: 'Admin',
  MEMBER: 'Member'
} as const

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout'
  },
  NOTES: {
    LIST: '/api/notes',
    CREATE: '/api/notes',
    GET: '/api/notes',
    UPDATE: '/api/notes',
    DELETE: '/api/notes'
  },
  TENANTS: {
    UPGRADE: '/api/tenants'
  },
  HEALTH: '/api/health'
} as const