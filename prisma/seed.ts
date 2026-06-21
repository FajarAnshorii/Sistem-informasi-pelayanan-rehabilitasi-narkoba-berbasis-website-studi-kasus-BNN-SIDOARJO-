import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create default admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@bnn-sidoarjo.test' },
    update: {},
    create: {
      name: 'Administrator',
      email: 'admin@bnn-sidoarjo.test',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('✅ Admin user created/updated:', admin.email)
  console.log('   Password: admin123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
