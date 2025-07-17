import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { AssociationSummary } from "./types"

@Injectable()
export class UserHasAssociationService {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: number): Promise<AssociationSummary[]> {
    return this.prisma.userHasAssociation.findMany({
      where: { userId },
      select: {
        association: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    })
  }

  async create(data: { userId: number; associationId: number }): Promise<void> {
    await this.prisma.userHasAssociation.create({ data })
  }
}
