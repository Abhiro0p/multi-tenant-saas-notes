import { prisma } from './db'
import { Tenant, PlanType } from '@prisma/client'

export async function getTenantBySlug(slug: string): Promise<Tenant | null> {
  try {
    return await prisma.tenant.findUnique({
      where: { slug }
    })
  } catch (error) {
    console.error('Error fetching tenant:', error)
    return null
  }
}

export async function createTenant(name: string, slug: string): Promise<Tenant | null> {
  try {
    return await prisma.tenant.create({
      data: {
        name,
        slug,
        planType: 'FREE'
      }
    })
  } catch (error) {
    console.error('Error creating tenant:', error)
    return null
  }
}

export async function upgradeTenantPlan(tenantId: string): Promise<boolean> {
  try {
    await prisma.tenant.update({
      where: { id: tenantId },
      data: { planType: 'PRO' }
    })
    return true
  } catch (error) {
    console.error('Error upgrading tenant plan:', error)
    return false
  }
}

export async function getTenantStats(tenantId: string) {
  try {
    const [noteCount, userCount, tenant] = await Promise.all([
      prisma.note.count({ where: { tenantId } }),
      prisma.user.count({ where: { tenantId } }),
      prisma.tenant.findUnique({ where: { id: tenantId } })
    ])

    return {
      noteCount,
      userCount,
      planType: tenant?.planType,
      canCreateNotes: tenant?.planType === 'PRO' || noteCount < 3
    }
  } catch (error) {
    console.error('Error fetching tenant stats:', error)
    return null
  }
}