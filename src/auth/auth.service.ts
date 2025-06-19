import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service";
import { Token, TokenType } from "@prisma/client";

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
  ): Promise<void> {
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
  }

  async getByUserId(userId: number): Promise<Token> {
    return this.prisma.token.findFirstOrThrow({ where: { userId } })
  }
}
