import { Injectable } from "@nestjs/common"
import { Token, TokenType } from "@prisma/client"
import { PrismaService } from "../../prisma/prisma.service"
import * as bcrypt from "bcrypt"

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async getByUserId(userId: number): Promise<Token> {
    return this.prisma.token.findFirstOrThrow({ where: { userId } })
  }

  async getTokenAndUser(token: string): Promise<Token> {
    return this.prisma.token.findFirstOrThrow({
      where: { token },
      include: {
        user: true,
      },
    })
  }
  async createOrUpdateToken(
    type_userId: { userId: number; type: TokenType },
    data: {
      token: string
      userId: number
      type: TokenType
    },
  ): Promise<void> {
    const { userId, token, ...new_data } = data
    const hashedToken = await bcrypt.hash(token, 10)
    await this.prisma.token.upsert({
      where: {
        type_userId,
      },
      create: {
        user: { connect: { id: userId } },
        token: hashedToken,
        ...new_data,
      },
      update: {
        token: hashedToken,
      },
    })
  }

  async updatePassword(id: number, password: string): Promise<void> {
    await this.prisma.user.update({ where: { id }, data: { password: await bcrypt.hash(password, 10) } })
  }
}
