import { PrismaClient } from "@prisma/client"
import { seedAbilities } from "./seedAbilities"
import { seedUserHasAbility } from "./seedUserHasAbility"
import { seedRoles } from "./seedRoles"
import { seedAssociation } from "./seedAssociations"
import { seedTypes } from "./seedTypes"
import { seedAddress } from "./seedAddresses"
import { seedProfiles } from "./seedProfiles"
import { seedUsers } from "./seedUsers"
import { seedEvents } from "./seedEvent"
import { seedNotifications } from "./seedNotifications"
import { seedUserHasNotification } from "./seedUserHasNotification"
import { seedAvailabilities } from "./seedAvailabilities"
import { seedUserHasAssociation } from "./seedUserHasAssociation"
import { seedUserHasEvent } from "./seedUserHasEvent"
import { seedPresets } from "./seedPreset"
import { seedUserHasEventAndAbility } from "./seedUserHasEventAndAbility"
import { seedPresetHasAbility } from "./seedPresetHasAbility"

const prisma = new PrismaClient()

// Optionnel : vider la base
// async function clearDatabase() {
//   await prisma.profile.deleteMany()
//   await prisma.user.deleteMany()
//   await prisma.address.deleteMany()
//   await prisma.role.deleteMany()
//   await prisma.type.deleteMany()
//   await prisma.event.deleteMany()
//   await prisma.association.deleteMany()
//   await prisma.availability.deleteMany()
// }

async function resetAutoIncrement() {
  await prisma.$executeRawUnsafe(`ALTER TABLE Role AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE User AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Address AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Profile AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Type AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Preset AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Event AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Association AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Notification AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Availability AUTO_INCREMENT = 1`)
}

async function main() {
  // await clearDatabase(); // Optionnel : reset complet
  await resetAutoIncrement()
  await seedRoles()
  await seedTypes()
  await seedAbilities()
  await seedPresets()
  await seedPresetHasAbility()
  await seedAddress()
  await seedUsers()
  await seedProfiles()
  await seedEvents()
  await seedNotifications()
  await seedAssociation()
  await seedUserHasAssociation()
  await seedUserHasAbility()
  await seedUserHasNotification()
  await seedAvailabilities()
  await seedUserHasEvent()
  await seedUserHasEventAndAbility()

  // les autres fonctions d'insert dans la BDD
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
