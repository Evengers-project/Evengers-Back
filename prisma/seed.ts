import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function seedRoles() {
  await prisma.role.upsert({
    where: { id: 1 }, // Cherche un enregistrement existant
    update: {}, // Si trouvé, le met à jour
    create: {
      name: "VISITOR",
      level: 20,
    }, // Si non trouvé, le crée
  })
  await prisma.role.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "VOLUNTEER",
      level: 50,
    },
  })
  await prisma.role.upsert({
    where: { id: 3 },
    update: {},
    create: {
      name: "ORGANIZER",
      level: 70,
    },
  })
  await prisma.role.upsert({
    where: { id: 4 },
    update: {},
    create: {
      name: "ADMIN",
      level: 99,
    },
  })
}

// exemple de fonction pour ajouter des user
async function seedUsers() {
  console.log("users")
}

async function main() {
  await seedRoles()
  await seedUsers()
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
