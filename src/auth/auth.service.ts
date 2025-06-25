import { Injectable } from "@nestjs/common"
import { Token, TokenType } from "@prisma/client"
import { PrismaService } from "../../prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async createOrUpdateToken(
    type_userId: { userId: number; type: TokenType },
    data: {
      token: string
      userId: number
      type: TokenType
    },
  ): Promise<ResponseObject> {
    try {
      const { userId, ...new_data } = data
      await this.prisma.token.upsert({
        where: {
          type_userId,
        },
        create: {
          user: { connect: { id: userId } },
          ...new_data,
        },
        update: {
          token: data.token,
        },
      })
      return { success: true, message: "Token ajoutée/modifiée" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async getByUserId(userId: number): Promise<ResponseObject> {
    try {
      const token = await this.prisma.token.findFirstOrThrow({ where: { userId } })
      return { success: true, data: token }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
