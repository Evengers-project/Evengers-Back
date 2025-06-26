import { PrismaClient } from "@prisma/client"
import * as bcrypt from "bcrypt"
import { seedAbilities } from "./seed/seedAbilities"
import { seedUserHasAbility } from "./seed/seedUserHasAbility"

const prisma = new PrismaClient()

// Optionnel : vider la base
// async function clearDatabase() {
//   await prisma.profile.deleteMany();
//   await prisma.user.deleteMany();
//   await prisma.address.deleteMany();
//   await prisma.role.deleteMany();
//   await prisma.type.deleteMany();
//   await prisma.event.deleteMany();
//   await prisma.association.deleteMany();
// }

async function resetAutoIncrement() {
  await prisma.$executeRawUnsafe(`ALTER TABLE Role AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE User AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Address AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Profile AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Type AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Event AUTO_INCREMENT = 1`)
  await prisma.$executeRawUnsafe(`ALTER TABLE Association AUTO_INCREMENT = 1`)
}

async function seedRoles() {
  await prisma.role.upsert({
    where: { id: 1 },
    update: {},
    create: { name: "VISITOR", level: 20 },
  })
  await prisma.role.upsert({
    where: { id: 2 },
    update: {},
    create: { name: "VOLUNTEER", level: 50 },
  })
  await prisma.role.upsert({
    where: { id: 3 },
    update: {},
    create: { name: "ORGANIZER", level: 70 },
  })
  await prisma.role.upsert({
    where: { id: 4 },
    update: {},
    create: { name: "ADMIN", level: 99 },
  })
}

async function seedUsers() {
  await prisma.user.upsert({
    where: { id: 1 },
    update: {},
    create: {
      email: "visiteur@gmail.com",
      password: await bcrypt.hash("AZERTY123", 10),
      roleId: 1,
      status: "PENDING",
    },
  })
  await prisma.user.upsert({
    where: { id: 2 },
    update: {},
    create: {
      email: "benevole@gmail.com",
      password: await bcrypt.hash("AZERTY123", 10),
      roleId: 2,
      status: "VALIDATED",
    },
  })
  await prisma.user.upsert({
    where: { id: 3 },
    update: {},
    create: {
      email: "organisateur@gmail.com",
      password: await bcrypt.hash("AZERTY123", 10),
      roleId: 3,
      status: "VALIDATED",
    },
  })
  await prisma.user.upsert({
    where: { id: 4 },
    update: {},
    create: {
      email: "admin@gmail.com",
      password: await bcrypt.hash("AZERTY123", 10),
      roleId: 4,
      status: "VALIDATED",
    },
  })
}

async function seedProfiles() {
  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      firstname: "Jean",
      lastname: "Michel",
      birthdate: new Date("1998-01-01"),
      phone: "1234567890",
      addressId: 1,
      userId: 1,
    },
  })
  await prisma.profile.upsert({
    where: { id: 2 },
    update: {},
    create: {
      firstname: "Sarah",
      lastname: "Smith",
      birthdate: new Date("2000-01-01"),
      phone: "1234567890",
      addressId: 2,
      userId: 2,
    },
  })
  await prisma.profile.upsert({
    where: { id: 3 },
    update: {},
    create: {
      firstname: "Patrick",
      lastname: "Sébastien",
      birthdate: new Date("2000-01-01"),
      phone: "1234567890",
      addressId: 1,
      userId: 3,
    },
  })
  await prisma.profile.upsert({
    where: { id: 4 },
    update: {},
    create: {
      firstname: "John",
      lastname: "Doe",
      birthdate: new Date("2000-01-31"),
      phone: "1234567890",
      addressId: 2,
      userId: 4,
    },
  })
}

async function seedAddress() {
  await prisma.address.upsert({
    where: { id: 1 },
    update: {},
    create: {
      location: "15 rue de la poste",
      city: "Paris",
      country: "France",
      zipCode: "75000",
    },
  })
  await prisma.address.upsert({
    where: { id: 2 },
    update: {},
    create: {
      location: "15 rue du stade",
      city: "Limoges",
      country: "France",
      zipCode: "87000",
    },
  })
}

async function seedAbility() {
  await prisma.ability.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Barman",
    },
  })
  await prisma.ability.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Arbitre",
    },
  })
}

async function seedTypes() {
  await prisma.type.upsert({
    where: { id: 1 },
    update: {},
    create: { name: "Concert" },
  })
  await prisma.type.upsert({
    where: { id: 2 },
    update: {},
    create: { name: "Match de foot" },
  })
}

async function seedEvents() {
  await prisma.event.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Evenement numero uno",
      startDate: new Date(),
      endDate: new Date(),
      description: "Super premier évènement !!",
      peopleExpected: 400000,
      eventPicture: "Super image",
      published: true,
      addressId: 1,
      typeId: 1,
    },
  })

  await prisma.event.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Evenement numero dos",
      startDate: new Date(),
      endDate: new Date(),
      description: "Super deuxieme évènement !!",
      peopleExpected: 20000,
      eventPicture: "Super image du 2eme event",
      published: false,
      addressId: 2,
      typeId: 2,
    },
  })
}

async function seedAssociation() {
  await prisma.association.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "WeeZevent",
      foundingDate: new Date("2000-01-01"),
      email: "weezevent@gmail.com",
      phone: "+33789548263",
      description: "osoucours",
      status: "ACTIVE",
      addressId: 1,
    },
  })

  await prisma.association.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "MyEvent",
      foundingDate: new Date("2001-02-03"),
      email: "myevent@gmail.com",
      phone: "+33789548263",
      description: "osoucours2",
      status: "ACTIVE",
      addressId: 2,
    },
  })
}

async function main() {
  // await clearDatabase(); // Optionnel : reset complet
  await resetAutoIncrement()
  await seedRoles()
  await seedUsers()
  await seedAddress()
  await seedProfiles()
  await seedTypes()
  await seedEvents()
  await seedAbilities()
  await seedUserHasAbility()
  await seedAssociation()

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
