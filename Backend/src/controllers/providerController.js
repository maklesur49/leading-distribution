const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function getProviders(req, res) {

  const providers = await prisma.provider.findMany({
    include: {
      assignments: {
        include: {
          lead: true
        }
      }
    }
  })

  res.json(providers)

}

module.exports = {
  getProviders
}