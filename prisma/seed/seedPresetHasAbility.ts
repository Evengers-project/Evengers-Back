import { PrismaClient } from "@prisma/client"
import { seedTypes } from "./seedTypes"
import { seedAbilities } from "./seedAbilities"
import { seedPresets } from "./seedPreset"

const prisma = new PrismaClient()

export async function seedPresetHasAbility() {
  await prisma.presetHasAbility.upsert({
    where: { abilityId_presetId: { presetId: 1, abilityId: 1 } },
    update: {},
    create: {
      abilityId: 1,
      presetId: 1,
    },
  })

  await prisma.presetHasAbility.upsert({
    where: { abilityId_presetId: { presetId: 2, abilityId: 1 } },
    update: {},
    create: {
      abilityId: 2,
      presetId: 2,
    },
  })
}
