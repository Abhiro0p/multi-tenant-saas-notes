import { prisma } from './db'
import { PlanType } from '@prisma/client'

export interface PlanLimits {
  maxNotes: number | null // null means unlimited
  maxUsers: number | null
  features: string[]
}

export const PLAN_LIMITS: Record<PlanType, PlanLimits> = {
  FREE: {
    maxNotes: 3,
    maxUsers: null, // unlimited users
    features: ['Basic notes', 'User management']
  },
  PRO: {
    maxNotes: null, // unlimited notes
    maxUsers: null,
    features: ['Unlimited notes', 'Advanced features', 'Priority support']
  }
}

export async function checkPlanLimits(tenantId: string, action: 'CREATE_NOTE' | 'CREATE_USER') {
  const tenant = await prisma.tenant.findUnique({
    where: { id: tenantId }
  })

  if (!tenant) {
    throw new Error('Tenant not found')
  }

  const limits = PLAN_LIMITS[tenant.planType]

  switch (action) {
    case 'CREATE_NOTE':
      if (limits.maxNotes === null) return true // unlimited

      const noteCount = await prisma.note.count({
        where: { tenantId }
      })

      return noteCount < limits.maxNotes

    case 'CREATE_USER':
      if (limits.maxUsers === null) return true // unlimited

      const userCount = await prisma.user.count({
        where: { tenantId }
      })

      return userCount < limits.maxUsers

    default:
      return true
  }
}

export async function upgradeTenant(tenantId: string, newPlan: PlanType) {
  try {
    const updatedTenant = await prisma.tenant.update({
      where: { id: tenantId },
      data: { planType: newPlan }
    })

    return { success: true, tenant: updatedTenant }
  } catch (error) {
    console.error('Error upgrading tenant:', error)
    return { success: false, error: 'Failed to upgrade tenant' }
  }
}