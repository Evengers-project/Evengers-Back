import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class UserhasabilityService {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: number): Promise<ResponseObject> {
    try {
      const abilities = await this.prisma.userHasAbility.findMany({ 
        where: { userId },
        include: { ability: true },
        omit: {userId: true, abilityId: true}
      })
      return { success: true, data: abilities }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
