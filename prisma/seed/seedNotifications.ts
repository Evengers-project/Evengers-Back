import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()
export async function seedNotifications() {
  await prisma.notification.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Notification 1",
      description: "Demande de bénévole pour event 3",
      priority: "HIGH",
      type: "VOLUNTEERREQUEST",
    },
  })

  await prisma.notification.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Notification 2",
      description: "Assigné a la tache Barman sur l'évènement 4",
      priority: "LOW",
      type: "EVENTASSIGNMENT",
    },
  })
  await prisma.notification.upsert({
    where: { id: 3 },
    update: {},
    create: {
      name: "Notification 3",
      description: "Assigné a la tache Barman sur l'évènement 4",
      priority: "LOW",
      type: "EVENTASSIGNMENT",
    },
  })
}
