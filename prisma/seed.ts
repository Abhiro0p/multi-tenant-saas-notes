import { PrismaClient, UserRole, PlanType } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create Tenants
  console.log('Creating tenants...')
  const acmeTenant = await prisma.tenant.upsert({
    where: { slug: 'acme' },
    update: {},
    create: {
      slug: 'acme',
      name: 'Acme Corp',
      planType: PlanType.FREE,
    },
  })

  const globexTenant = await prisma.tenant.upsert({
    where: { slug: 'globex' },
    update: {},
    create: {
      slug: 'globex',
      name: 'Globex Inc',
      planType: PlanType.PRO,
    },
  })

  console.log('✅ Tenants created')

  // Create Users
  console.log('Creating users...')
  const passwordHash = await bcrypt.hash('password', 12)

  // Acme users
  const acmeAdmin = await prisma.user.upsert({
    where: { email: 'admin@acme.test' },
    update: {},
    create: {
      email: 'admin@acme.test',
      passwordHash,
      role: UserRole.ADMIN,
      tenantId: acmeTenant.id,
    },
  })

  const acmeUser = await prisma.user.upsert({
    where: { email: 'user@acme.test' },
    update: {},
    create: {
      email: 'user@acme.test',
      passwordHash,
      role: UserRole.MEMBER,
      tenantId: acmeTenant.id,
    },
  })

  // Globex users
  const globexAdmin = await prisma.user.upsert({
    where: { email: 'admin@globex.test' },
    update: {},
    create: {
      email: 'admin@globex.test',
      passwordHash,
      role: UserRole.ADMIN,
      tenantId: globexTenant.id,
    },
  })

  const globexUser = await prisma.user.upsert({
    where: { email: 'user@globex.test' },
    update: {},
    create: {
      email: 'user@globex.test',
      passwordHash,
      role: UserRole.MEMBER,
      tenantId: globexTenant.id,
    },
  })

  console.log('✅ Users created')

  // Create Sample Notes
  console.log('Creating sample notes...')

  // Acme notes (limited to 3 for FREE plan demonstration)
  await prisma.note.upsert({
    where: {
      id: 'acme-note-1'
    },
    update: {},
    create: {
      id: 'acme-note-1',
      title: 'Welcome to Acme Corp',
      content: 'This is your first note in the Acme organization. You can create, edit, and delete notes here.',
      userId: acmeAdmin.id,
      tenantId: acmeTenant.id,
    },
  })

  await prisma.note.upsert({
    where: {
      id: 'acme-note-2'
    },
    update: {},
    create: {
      id: 'acme-note-2',
      title: 'Project Planning',
      content: 'Project planning notes for Q1 2024. Remember to update the roadmap and coordinate with the development team.',
      userId: acmeUser.id,
      tenantId: acmeTenant.id,
    },
  })

  await prisma.note.upsert({
    where: {
      id: 'acme-note-3'
    },
    update: {},
    create: {
      id: 'acme-note-3',
      title: 'Meeting Notes',
      content: 'Weekly team meeting notes. Discussed project timeline and resource allocation.',
      userId: acmeAdmin.id,
      tenantId: acmeTenant.id,
    },
  })

  // Globex notes (unlimited for PRO plan)
  await prisma.note.upsert({
    where: {
      id: 'globex-note-1'
    },
    update: {},
    create: {
      id: 'globex-note-1',
      title: 'Globex Inc Overview',
      content: 'Welcome to Globex Inc! As a Pro plan subscriber, you have unlimited notes and advanced features.',
      userId: globexAdmin.id,
      tenantId: globexTenant.id,
    },
  })

  await prisma.note.upsert({
    where: {
      id: 'globex-note-2'
    },
    update: {},
    create: {
      id: 'globex-note-2',
      title: 'Strategic Planning',
      content: 'Long-term strategic planning notes for the next fiscal year. Focus on market expansion and technology adoption.',
      userId: globexUser.id,
      tenantId: globexTenant.id,
    },
  })

  await prisma.note.upsert({
    where: {
      id: 'globex-note-3'
    },
    update: {},
    create: {
      id: 'globex-note-3',
      title: 'Technical Documentation',
      content: 'Documentation for the new API endpoints and integration guidelines for third-party developers.',
      userId: globexAdmin.id,
      tenantId: globexTenant.id,
    },
  })

  await prisma.note.upsert({
    where: {
      id: 'globex-note-4'
    },
    update: {},
    create: {
      id: 'globex-note-4',
      title: 'Customer Feedback',
      content: 'Compiled customer feedback from Q4 2023. Mostly positive reviews with some suggestions for UI improvements.',
      userId: globexUser.id,
      tenantId: globexTenant.id,
    },
  })

  await prisma.note.upsert({
    where: {
      id: 'globex-note-5'
    },
    update: {},
    create: {
      id: 'globex-note-5',
      title: 'Marketing Campaign',
      content: 'Plans for the upcoming marketing campaign. Focus on digital channels and influencer partnerships.',
      userId: globexAdmin.id,
      tenantId: globexTenant.id,
    },
  })

  console.log('✅ Sample notes created')

  // Print summary
  const tenantCount = await prisma.tenant.count()
  const userCount = await prisma.user.count()
  const noteCount = await prisma.note.count()

  console.log('\n📊 Database Seed Summary:')
  console.log(`- Tenants: ${tenantCount}`)
  console.log(`- Users: ${userCount}`)
  console.log(`- Notes: ${noteCount}`)

  console.log('\n🔑 Test Accounts:')
  console.log('Acme Corp (FREE plan):')
  console.log('  - Admin: admin@acme.test / password')
  console.log('  - Member: user@acme.test / password')
  console.log('\nGlobex Inc (PRO plan):')
  console.log('  - Admin: admin@globex.test / password')
  console.log('  - Member: user@globex.test / password')

  console.log('\n✅ Database seeded successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })