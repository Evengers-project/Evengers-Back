import { Injectable } from "@nestjs/common"
import { Token, TokenType } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async getUserById(userId: number): Promise<Token> {
    return this.prisma.token.findFirstOrThrow({ where: { userId } })
  }

  async createOrUpdateToken(
    type_userId: { type: TokenType; userId: number },
    data: { token: string; type: TokenType; userId: number },
  ): Promise<void> {
    const { userId, ...new_data } = data
    await this.prisma.token.upsert({
      where: { type_userId },
      create: {
        user: { connect: { id: userId } },
        ...new_data,
      },
      update: { token: data.token },
    })
  }
}
