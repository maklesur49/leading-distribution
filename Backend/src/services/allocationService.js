const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const mandatoryRules = {
  1: [1],
  2: [5],
  3: [1, 4]
}

const providerPools = {
  1: [2, 3, 4],
  2: [6, 7, 8],
  3: [2, 3, 5, 6, 7, 8]
}

async function assignProviders(
  leadId,
  serviceId
) {

  return await prisma.$transaction(async (tx) => {

    const assigned = []

    const mandatory =
      mandatoryRules[serviceId]

    for (const providerId of mandatory) {

      const provider =
        await tx.provider.findUnique({
          where: { id: providerId }
        })

      if (
        provider.usedQuota <
        provider.monthlyQuota
      ) {
        assigned.push(providerId)
      }

    }

    const remainingSlots =
      3 - assigned.length

    const state =
      await tx.roundRobinState.findUnique({
        where: {
          serviceId
        }
      })

    const pool =
      providerPools[serviceId]

    let currentIndex =
      state.lastAssignedIndex

    let added = 0

    while (added < remainingSlots) {

      currentIndex =
        (currentIndex + 1) %
        pool.length

      const providerId =
        pool[currentIndex]

      if (
        assigned.includes(providerId)
      ) {
        continue
      }

      const provider =
        await tx.provider.findUnique({
          where: {
            id: providerId
          }
        })

      if (
        provider.usedQuota >=
        provider.monthlyQuota
      ) {
        continue
      }

      assigned.push(providerId)

      added++

    }

    for (const providerId of assigned) {

      await tx.leadAssignment.create({
        data: {
          leadId,
          providerId
        }
      })

      await tx.provider.update({
        where: {
          id: providerId
        },
        data: {
          usedQuota: {
            increment: 1
          }
        }
      })

    }

    await tx.roundRobinState.update({
      where: {
        serviceId
      },
      data: {
        lastAssignedIndex:
          currentIndex
      }
    })

    return assigned

  })

}

module.exports = {
  assignProviders
}