const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const {
  assignProviders
} = require('../services/allocationService')

async function createLead(req, res) {

  try {

    const data = req.body

    const existing = await prisma.lead.findFirst({
      where: {
        phone: data.phone,
        serviceId: data.serviceId
      }
    })

    if (existing) {
      return res.status(400).json({
        message: 'Duplicate Lead'
      })
    }

    const lead = await prisma.lead.create({
      data
    })

    await assignProviders(
      lead.id,
      data.serviceId
    )

    const io = req.app.get('io')

    io.emit('leadCreated')

    res.json({
      success: true,
      lead
    })

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: 'Server Error'
    })

  }

}

module.exports = {
  createLead
}