export interface User {
  id: string
  email: string
  role: 'ADMIN' | 'MEMBER'
  tenantId: string
  createdAt: string
  updatedAt: string
}

export interface Tenant {
  id: string
  slug: string
  name: string
  planType: 'FREE' | 'PRO'
  createdAt: string
  updatedAt: string
}

export interface Note {
  id: string
  title: string
  content: string
  userId: string
  tenantId: string
  createdAt: string
  updatedAt: string
  user?: User
  tenant?: Tenant
}

export interface AuthUser extends User {
  tenant: Tenant
}

export interface TenantStats {
  noteCount: number
  userCount: number
  planType: 'FREE' | 'PRO'
  canCreateNotes: boolean
}