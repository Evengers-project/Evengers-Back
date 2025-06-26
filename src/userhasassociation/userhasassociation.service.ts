import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class UserhasassociationService {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: number): Promise<ResponseObject> {
    try {
      const associations = await this.prisma.userHasAssociation.findMany({
        where: { userId },
        include: { association: true },
        // select: {
        //   association: {
        //     select: {
        //       id: true,
        //       name: true,
        //     },
        //   },
        // },
      })
      return { success: true, data: associations }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
