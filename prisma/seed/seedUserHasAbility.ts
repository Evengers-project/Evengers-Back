import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedUserHasAbility() {
  // Ability second user
  await prisma.userHasAbility.upsert({
    where: { userId_abilityId: { userId: 2, abilityId: 1 } },
    update: {},
    create: {
      userId: 2,
      abilityId: 1,
      averageScore: 4,
      isChoosen: true,
    },
  })
  await prisma.userHasAbility.upsert({
    where: { userId_abilityId: { userId: 2, abilityId: 2 } },
    update: {},
    create: {
      userId: 2,
      abilityId: 2,
      averageScore: 1,
      isChoosen: true,
    },
  })
  await prisma.userHasAbility.upsert({
    where: { userId_abilityId: { userId: 2, abilityId: 3 } },
    update: {},
    create: {
      userId: 2,
      abilityId: 3,
      averageScore: 3,
      isChoosen: true,
    },
  })

  // Ability third user
  await prisma.userHasAbility.upsert({
    where: { userId_abilityId: { userId: 3, abilityId: 4 } },
    update: {},
    create: {
      userId: 3,
      abilityId: 4,
      averageScore: 4,
      isChoosen: false,
    },
  })
  await prisma.userHasAbility.upsert({
    where: { userId_abilityId: { userId: 3, abilityId: 5 } },
    update: {},
    create: {
      userId: 3,
      abilityId: 5,
      averageScore: 1,
      isChoosen: false,
    },
  })
  await prisma.userHasAbility.upsert({
    where: { userId_abilityId: { userId: 3, abilityId: 6 } },
    update: {},
    create: {
      userId: 3,
      abilityId: 6,
      averageScore: 3,
      isChoosen: false,
    },
  })

  // Ability fourth user
  await prisma.userHasAbility.upsert({
    where: { userId_abilityId: { userId: 4, abilityId: 1 } },
    update: {},
    create: {
      userId: 4,
      abilityId: 1,
      averageScore: 4.5,
      isChoosen: false,
    },
  })
  await prisma.userHasAbility.upsert({
    where: { userId_abilityId: { userId: 4, abilityId: 5 } },
    update: {},
    create: {
      userId: 4,
      abilityId: 5,
      averageScore: 2.1,
      isChoosen: false,
    },
  })
  await prisma.userHasAbility.upsert({
    where: { userId_abilityId: { userId: 4, abilityId: 2 } },
    update: {},
    create: {
      userId: 4,
      abilityId: 2,
      averageScore: 3.6,
      isChoosen: false,
    },
  })
}
