import { Injectable, NotFoundException } from "@nestjs/common"
import { Token, TokenType } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Crée un token en base lié à un utilisateur
   */
  async createToken(data: { token: string; userId: number; type: TokenType }): Promise<void> {
    const { userId, ...new_data } = data
    await this.prisma.token.create({
      data: {
        user: { connect: { id: userId } },
        ...new_data,
      },
    })
  }

  /**
   * Met à jour un token existant ou le crée s’il n’existe pas
   */
  async createOrUpdateToken(
    type_userId: { userId: number; type: TokenType },
    data: { token: string; userId: number; type: TokenType },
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

  /**
   * Récupère un token en base pour un utilisateur donné
   */
  async getTokenByUserId(userId: number): Promise<Token> {
    try {
      return await this.prisma.token.findFirstOrThrow({ where: { userId } })
    } catch (error) {
      throw new NotFoundException(`Token introuvable pour l'utilisateur ${userId}`)
    }
  }
}
