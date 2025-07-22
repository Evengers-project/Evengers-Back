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

  async create(data: { userId: number; associationsId: number[] }): Promise<void> {
    await this.prisma.userHasAssociation.createMany({
      data: data.associationsId.map((id) => ({
        userId: data.userId,
        associationId: id,
      })),
      skipDuplicates: true,
    })
  }
}
