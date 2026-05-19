const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {

  await prisma.service.createMany({
    data: [
      { name: 'Service 1' },
      { name: 'Service 2' },
      { name: 'Service 3' }
    ],
    skipDuplicates: true
  })

  const providers = []

  for (let i = 1; i <= 8; i++) {
    providers.push({
      name: `Provider ${i}`,
      monthlyQuota: 10,
      usedQuota: 0
    })
  }

  await prisma.provider.createMany({
    data: providers,
    skipDuplicates: true
  })

  await prisma.roundRobinState.createMany({
    data: [
      {
        serviceId: 1,
        lastAssignedIndex: 0
      },
      {
        serviceId: 2,
        lastAssignedIndex: 0
      },
      {
        serviceId: 3,
        lastAssignedIndex: 0
      }
    ],
    skipDuplicates: true
  })

  console.log('Seeded Successfully')
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })