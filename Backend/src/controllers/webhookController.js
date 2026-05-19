const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function resetQuota(req, res) {

  const eventId = req.body.eventId

  const existing = await prisma.webhookEvent.findUnique({
    where: {
      eventId
    }
  })

  if (existing) {
    return res.json({
      message: 'Already Processed'
    })
  }

  await prisma.webhookEvent.create({
    data: {
      eventId,
      processed: true
    }
  })

  await prisma.provider.updateMany({
    data: {
      usedQuota: 0
    }
  })

  res.json({
    message: 'Quota Reset Success'
  })

}

module.exports = {
  resetQuota
}